import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

// systemd sets STATE_DIRECTORY (/var/lib/saga), keeping the heroes and their games outside the
// app and private to the service; locally it falls back to ./data.
export const STATE_DIR = process.env.STATE_DIRECTORY ?? "data";
export const DB_FILE = join(STATE_DIR, "saga.db");

// Each entry upgrades the schema by one version; PRAGMA user_version records how far we got.
// Add new steps to the end, never edit old ones.
const migrations: ((db: DatabaseSync) => void)[] = [
  // v1: players and their sessions, the invite codes that let them join, and one saved game each.
  // The game itself is a JSON blob, so changes to the game never need a migration here; the
  // numbers the ranking sorts by are copied out of it into columns on every save.
  (db) => {
    db.exec(`
      CREATE TABLE players (
        id                   INTEGER PRIMARY KEY,
        username             TEXT NOT NULL UNIQUE COLLATE NOCASE,  -- for signing in, never shown
        password_hash        TEXT NOT NULL,                        -- scrypt$salt$key
        must_change_password INTEGER NOT NULL DEFAULT 0,           -- 1 after the owner resets it
        hero_name            TEXT NOT NULL UNIQUE COLLATE NOCASE,  -- public, in the ranking
        avatar               TEXT NOT NULL,
        created_at           TEXT NOT NULL,
        last_seen_at         TEXT
      );
      CREATE TABLE sessions (
        token_hash   TEXT PRIMARY KEY,                             -- sha256 of the cookie's value
        player_id    INTEGER NOT NULL REFERENCES players(id) ON DELETE CASCADE,
        created_at   TEXT NOT NULL,
        last_used_at TEXT NOT NULL
      );
      CREATE INDEX sessions_player ON sessions (player_id);
      CREATE TABLE invites (
        code       TEXT PRIMARY KEY,                               -- SAGA-XXXX-XXXX, used once
        note       TEXT NOT NULL DEFAULT '',                       -- who it was for
        created_at TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        used_by    INTEGER REFERENCES players(id) ON DELETE SET NULL,
        used_at    TEXT
      );
      CREATE TABLE saves (
        player_id    INTEGER PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
        revision     INTEGER NOT NULL,                             -- +1 on every save
        game_version INTEGER NOT NULL,                             -- the game's state.v
        state        TEXT NOT NULL,                                -- the game as JSON
        updated_at   TEXT NOT NULL,
        level        INTEGER NOT NULL,
        fame         INTEGER NOT NULL,
        front_index  INTEGER NOT NULL,                             -- the furthest foe reached
        dragon_kills INTEGER NOT NULL,
        dragon_kinds INTEGER NOT NULL,
        loops        INTEGER NOT NULL,
        habit_count  INTEGER NOT NULL
      );
      CREATE INDEX saves_by_fame ON saves (fame DESC, level DESC);
      CREATE INDEX saves_by_level ON saves (level DESC, fame DESC);
    `);
  },
  // v2: Saga signs in through Heimdall. Its own players, passwords, sessions and invite codes go,
  // and every hero with them: the owner chose to start everyone over. A player is now a Heimdall
  // user (owner) with a hero, made on their first visit.
  (db) => {
    db.exec(`
      DROP TABLE saves;
      DROP TABLE sessions;
      DROP TABLE invites;
      DROP TABLE players;
      CREATE TABLE players (
        id           INTEGER PRIMARY KEY,
        owner        TEXT NOT NULL UNIQUE,                         -- the Heimdall username, never shown
        hero_name    TEXT NOT NULL UNIQUE COLLATE NOCASE,          -- the name the Hall of Fame shows
        avatar       TEXT NOT NULL,
        created_at   TEXT NOT NULL,
        last_seen_at TEXT
      );
      CREATE TABLE saves (
        player_id    INTEGER PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
        revision     INTEGER NOT NULL,                             -- +1 on every save
        game_version INTEGER NOT NULL,                             -- the game's state.v
        state        TEXT NOT NULL,                                -- the game as JSON
        updated_at   TEXT NOT NULL,
        level        INTEGER NOT NULL,
        fame         INTEGER NOT NULL,
        front_index  INTEGER NOT NULL,                             -- the furthest foe reached
        dragon_kills INTEGER NOT NULL,
        dragon_kinds INTEGER NOT NULL,
        loops        INTEGER NOT NULL,
        habit_count  INTEGER NOT NULL
      );
      CREATE INDEX saves_by_fame ON saves (fame DESC, level DESC);
      CREATE INDEX saves_by_level ON saves (level DESC, fame DESC);
    `);
  },
  // v3: legacies. A row of players is now a hero, and its record (the numbers the Hall of Fame
  // shows) moves onto it from the save, so it outlives the game. A user has one hero in play
  // (retired_at NULL) and any number of legacies, kept when they started over. A hero whose user
  // left Heimdall keeps its row with no owner. Every hero today is in play, with its game.
  (db) => {
    db.exec(`
      CREATE TABLE heroes_v3 (
        id           INTEGER PRIMARY KEY,
        owner        TEXT,                                         -- the Heimdall username, never shown; NULL once they left
        retired_at   TEXT,                                         -- NULL for the hero in play; when it became a legacy
        hero_name    TEXT NOT NULL UNIQUE COLLATE NOCASE,          -- the name the Hall of Fame shows
        avatar       TEXT NOT NULL,
        created_at   TEXT NOT NULL,
        last_seen_at TEXT,
        level        INTEGER NOT NULL DEFAULT 1,
        fame         INTEGER NOT NULL DEFAULT 0,
        front_index  INTEGER NOT NULL DEFAULT 0,                   -- the furthest foe reached
        dragon_kills INTEGER NOT NULL DEFAULT 0,
        dragon_kinds INTEGER NOT NULL DEFAULT 0,
        loops        INTEGER NOT NULL DEFAULT 0,
        habit_count  INTEGER NOT NULL DEFAULT 0
      );
      INSERT INTO heroes_v3 (id, owner, hero_name, avatar, created_at, last_seen_at,
          level, fame, front_index, dragon_kills, dragon_kinds, loops, habit_count)
        SELECT p.id, p.owner, p.hero_name, p.avatar, p.created_at, p.last_seen_at,
          coalesce(s.level, 1), coalesce(s.fame, 0), coalesce(s.front_index, 0), coalesce(s.dragon_kills, 0),
          coalesce(s.dragon_kinds, 0), coalesce(s.loops, 0), coalesce(s.habit_count, 0)
        FROM players p LEFT JOIN saves s ON s.player_id = p.id;
      CREATE TABLE saves_v3 (
        player_id    INTEGER PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
        revision     INTEGER NOT NULL,                             -- +1 on every save
        game_version INTEGER NOT NULL,                             -- the game's state.v
        state        TEXT NOT NULL,                                -- the game as JSON
        updated_at   TEXT NOT NULL
      );
      INSERT INTO saves_v3 SELECT player_id, revision, game_version, state, updated_at FROM saves;
      DROP TABLE saves;
      DROP TABLE players;
      ALTER TABLE heroes_v3 RENAME TO players;
      ALTER TABLE saves_v3 RENAME TO saves;
      CREATE UNIQUE INDEX players_in_play ON players (owner) WHERE retired_at IS NULL;
      CREATE INDEX players_by_fame ON players (fame DESC, level DESC);
      CREATE INDEX players_by_level ON players (level DESC, fame DESC);
    `);
  },
];

/** Opens (creating if needed) the database at `file` and brings its schema up to date. */
export function openDatabase(file: string = DB_FILE): DatabaseSync {
  if (file !== ":memory:") mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.exec("PRAGMA busy_timeout = 5000");
  const { user_version: current } = db.prepare("PRAGMA user_version").get() as { user_version: number };
  // Foreign keys are off while a migration rebuilds tables (SQLite's own procedure for it: they
  // can't be switched inside a transaction), so dropping an old table doesn't take rows that
  // point at it along. They are checked before each step is kept.
  db.exec("PRAGMA foreign_keys = OFF");
  for (let v = current; v < migrations.length; v++) {
    db.exec("BEGIN");
    try {
      migrations[v]!(db);
      const broken = db.prepare("PRAGMA foreign_key_check").all();
      if (broken.length > 0) throw new Error(`Migration ${v + 1} left rows pointing at nothing`);
      db.exec(`PRAGMA user_version = ${v + 1}`);
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
  }
  db.exec("PRAGMA foreign_keys = ON");
  return db;
}
