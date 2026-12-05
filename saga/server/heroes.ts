import type { DatabaseSync } from "node:sqlite";

// Each player's hero. Who a player is comes from Heimdall (their username, the owner); Saga only
// keeps the hero they made on their first visit. The owner is never shown: the Hall of Fame shows
// the hero's name, so a hero's name gives nothing away about anyone's sign-in.

/** The hero looks a player can pick. Keep in step with AVATARS in web/data.js. */
export const AVATARS = ["knight", "ranger", "sage", "minstrel", "mystic", "envoy"] as const;
/** Room for a name and an epithet, e.g. "Prefsbs, Destroyer of Delayed Tasks". */
export const HERO_NAME_MAX = 40;
// Use is recorded at most this often, so playing doesn't write the players table every second.
const TOUCH_EVERY_MS = 60 * 60_000;

// A hero is deleted only when its owner is removed from Heimdall: once a player has a name, they
// stay in the Hall of Fame. Starting over replaces the hero.

/** A request that can't be done, with the status and message the API answers with. */
export class HeroError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export interface Hero {
  id: number;
  heroName: string;
  avatar: string;
}

interface PlayerRow {
  id: number;
  owner: string;
  hero_name: string;
  avatar: string;
  last_seen_at: string | null;
}

const toHero = (r: PlayerRow): Hero => ({ id: r.id, heroName: r.hero_name, avatar: r.avatar });

/** A hero name with its spaces tidied, or the reason it can't be used. */
export function cleanHeroName(name: unknown): string {
  if (typeof name !== "string") throw new HeroError(400, "Give your hero a name.");
  const clean = name.normalize("NFC").replace(/\s+/g, " ").trim();
  if (!clean) throw new HeroError(400, "Give your hero a name.");
  if ([...clean].length > HERO_NAME_MAX) throw new HeroError(400, `A hero name has at most ${HERO_NAME_MAX} letters.`);
  if (/\p{C}/u.test(clean)) throw new HeroError(400, "That hero name has characters that can't be shown.");
  return clean;
}

function checkAvatar(avatar: unknown): string {
  if (typeof avatar !== "string" || !(AVATARS as readonly string[]).includes(avatar)) {
    throw new HeroError(400, "Choose one of the looks.");
  }
  return avatar;
}

export function createHeroes(db: DatabaseSync, now: () => number = Date.now) {
  const iso = (ms = now()) => new Date(ms).toISOString();

  const byOwner = db.prepare("SELECT * FROM players WHERE owner = ?");
  const heroTaken = db.prepare("SELECT 1 FROM players WHERE hero_name = ? AND owner != ?");

  function rowOf(owner: string): PlayerRow | undefined {
    return byOwner.get(owner) as PlayerRow | undefined;
  }

  function requireRow(owner: string): PlayerRow {
    const row = rowOf(owner);
    if (!row) throw new HeroError(404, `${owner} has no hero.`);
    return row;
  }

  function checkHeroFree(heroName: string, owner: string) {
    if (heroTaken.get(heroName, owner)) throw new HeroError(409, `There is already a hero called ${heroName}.`);
  }

  /** The owner's hero, or null before they have made one. Counts as use. */
  function heroOf(owner: string): Hero | null {
    const row = rowOf(owner);
    if (!row) return null;
    const t = now();
    if (!row.last_seen_at || t - Date.parse(row.last_seen_at) > TOUCH_EVERY_MS) {
      db.prepare("UPDATE players SET last_seen_at = ? WHERE id = ?").run(iso(t), row.id);
    }
    return toHero(row);
  }

  /** The owner's first hero. */
  function createHero(owner: string, name: unknown, avatar: unknown): Hero {
    const heroName = cleanHeroName(name);
    const look = checkAvatar(avatar);
    if (rowOf(owner)) throw new HeroError(409, "You already have a hero.");
    checkHeroFree(heroName, owner);
    const at = iso();
    db.prepare("INSERT INTO players (owner, hero_name, avatar, created_at, last_seen_at) VALUES (?, ?, ?, ?, ?)").run(
      owner,
      heroName,
      look,
      at,
      at,
    );
    return toHero(requireRow(owner));
  }

  /**
   * Starting over: a new hero takes the owner's place, with a new name and look and no saved game.
   * Their row in the Hall of Fame becomes the new hero's, and the old name is free for anyone.
   * The new hero counts as made now, for ranking ties.
   */
  function startOver(owner: string, name: unknown, avatar: unknown): Hero {
    const row = requireRow(owner);
    const heroName = cleanHeroName(name);
    const look = checkAvatar(avatar);
    checkHeroFree(heroName, owner);
    db.exec("BEGIN IMMEDIATE");
    try {
      db.prepare("UPDATE players SET hero_name = ?, avatar = ?, created_at = ? WHERE id = ?").run(
        heroName,
        look,
        iso(),
        row.id,
      );
      db.prepare("DELETE FROM saves WHERE player_id = ?").run(row.id);
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
    return toHero(requireRow(owner));
  }

  /** The owner's command: a new name for someone's hero, e.g. one that shouldn't be in the Hall of Fame. The game stays. */
  function renameHero(owner: string, name: unknown): Hero {
    const row = requireRow(owner);
    const heroName = cleanHeroName(name);
    checkHeroFree(heroName, owner);
    db.prepare("UPDATE players SET hero_name = ? WHERE id = ?").run(heroName, row.id);
    return toHero(requireRow(owner));
  }

  /**
   * Deletes the heroes (and games) of owners who are no longer Heimdall users. Returns who they
   * were, with their hero's name, for the log.
   */
  function removeUnknownOwners(known: ReadonlySet<string>): { owner: string; heroName: string }[] {
    const $known = JSON.stringify([...known]);
    const where = "owner NOT IN (SELECT value FROM json_each($known))";
    const removed = db
      .prepare(`SELECT owner, hero_name AS heroName FROM players WHERE ${where} ORDER BY owner`)
      .all({ $known }) as { owner: string; heroName: string }[];
    db.prepare(`DELETE FROM players WHERE ${where}`).run({ $known });
    return removed;
  }

  function listPlayers() {
    return db
      .prepare(
        `SELECT p.owner, p.hero_name AS heroName, p.created_at AS createdAt, p.last_seen_at AS lastSeenAt,
                s.level, s.fame
         FROM players p LEFT JOIN saves s ON s.player_id = p.id ORDER BY p.created_at`,
      )
      .all() as {
      owner: string;
      heroName: string;
      createdAt: string;
      lastSeenAt: string | null;
      level: number | null;
      fame: number | null;
    }[];
  }

  return { heroOf, createHero, startOver, renameHero, removeUnknownOwners, listPlayers };
}

export type Heroes = ReturnType<typeof createHeroes>;
