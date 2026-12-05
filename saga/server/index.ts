import express, { type Request, type Response } from "express";
import { heimdallAuth, knownUsers } from "@axis-suite/heimdall-client/server";
import { HeroError, createHeroes, type Hero } from "./heroes.ts";
import { openDatabase } from "./db.ts";
import { createSaves, parseState, parseSummary } from "./saves.ts";

const HOST = process.env.HOST ?? "127.0.0.1";
const PORT = Number(process.env.PORT ?? 3011);

const db = openDatabase();
const heroes = createHeroes(db);
const saves = createSaves(db);

// Users removed from Heimdall are forgotten at start-up; the installer restarts this service when
// Heimdall's list of users changes. Their games go, and their heroes stay in the Hall of Fame with
// no owner, apart from one in play that hadn't beaten the first boss. VACUUM gives the space back
// to the disk.
const known = knownUsers();
if (known) {
  const forgotten = heroes.removeUnknownOwners(known);
  for (const { owner, kept, deleted } of forgotten) {
    const parts = [];
    if (kept.length > 0) parts.push(`${kept.join(", ")} stay in the Hall of Fame`);
    if (deleted.length > 0) parts.push(`${deleted.join(", ")} was deleted, not past the first boss`);
    console.log(`Forgot ${owner}, no longer a Heimdall user: ${parts.join("; ")}`);
  }
  if (forgotten.length > 0) db.exec("VACUUM");
}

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

// Who is signed in: their own Heimdall username, for their Account page, and their hero, or null
// before they have made one.
app.get("/api/me", (req, res) => {
  const hero = heroes.heroOf(owner(req));
  res.json({ username: owner(req), hero: hero && heroView(hero) });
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

// Starting over: a new hero, with a new name and look, takes the player's place, and the game goes.
// The old hero stays in the Hall of Fame as a legacy if the player asks and it is past the first
// boss. There is no deleting a hero.
app.put("/api/hero", (req, res) => {
  const { heroName, avatar, keepLegacy } = (req.body ?? {}) as {
    heroName?: unknown;
    avatar?: unknown;
    keepLegacy?: unknown;
  };
  if (typeof keepLegacy !== "boolean") {
    return void res.status(400).json({ error: "Expected { heroName, avatar, keepLegacy }" });
  }
  try {
    const hero = heroes.startOver(owner(req), heroName, avatar, keepLegacy);
    console.log(`${owner(req)} started over as ${hero.heroName}${keepLegacy ? ", keeping a legacy" : ""}`);
    res.json(heroView(hero));
  } catch (err) {
    fail(res, err);
  }
});

// The Hall of Fame. A player with a hero also gets their own row, and their legacies are marked.
app.get("/api/ranking", (req, res) => {
  const by = req.query.by === "level" ? "level" : "fame";
  res.json(saves.ranking(by, owner(req)));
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
  // Saved from another tab or device first, or started over there (no game yet).
  res
    .status(409)
    .json({ error: "This game was saved from somewhere else", ...(result.current && withHero(result.current, hero)) });
});

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Not found" });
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
