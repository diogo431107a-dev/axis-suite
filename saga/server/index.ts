import express, { type NextFunction, type Request, type Response } from "express";
import { heimdallAuth, knownUsers } from "@axis-suite/heimdall-client/server";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { HeroError, createHeroes, type Hero } from "./heroes.ts";
import { STATE_DIR, openDatabase } from "./db.ts";
import { createSaves, parseState, parseSummary } from "./saves.ts";

const HOST = process.env.HOST ?? "127.0.0.1";
const PORT = Number(process.env.PORT ?? 3011);

const db = openDatabase();
const heroes = createHeroes(db);
const saves = createSaves(db);

// The heroes of users removed from Heimdall go for good at start-up, with their games; the
// installer restarts this service when Heimdall's list of users changes. VACUUM gives the space
// back to the disk.
const known = knownUsers();
if (known) {
  const removed = heroes.removeUnknownOwners(known);
  for (const { owner, heroName } of removed) {
    console.log(`Deleted ${heroName}, the hero of ${owner}, who is no longer a Heimdall user`);
  }
  if (removed.length > 0) db.exec("VACUUM");
}

// The owner's command line (server/admin.ts) proves itself with this token, made new on every
// start. Only root and this service can read the file.
const ADMIN_TOKEN = randomBytes(32).toString("hex");
writeFileSync(join(STATE_DIR, "admin.token"), ADMIN_TOKEN + "\n", { mode: 0o600 });

const auth = heimdallAuth();
const app = express();
app.disable("x-powered-by");

// Liveness check for the installer and monitoring. Every module answers it.
app.get("/healthz", (_req, res) => {
  res.type("text/plain").set("Cache-Control", "no-store").send("ok");
});

// ---- The API: everything needs a Heimdall session ----------------------------------------------

