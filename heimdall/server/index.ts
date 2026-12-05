import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { randomBytes } from "node:crypto";
import { USERS, authenticate } from "./users.ts";
import {
  SESSION_MAX_MS,
  clearFailures,
  createSession,
  destroySession,
  getSession,
  idleEndsAt,
  lockedFor,
  onlineUsernames,
  recordFailure,
  touchSession,
} from "./state.ts";
import { formatCountdown, renderBifrost, renderDashboard, renderLogin, renderUpgrade } from "./views.ts";
import { recordVisit, visitCounts } from "./bifrost.ts";
import { canOpen, effectiveTier, isVisible, type Tier } from "./tiers.ts";

const HOST = process.env.HOST ?? "127.0.0.1";
const PORT = Number(process.env.PORT ?? 3000);
// Set TRUST_PROXY=1 only when running behind a reverse proxy (Caddy) on the same host.
const TRUST_PROXY = process.env.TRUST_PROXY === "1";
// Set COOKIE_SECURE=1 when served over HTTPS so the session cookie is never sent in clear text.
const COOKIE_SECURE = process.env.COOKIE_SECURE === "1";
// Set COOKIE_DOMAIN=example.com to share the session with sibling apps on its subdomains (e.g. Loggbok).
const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN?.trim() || undefined;
// Origins (e.g. https://loggbok.example.com) that may send users here with ?next= and get them
// back after signing in. Anything else is ignored, so this can't be an open redirect. Each module
// adds its own RETURN_ORIGIN_<MODULE> (the installer writes one systemd drop-in per module), which
// is also how Bifrost knows the modules and their addresses.
const MODULE_ORIGINS = new Map(
  Object.entries(process.env)
    .filter(([key]) => key.startsWith("RETURN_ORIGIN_"))
    .map(([key, value]): [string, string] => [
      key.slice("RETURN_ORIGIN_".length).toLowerCase().replaceAll("_", "-"),
      (value ?? "").trim(),
    ])
    .filter(([, origin]) => origin),
);
const RETURN_ORIGINS = [...MODULE_ORIGINS.values()];
const COOKIE_NAME = "heimdall_sid";
const MAX_BODY_BYTES = 4096;

// Clients with a login check in progress. Rejecting overlapping requests stops
// parallel guesses from slipping past the 3-attempt limit.
const inFlight = new Set<string>();

function clientIp(req: IncomingMessage): string {
  const remote = req.socket.remoteAddress ?? "unknown";
  if (TRUST_PROXY) {
    // Caddy appends the address it saw, so the last entry is the real client.
    const header = req.headers["x-forwarded-for"];
    const last = (Array.isArray(header) ? header.join(",") : header)?.split(",").pop()?.trim();
    if (last) return last;
  }
  return remote;
}

function readCookie(req: IncomingMessage, name: string): string | undefined {
  for (const part of (req.headers.cookie ?? "").split(";")) {
    const eq = part.indexOf("=");
    if (eq !== -1 && part.slice(0, eq).trim() === name) return part.slice(eq + 1).trim();
  }
  return undefined;
}

function sessionCookie(value: string, maxAgeSeconds: number): string {
  return `${COOKIE_NAME}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${COOKIE_DOMAIN ? `; Domain=${COOKIE_DOMAIN}` : ""}${COOKIE_SECURE ? "; Secure" : ""}`;
}

/** The URL to send the user back to, if it belongs to an allowed app or is Bifrost or the upgrade page. */
function returnTo(next: string | null | undefined): string | undefined {
  if (!next) return undefined;
  if (next === "/bifrost" || next === "/upgrade") return next;
  try {
    return RETURN_ORIGINS.includes(new URL(next).origin) ? next : undefined;
  } catch {
    return undefined;
  }
}

/** The module a URL belongs to, by its origin, or undefined for anything else. */
function moduleAt(url: string): string | undefined {
  let origin: string;
  try {
    origin = new URL(url).origin;
  } catch {
    return undefined;
  }
  for (const [key, moduleOrigin] of MODULE_ORIGINS) if (moduleOrigin === origin) return key;
  return undefined;
}

/** The signed-in user's tier now. A user missing from users.ts has no session, so this is a fallback. */
function tierOf(username: string): Tier {
  const user = USERS.find((u) => u.username === username);
  return user ? effectiveTier(user) : 1;
}

