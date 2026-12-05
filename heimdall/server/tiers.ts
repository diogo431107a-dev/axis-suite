// Tiers of access: which modules each user may open. Heimdall alone decides this. The modules
// never learn a user's tier; they only hear from /whoami whether this user may use them.
//
// Tiers are cumulative: a higher tier opens everything a lower one does. Admin opens every module,
// is never upgraded or downgraded, and is never named to anyone who isn't an admin.
import { MODULES } from "./modules.ts";
import type { User } from "./users.ts";

export type Tier = 1 | 2 | 3 | "admin";

/** The tiers a user can be on or move to, lowest first. Admin is not among them. */
export const PUBLIC_TIERS = [1, 2, 3] as const;

export interface TierInfo {
  /** What users see. */
  label: string;
  /** A few words on what it adds. */
  about: string;
}

export const TIERS: Readonly<Record<Tier, TierInfo>> = {
  1: { label: "Tier 1", about: "The everyday modules: notes, outliner, calendar, journal and the rest." },
  2: { label: "Tier 2", about: "Everything in Tier 1, and more." },
  3: { label: "Tier 3", about: "Everything in Tier 2, and the AI companions of Valhalla 2." },
  admin: { label: "Admin", about: "Every module, for the suite's administrators." },
};

const rank = (tier: Tier): number => (tier === "admin" ? Number.POSITIVE_INFINITY : tier);

/**
 * The tier a user has now. Today that is the tier written in users.ts. Time-limited upgrades will
 * be added here, and only here, so that every check in Heimdall follows them. An admin stays admin.
 */
export function effectiveTier(user: Pick<User, "tier">, _now: number = Date.now()): Tier {
  return user.tier;
}

/** The tier a module belongs to. A module Heimdall has no tier for is open to everyone (Tier 1). */
export function moduleTier(key: string): Tier {
  return MODULES[key]?.tier ?? 1;
}

/** Whether a user on this tier may open the module. */
export function canOpen(tier: Tier, key: string): boolean {
  return rank(tier) >= rank(moduleTier(key));
}

/** Whether the module is shown to this user at all. Admin modules are hidden from everyone else. */
export function isVisible(tier: Tier, key: string): boolean {
  return tier === "admin" || moduleTier(key) !== "admin";
}

/** The tiers above this one that a user could move to, lowest first. None for an admin. */
export function tiersAbove(tier: Tier): Tier[] {
  return PUBLIC_TIERS.filter((t) => rank(t) > rank(tier));
}

/** Whether this tier is the highest one a user can reach (or admin). */
export function isTopTier(tier: Tier): boolean {
  return tiersAbove(tier).length === 0;
}
