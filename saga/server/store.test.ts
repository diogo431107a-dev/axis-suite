import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { openDatabase } from "./db.ts";
import { HERO_NAME_MAX, HeroError, createHeroes, type Heroes } from "./heroes.ts";
import { RANKING_SIZE, createSaves, type Saves, type Summary } from "./saves.ts";

let db: DatabaseSync;
let heroes: Heroes;
let saves: Saves;
let now: number;

/** The HeroError a call throws (fails the test if it doesn't). */
function refusal(fn: () => unknown): HeroError {
  try {
    fn();
  } catch (err) {
    if (err instanceof HeroError) return err;
    throw err;
  }
  throw new Error("expected a HeroError");
}

let made = 0;
/** A Heimdall user's new hero, named after them unless told otherwise. */
function hero(owner: string, heroName = owner) {
  now += 1000 * ++made; // the order heroes were made in breaks ranking ties
  return heroes.createHero(owner, heroName, "knight");
}

const summary = (s: Partial<Summary> = {}): Summary => ({
  level: 1,
  fame: 0,
  front: 0,
  dragonKills: 0,
  dragonKinds: 0,
  loops: 0,
  habits: 1,
  ...s,
});

beforeEach(() => {
  db = openDatabase(":memory:");
  now = Date.parse("2026-12-05T09:00:00Z");
  heroes = createHeroes(db, () => now);
  saves = createSaves(db, () => now);
});

describe("the database", () => {
  let dir = "";
  afterEach(() => {
    if (dir) rmSync(dir, { recursive: true, force: true });
    dir = "";
  });

  it("starts everyone over when it leaves Saga's own accounts behind", () => {
    dir = mkdtempSync(join(tmpdir(), "saga-"));
    const file = join(dir, "saga.db");
    // A database from before Heimdall: schema v1 with a player, a session, an invite and a save.
    const v1 = new DatabaseSync(file);
    v1.exec(`
      PRAGMA user_version = 1;
      CREATE TABLE players (id INTEGER PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL, must_change_password INTEGER NOT NULL DEFAULT 0,
        hero_name TEXT NOT NULL UNIQUE COLLATE NOCASE, avatar TEXT NOT NULL, created_at TEXT NOT NULL, last_seen_at TEXT);
      CREATE TABLE sessions (token_hash TEXT PRIMARY KEY, player_id INTEGER NOT NULL REFERENCES players(id) ON DELETE CASCADE,
        created_at TEXT NOT NULL, last_used_at TEXT NOT NULL);
      CREATE TABLE invites (code TEXT PRIMARY KEY, note TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL,
        expires_at TEXT NOT NULL, used_by INTEGER REFERENCES players(id) ON DELETE SET NULL, used_at TEXT);
      CREATE TABLE saves (player_id INTEGER PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
        revision INTEGER NOT NULL, game_version INTEGER NOT NULL, state TEXT NOT NULL, updated_at TEXT NOT NULL,
        level INTEGER NOT NULL, fame INTEGER NOT NULL, front_index INTEGER NOT NULL, dragon_kills INTEGER NOT NULL,
        dragon_kinds INTEGER NOT NULL, loops INTEGER NOT NULL, habit_count INTEGER NOT NULL);
      INSERT INTO players VALUES (1, 'ana', 'scrypt$x$y', 0, 'Ana', 'sage', '2026-11-01', NULL);
      INSERT INTO sessions VALUES ('h', 1, '2026-11-01', '2026-11-01');
      INSERT INTO invites VALUES ('SAGA-AAAA-BBBB', '', '2026-11-01', '2026-12-01', 1, '2026-11-01');
      INSERT INTO saves VALUES (1, 3, 7, '{"v":7}', '2026-11-02', 4, 12, 3, 0, 0, 0, 2);
    `);
    v1.close();

    const migrated = openDatabase(file);
    const tables = (migrated.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as { name: string }[])
      .map((t) => t.name)
      .sort();
    expect(tables).toEqual(["players", "saves"]);
    expect(migrated.prepare("PRAGMA user_version").get()).toEqual({ user_version: 2 });
    expect(migrated.prepare("SELECT count(*) AS n FROM players").get()).toEqual({ n: 0 });
    expect(migrated.prepare("SELECT count(*) AS n FROM saves").get()).toEqual({ n: 0 });
    // The new hero table works.
    createHeroes(migrated).createHero("prefsbs", "Ana", "sage");
    migrated.close();
  });
});