app.use("/api", auth.sameOriginWrites, auth.requireUser, (_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
// Bodies are read only once the user is known. A whole game is a few tens of kilobytes; this
// leaves room to grow.
app.use("/api", express.json({ limit: "512kb" }));

/** The Heimdall username of whoever is signed in. Never sent to the page or shown. */
const owner = (req: Request) => auth.user(req).username;

const heroView = (h: Hero) => ({ heroName: h.heroName, avatar: h.avatar });

/** Answers a HeroError with its status and message; anything else is a real failure. */
function fail(res: Response, err: unknown) {
  if (err instanceof HeroError) return void res.status(err.status).json({ error: err.message });
  throw err;
}

// Who is signed in, as far as Saga cares: their hero, or null before they have made one, and where
// they manage (and close) their session.
app.get("/api/me", (req, res) => {
  const hero = heroes.heroOf(owner(req));
  res.json({ accountUrl: auth.publicUrl, hero: hero && heroView(hero) });
});

// The first visit: the player names their hero.
app.post("/api/hero", (req, res) => {
  const { heroName, avatar } = (req.body ?? {}) as { heroName?: unknown; avatar?: unknown };
  try {
    const hero = heroes.createHero(owner(req), heroName, avatar);
    console.log(`${owner(req)} made a hero, ${hero.heroName}`);
    res.status(201).json(heroView(hero));
  } catch (err) {
    fail(res, err);
  }
});

// Starting over: a new name and look (the page clears the game next).
app.put("/api/hero", (req, res) => {
  const { heroName, avatar } = (req.body ?? {}) as { heroName?: unknown; avatar?: unknown };
  try {
    res.json(heroView(heroes.setHero(owner(req), heroName, avatar)));
  } catch (err) {
    fail(res, err);
  }
});

// The hero goes, with the game and the place in the Hall of Fame. The Heimdall account stays.
app.delete("/api/hero", (req, res) => {
  try {
    heroes.deleteHero(owner(req));
    console.log(`${owner(req)} deleted their hero`);
    res.status(204).end();
  } catch (err) {
    fail(res, err);
  }
});

// The Hall of Fame. A player with a hero also gets their own row.
app.get("/api/ranking", (req, res) => {
  const by = req.query.by === "level" ? "level" : "fame";
  res.json(saves.ranking(by, heroes.heroOf(owner(req))?.id));
});

/** The player's hero, or a 409 asking the page to make one first. */
function requireHero(req: Request, res: Response): Hero | null {
  const hero = heroes.heroOf(owner(req));
  if (!hero) res.status(409).json({ error: "Make your hero first", code: "no-hero" });
  return hero;
}

// The saved game, with the hero's name and look as they are now (they are kept with the hero).
app.get("/api/save", (req, res) => {
  const hero = requireHero(req, res);
  if (!hero) return;
  const found = saves.load(hero.id);
  if (!found) return void res.status(404).json({ error: "No saved game yet" });
  res.json(withHero(found, hero));
});

function withHero(save: { revision: number; state: Record<string, unknown> }, h: Hero) {
  const hero = (save.state.hero ?? {}) as Record<string, unknown>;
  return { revision: save.revision, state: { ...save.state, hero: { ...hero, name: h.heroName, avatar: h.avatar } } };
}

app.put("/api/save", (req, res) => {
  const { baseRevision, state, summary } = (req.body ?? {}) as {
    baseRevision?: unknown;
    state?: unknown;
    summary?: unknown;
  };
  const game = parseState(state);
  const numbers = parseSummary(summary);
  if (typeof baseRevision !== "number" || !Number.isInteger(baseRevision) || baseRevision < 0 || !game || !numbers) {
    return void res.status(400).json({ error: "Expected { baseRevision, state, summary }" });
  }
  const hero = requireHero(req, res);
  if (!hero) return;
  const result = saves.save(hero.id, baseRevision, game, numbers);
  if (result.ok) return void res.json({ revision: result.revision });
  res.status(409).json({ error: "This game was saved from somewhere else", ...withHero(result.current, hero) });
});

// Starting over: the saved game goes, the hero stays.
app.delete("/api/save", (req, res) => {
  const hero = requireHero(req, res);
  if (!hero) return;
  saves.clear(hero.id);
  res.status(204).end();
});

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// ---- The owner's commands ----------------------------------------------------------------------

const isLoopback = (addr: string | undefined) => addr === "127.0.0.1" || addr === "::1" || addr === "::ffff:127.0.0.1";

// Only for server/admin.ts on this machine. Caddy forwards only /api, and the token proves the
// caller could read the token file, which takes root.
function adminOnly(req: Request, res: Response, next: NextFunction) {
  const given = Buffer.from((req.headers.authorization ?? "").replace(/^Bearer /, ""));
  const expected = Buffer.from(ADMIN_TOKEN);
  const ok =
    isLoopback(req.socket.remoteAddress) &&
    !req.headers["x-forwarded-for"] &&
    given.length === expected.length &&
    timingSafeEqual(given, expected);
  if (!ok) return void res.status(403).json({ error: "Forbidden" });
  next();
}

app.use("/admin", adminOnly, express.json());

app.get("/admin/players", (_req, res) => {
  res.json(heroes.listPlayers());
});
app.post("/admin/rename-hero", (req, res) => {
  try {
    const { owner, name } = req.body as { owner: string; name: string };
    res.json(heroView(heroes.renameHero(String(owner), name)));
  } catch (err) {
    fail(res, err);
  }
});
app.post("/admin/remove", (req, res) => {
  try {
    const { owner } = req.body as { owner: string };
    heroes.deleteHero(String(owner));
    console.log(`The owner removed the hero of ${owner}`);
    res.status(204).end();
  } catch (err) {
    fail(res, err);
  }
});

// Express 5 hands a failure to listen (e.g. the port is taken) to this callback. Exiting with an
// error lets systemd see it (Restart=on-failure) instead of a quiet, successful exit.
const server = app.listen(PORT, HOST, (err) => {
  if (err) {
    console.error(`Could not listen on ${HOST}:${PORT}: ${err.message}`);
    process.exit(1);
  }
  console.log(`Listening on http://${HOST}:${PORT}`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () =>
    server.close(() => {
      db.close();
      process.exit(0);
    }),
  );
}