/** Where to send a signed-in user who asked for `next`: there, or the upgrade page if it's a module they can't open. */
function allowedNext(username: string, next: string): string {
  const key = moduleAt(next);
  return key && !canOpen(tierOf(username), key) ? upgradePath(key) : next;
}

function upgradePath(key: string): string {
  return `/upgrade?module=${encodeURIComponent(key)}`;
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function securityHeaders(nonce: string): Record<string, string> {
  return {
    "Content-Security-Policy": `default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'; img-src data:; form-action ${["'self'", ...RETURN_ORIGINS].join(" ")}; frame-ancestors 'none'; base-uri 'none'`,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Cache-Control": "no-store",
  };
}

function sendHtml(res: ServerResponse, status: number, nonce: string, html: string): void {
  res.writeHead(status, { "Content-Type": "text/html; charset=utf-8", ...securityHeaders(nonce) });
  res.end(html);
}

function redirect(res: ServerResponse, location: string, headers: Record<string, string | string[]> = {}): void {
  res.writeHead(303, { Location: location, "Cache-Control": "no-store", ...headers });
  res.end();
}

const lockMessage = (ms: number) => `Too many failed attempts. Try again in ${formatCountdown(ms)}.`;

async function handleLogin(req: IncomingMessage, res: ServerResponse, nonce: string, ip: string): Promise<void> {
  const form = new URLSearchParams(await readBody(req));
  const next = returnTo(form.get("next"));

  const lockedMs = lockedFor(ip);
  if (lockedMs > 0) {
    sendHtml(res, 429, nonce, renderLogin({ nonce, error: lockMessage(lockedMs), lockedMs, next }));
    return;
  }

  const username = (form.get("username") ?? "").trim();
  const password = form.get("password") ?? "";

  const user = await authenticate(username, password);
  if (!user) {
    const { remaining, lockedMs } = recordFailure(ip);
    if (lockedMs > 0) {
      console.warn(`${ip} locked out for ${lockedMs / 60_000} minutes after failed logins`);
      sendHtml(res, 429, nonce, renderLogin({ nonce, error: lockMessage(lockedMs), username, lockedMs, next }));
    } else {
      const error = `Invalid username or password. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`;
      sendHtml(res, 401, nonce, renderLogin({ nonce, error, username, next }));
    }
    return;
  }

  clearFailures(ip);
  destroySession(readCookie(req, COOKIE_NAME)); // never reuse a pre-login session id
  const { token } = createSession(user);
  console.log(`${user.username} logged in from ${ip}`);
  redirect(res, next ? allowedNext(user.username, next) : "/", {
    "Set-Cookie": sessionCookie(token, SESSION_MAX_MS / 1000),
  });
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const { pathname, searchParams } = new URL(req.url ?? "/", "http://localhost");
  const nonce = randomBytes(16).toString("base64");
  const ip = clientIp(req);
  const sid = readCookie(req, COOKIE_NAME);

  if (pathname === "/" && (req.method === "GET" || req.method === "HEAD")) {
    const session = getSession(sid);
    if (session) touchSession(sid);
    const next = returnTo(searchParams.get("next"));
    if (session && next) {
      // Already signed in: go straight back to the app, or to the upgrade page if it isn't in their tier.
      redirect(res, allowedNext(session.username, next));
    } else if (session) {
      sendHtml(res, 200, nonce, renderDashboard({ nonce, session, tier: tierOf(session.username) }));
    } else {
      const lockedMs = lockedFor(ip);
      sendHtml(
        res,
        200,
        nonce,
        renderLogin({ nonce, error: lockedMs > 0 ? lockMessage(lockedMs) : undefined, lockedMs, next }),
      );
    }
    return;
  }

  // Bifrost: every installed module, the ones this user may open first, most often opened first.
  if (pathname === "/bifrost" && (req.method === "GET" || req.method === "HEAD")) {
    const session = getSession(sid);
    if (!session) {
      // Signing in brings them back here.
      redirect(res, "/?next=/bifrost");
      return;
    }
    touchSession(sid);
    sendHtml(
      res,
      200,
      nonce,
      renderBifrost({
        nonce,
        modules: MODULE_ORIGINS,
        visits: visitCounts(session.username),
        tier: tierOf(session.username),
      }),
    );
    return;
  }

  // The tiers above the user's and what they open. ?module= names the module that sent them here.
  if (pathname === "/upgrade" && (req.method === "GET" || req.method === "HEAD")) {
    const session = getSession(sid);
    if (!session) {
      redirect(res, "/?next=/upgrade");
      return;
    }
    touchSession(sid);
    const tier = tierOf(session.username);
    const asked = searchParams.get("module") ?? "";
    // Only a module that is installed and that this user may see is named on the page.
    const module = MODULE_ORIGINS.has(asked) && isVisible(tier, asked) ? asked : undefined;
    sendHtml(res, 200, nonce, renderUpgrade({ nonce, modules: MODULE_ORIGINS, tier, module }));
    return;
  }

  // A module opened from Bifrost: count it, then go there. Only ever to a registered origin.
  if (pathname.startsWith("/bifrost/go/") && req.method === "GET") {
    const module = pathname.slice("/bifrost/go/".length);
    const origin = MODULE_ORIGINS.get(module);
    const session = getSession(sid);
    if (!session) {
      redirect(res, "/");
    } else if (!origin || !isVisible(tierOf(session.username), module)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
    } else if (!canOpen(tierOf(session.username), module)) {
      touchSession(sid);
      redirect(res, upgradePath(module));
    } else {
      touchSession(sid);
      recordVisit(session.username, module);
      redirect(res, origin);
    }
    return;
  }

  // For sibling apps (e.g. Loggbok): their server forwards the browser's Cookie header here
  // to learn who is signed in. Each call counts as use of the session. expiresAt is when the
  // session ends unless it is used again. ?module= names the module asking: if the user's tier
  // doesn't include it, the answer is 403 and the call doesn't count as use. Without it, the
  // answer is as before (a module built before tiers), so such a module is treated as Tier 1.
  if (pathname === "/whoami" && req.method === "GET") {
    const session = getSession(sid);
    const module = searchParams.get("module");
    if (session && module && !canOpen(tierOf(session.username), module)) {
      res.writeHead(403, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(JSON.stringify({ error: "No access", module }));
      return;
    }
    if (session) touchSession(sid);
    res.writeHead(session ? 200 : 401, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(
      JSON.stringify(
        session
          ? { username: session.username, name: session.name, expiresAt: idleEndsAt(session) }
          : { error: "Not signed in" },
      ),
    );
    return;
  }

  // For Althing's "online" list: every user with a session that hasn't ended. Only a signed-in
  // caller may ask. Unlike /whoami this doesn't count as use, since Althing asks every few seconds.
  if (pathname === "/online" && req.method === "GET") {
    const session = getSession(sid);
    res.writeHead(session ? 200 : 401, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(JSON.stringify(session ? { usernames: onlineUsernames() } : { error: "Not signed in" }));
    return;
  }

  if (pathname === "/login" && req.method === "POST") {
    // One user per browser: a signed-in browser must close its session before anyone else logs in.
    const current = getSession(sid);
    if (current) {
      const notice = `You're already signed in as ${current.name}. Close the session first to sign in as someone else.`;
      sendHtml(res, 409, nonce, renderDashboard({ nonce, session: current, tier: tierOf(current.username), notice }));
      return;
    }
    if (inFlight.has(ip)) {
      sendHtml(res, 429, nonce, renderLogin({ nonce, error: "A sign-in is already in progress. Please wait." }));
      return;
    }
    inFlight.add(ip);
    try {
      await handleLogin(req, res, nonce, ip);
    } finally {
      inFlight.delete(ip);
    }
    return;
  }

  if (pathname === "/logout" && req.method === "POST") {
    const session = getSession(sid);
    if (session) {
      // Only close the session of the user the page was showing. A stale tab from an
      // earlier user just refreshes to whoever is signed in now.
      const form = new URLSearchParams(await readBody(req));
      if (form.get("user") !== session.username) {
        redirect(res, "/");
        return;
      }
      console.log(`${session.username} logged out`);
    }
    destroySession(sid);
    redirect(res, "/", { "Set-Cookie": sessionCookie("", 0) });
    return;
  }

  // Liveness check for the installer and monitoring. Every module answers it.
  if (pathname === "/healthz" && (req.method === "GET" || req.method === "HEAD")) {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    res.end("ok");
    return;
  }

  if (pathname === "/login" || pathname === "/logout") {
    redirect(res, "/");
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
}

const server = createServer((req, res) => {
  handle(req, res).catch((err: unknown) => {
    console.error("Request failed:", err);
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Internal server error");
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Listening on http://${HOST}:${PORT}`);
  if (RETURN_ORIGINS.length > 0) console.log(`Users may return to: ${RETURN_ORIGINS.join(", ")}`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