describe("heroes", () => {
  it("has none until the player makes one", () => {
    expect(heroes.heroOf("prefsbs")).toBeNull();
    const h = heroes.createHero("prefsbs", "  Prefsbs,   Destroyer of Delayed Tasks ", "sage");
    expect(h).toMatchObject({ heroName: "Prefsbs, Destroyer of Delayed Tasks", avatar: "sage" });
    expect(heroes.heroOf("prefsbs")).toEqual(h);
  });

  it("makes one hero per player", () => {
    hero("ana");
    expect(refusal(() => heroes.createHero("ana", "Another", "knight")).status).toBe(409);
  });

  it("refuses a hero name already taken, in any case", () => {
    hero("ana", "Rowan the Steadfast");
    const taken = refusal(() => heroes.createHero("bob", "ROWAN THE STEADFAST", "knight"));
    expect(taken.status).toBe(409);
    expect(heroes.heroOf("bob")).toBeNull();
    // The owner may rename a hero, but not to another hero's name.
    expect(refusal(() => heroes.renameHero("bob", "Rowan the steadfast")).status).toBe(404); // bob has no hero
    hero("bob", "Bob");
    expect(refusal(() => heroes.renameHero("bob", "Rowan the steadfast")).status).toBe(409);
    expect(heroes.renameHero("ana", "Rowan the Steadfast II").heroName).toBe("Rowan the Steadfast II");
  });

  it(`allows names of up to ${HERO_NAME_MAX} letters`, () => {
    expect(hero("ana", "é".repeat(HERO_NAME_MAX)).heroName).toHaveLength(HERO_NAME_MAX);
    expect(refusal(() => heroes.createHero("bob", "x".repeat(HERO_NAME_MAX + 1), "knight")).status).toBe(400);
    expect(refusal(() => heroes.createHero("bob", "   ", "knight")).status).toBe(400);
    expect(refusal(() => heroes.createHero("bob", "Bob", "dragon")).status).toBe(400);
  });

  it("deletes the heroes of users no longer in Heimdall, with their games", () => {
    const a = hero("ana", "Ana");
    const b = hero("bob", "Bob");
    saves.save(a.id, 0, { v: 7 }, summary());
    saves.save(b.id, 0, { v: 7 }, summary());
    expect(heroes.removeUnknownOwners(new Set(["ana", "cyd"]))).toEqual([{ owner: "bob", heroName: "Bob" }]);
    expect(heroes.heroOf("bob")).toBeNull();
    expect(saves.load(b.id)).toBeNull();
    expect(saves.load(a.id)).not.toBeNull();
  });
});

describe("saves", () => {
  it("refuses a save made from an older revision, and hands back the newer one", () => {
    const p = hero("ana");
    expect(saves.save(p.id, 0, { v: 4, gold: 1 }, summary())).toEqual({ ok: true, revision: 1 });
    expect(saves.save(p.id, 1, { v: 4, gold: 2 }, summary())).toEqual({ ok: true, revision: 2 });
    // another tab, still at revision 1
    expect(saves.save(p.id, 1, { v: 4, gold: 99 }, summary())).toEqual({
      ok: false,
      current: { revision: 2, state: { v: 4, gold: 2 } },
    });
    // and a second first save
    expect(saves.save(p.id, 0, { v: 4, gold: 99 }, summary())).toMatchObject({ ok: false });
  });

  it("starts at revision 1 again after starting over", () => {
    const p = hero("ana");
    saves.save(p.id, 0, { v: 4 }, summary());
    heroes.startOver("ana", "Ana Again", "sage");
    expect(saves.load(p.id)).toBeNull();
    // A tab still playing the old game saves as if it were the first save again.
    expect(saves.save(p.id, 1, { v: 4 }, summary())).toEqual({ ok: true, revision: 1 });
  });
});

