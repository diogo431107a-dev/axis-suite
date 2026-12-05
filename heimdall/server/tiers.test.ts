import { test } from "node:test";
import assert from "node:assert/strict";
import { MODULES } from "./modules.ts";
import { USERS } from "./users.ts";
import { canOpen, effectiveTier, isTopTier, isVisible, moduleTier, tiersAbove } from "./tiers.ts";

test("Valhalla 2 is Tier 3; every other module is Tier 1", () => {
  for (const key of Object.keys(MODULES)) assert.equal(moduleTier(key), key === "valhalla2" ? 3 : 1, key);
});

test("tiers are cumulative", () => {
  assert.equal(canOpen(1, "loggbok"), true);
  assert.equal(canOpen(2, "loggbok"), true);
  assert.equal(canOpen(3, "loggbok"), true);
  assert.equal(canOpen(1, "valhalla2"), false);
  assert.equal(canOpen(2, "valhalla2"), false);
  assert.equal(canOpen(3, "valhalla2"), true);
});

test("admin opens every module", () => {
  for (const key of Object.keys(MODULES)) assert.equal(canOpen("admin", key), true, key);
});

test("a module Heimdall has no tier for is Tier 1, open to everyone", () => {
  assert.equal(moduleTier("not-a-module-yet"), 1);
  assert.equal(canOpen(1, "not-a-module-yet"), true);
  assert.equal(isVisible(1, "not-a-module-yet"), true);
});

test("every current module is visible to every tier", () => {
  for (const key of Object.keys(MODULES)) for (const t of [1, 2, 3, "admin"] as const) assert.ok(isVisible(t, key));
});

test("the tiers above: never admin, none above Tier 3 or admin", () => {
  assert.deepEqual(tiersAbove(1), [2, 3]);
  assert.deepEqual(tiersAbove(2), [3]);
  assert.deepEqual(tiersAbove(3), []);
  assert.deepEqual(tiersAbove("admin"), []);
  assert.equal(isTopTier(1), false);
  assert.equal(isTopTier(3), true);
  assert.equal(isTopTier("admin"), true);
});

test("the starting tiers: diro is admin, everyone else Tier 1", () => {
  for (const user of USERS) assert.equal(effectiveTier(user), user.username === "diro" ? "admin" : 1, user.username);
});