describe("starting over", () => {
  it("puts the new hero in the player's one row of the Hall of Fame, with fresh numbers", () => {
    const a = hero("prefsbs", "Prefsbs the First");
    saves.save(a.id, 0, { v: 4 }, summary({ fame: 50, level: 9 }));
    const b = heroes.startOver("prefsbs", "Prefsbs, Destroyer of Delayed Tasks", "mystic");
    expect(b).toEqual({ id: a.id, heroName: "Prefsbs, Destroyer of Delayed Tasks", avatar: "mystic" });
    expect(saves.load(a.id)).toBeNull();
    expect(saves.ranking("fame", a.id).rows).toEqual([]); // no game until the page saves the new one
    saves.save(a.id, 0, { v: 4 }, summary());
    expect(saves.ranking("fame", a.id).rows.map((r) => [r.heroName, r.fame, r.you])).toEqual([
      ["Prefsbs, Destroyer of Delayed Tasks", 0, true],
    ]);
  });

  it("frees the old name, refuses another hero's, and may keep one's own", () => {
    hero("ana", "Ana");
    hero("bob", "Bob");
    expect(refusal(() => heroes.startOver("ana", "BOB", "knight")).status).toBe(409);
    expect(heroes.heroOf("ana")?.heroName).toBe("Ana"); // nothing changed
    expect(heroes.startOver("ana", "ana", "ranger").heroName).toBe("ana");
    heroes.startOver("ana", "Ana the Second", "ranger");
    expect(heroes.startOver("bob", "Ana", "knight").heroName).toBe("Ana");
  });

  it("needs a hero to start over from", () => {
    expect(refusal(() => heroes.startOver("nobody", "New", "knight")).status).toBe(404);
  });
});

describe("ranking", () => {
  it("sorts by fame then level, or by level then fame, and the first heroes first on a tie", () => {
    const a = hero("ana");
    const b = hero("bob");
    const c = hero("cyd");
    saves.save(a.id, 0, { v: 4 }, summary({ fame: 10, level: 3 }));
    saves.save(b.id, 0, { v: 4 }, summary({ fame: 10, level: 5 }));
    saves.save(c.id, 0, { v: 4 }, summary({ fame: 2, level: 9 }));
    expect(saves.ranking("fame").rows.map((r) => r.heroName)).toEqual(["bob", "ana", "cyd"]);
    expect(saves.ranking("level").rows.map((r) => r.heroName)).toEqual(["cyd", "bob", "ana"]);
    saves.save(a.id, 1, { v: 4 }, summary({ fame: 10, level: 5 }));
    expect(saves.ranking("fame", a.id).rows.map((r) => [r.rank, r.heroName, r.you])).toEqual([
      [1, "ana", true],
      [2, "bob", false],
      [3, "cyd", false],
    ]);
  });

  it("lists heroes without habits too, and never whose hero it is", () => {
    const a = hero("prefsbs", "Prefsbs, Destroyer of Delayed Tasks");
    saves.save(a.id, 0, { v: 4 }, summary({ habits: 0 }));
    const ranking = saves.ranking("fame", a.id);
    expect(ranking.rows.map((r) => r.heroName)).toEqual(["Prefsbs, Destroyer of Delayed Tasks"]);
    expect(ranking.you).toMatchObject({ rank: 1, you: true });
    expect(JSON.stringify(ranking)).not.toMatch(/"prefsbs"|owner/);
  });

  it("shows the top, and the player's own row below it", () => {
    let last = 0;
    for (let i = 0; i <= RANKING_SIZE; i++) {
      const { id } = heroes.createHero(`player${i}`, `Hero ${i}`, "knight");
      saves.save(id, 0, { v: 4 }, summary({ fame: 1000 - i }));
      last = id;
    }
    const { rows, you } = saves.ranking("fame", last);
    expect(rows).toHaveLength(RANKING_SIZE);
    expect(you).toMatchObject({ rank: RANKING_SIZE + 1, heroName: `Hero ${RANKING_SIZE}`, you: true });
  });
});
