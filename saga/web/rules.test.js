import { describe, expect, it } from "vitest";
import { ENEMIES, SCHOOLS, TIERS, TUNE } from "./data.js";
import {
  addHabit,
  attemptFlee,
  applyDamage,
  addTask,
  addVice,
  angelFill,
  angelHere,
  applyStatus,
  attack,
  DEED,
  attackPower,
  blowAgainst,
  buyItem,
  castSpell,
  chooseAngel,
  closeTurn,
  countSince,
  dayKey,
  defeatEnemy,
  defenseOf,
  endTurn,
  finishSession,
  gameOver,
  historyDays,
  isWiped,
  itemCount,
  itemsLeft,
  joinParty,
  logVice,
  lvOf,
  maxHpOf,
  maxMpOf,
  memberGuard,
  nextToPlan,
  removeHabit,
  renameHabit,
  removeVice,
  seed,
  spawnEnemy,
  spellActive,
  spellInfo,
  startSession,
  setHabitNote,
  sheetAttr,
  strike,
  summaryOf,
  tasksPlanned,
  toPlan,
  upgradeToDated,
  viceNow,
  vicePreview,
} from "./rules.js";

describe("a new game", () => {
  it("starts with no companions, vices or tasks", () => {
    const s = seed({ name: "Rowan", avatar: "sage" });
    expect(s).toMatchObject({ habits: [], party: [], vices: [], tasks: [], hero: { name: "Rowan", gold: 80 } });
    expect(summaryOf(s)).toEqual({ level: 1, fame: 0, front: 0, dragonKills: 0, dragonKinds: 0, loops: 0, habits: 0 });
  });
});

describe("the ranking's summary", () => {
  it("counts fame, the road and the kinds of dragon slain", () => {
    const s = seed();
    const h = addHabit(s, { name: "Pilates", attr: "body" });
    joinParty(s, h.id);
    defeatEnemy(s);
    expect(summaryOf(s)).toMatchObject({ fame: 1, front: 1, habits: 1 });
    const dragon = ENEMIES.find((e) => e.tier === 8);
    s.defeated[dragon.key] = 2;
    expect(summaryOf(s).dragonKinds).toBe(1);
  });
});

describe("deleting", () => {
  it("takes a companion out of the party and its points off the hero's sheet", () => {
    const s = seed();
    const a = addHabit(s, { name: "Pilates", attr: "body" });
    const b = addHabit(s, { name: "Guitar", attr: "craft" });
    joinParty(s, a.id);
    joinParty(s, b.id);
    expect(sheetAttr(s, "craft")).toBe(3);
    removeHabit(s, b.id);
    expect(s.party).toEqual([a.id]);
    expect(s.habits.map((h) => h.name)).toEqual(["Pilates"]);
    expect(sheetAttr(s, "craft")).toBe(0);
  });

  it("keeps the points a vice already took", () => {
    const s = seed();
    addHabit(s, { name: "Pilates", attr: "body" });
    const v = addVice(s, { name: "Smoking", attr: "body", cost: 15, drain: 2 });
    logVice(s, v.id);
    removeVice(s, v.id);
    expect(s.vices).toEqual([]);
    expect(sheetAttr(s, "body")).toBe(1);
  });
});

describe("a companion's name", () => {
  it("can't be one already in use, case and spaces ignored", () => {
    const s = seed();
    expect(addHabit(s, { name: "Pilates", attr: "body" })).toBeTruthy();
    expect(addHabit(s, { name: " pilates ", attr: "craft" })).toBeNull();
    expect(s.habits.length).toBe(1);
    expect(addHabit(s, { name: "Pilates at home", attr: "body" })).toBeTruthy();
  });

  it("is free again once its companion is deleted", () => {
    const s = seed();
    const h = addHabit(s, { name: "Pilates", attr: "body" });
    removeHabit(s, h.id);
    expect(addHabit(s, { name: "Pilates", attr: "body" })).toBeTruthy();
  });

  it("has at most nameMax letters", () => {
    const s = seed();
    const h = addHabit(s, { name: "x".repeat(TUNE.nameMax + 5), attr: "body" });
    expect(h.name.length).toBe(TUNE.nameMax);
  });
});

describe("renaming a companion", () => {
  const two = () => {
    const s = seed();
    const a = addHabit(s, { name: "Pilates", attr: "body" });
    const b = addHabit(s, { name: "Guitar", attr: "craft" });
    joinParty(s, a.id);
    a.xp = 40;
    return { s, a, b };
  };

  it("changes only the name, and the log says so", () => {
    const { s, a } = two();
    expect(renameHabit(s, a.id, "  Morning pilates ")).toBe(a);
    expect(a).toMatchObject({ id: "h1", name: "Morning pilates", xp: 40 });
    expect(s.party).toEqual([a.id]);
    expect(s.log[0].text).toBe("Pilates is now called Morning pilates.");
  });

  it("refuses an empty name, or one another companion has", () => {
    const { s, a } = two();
    expect(renameHabit(s, a.id, "   ")).toBe("empty");
    expect(renameHabit(s, a.id, " gUITAR ")).toBe("taken");
    expect(a.name).toBe("Pilates");
  });

  it("can change only the capitals of its own name", () => {
    const { s, a } = two();
    expect(renameHabit(s, a.id, "PILATES")).toBe(a);
    expect(a.name).toBe("PILATES");
  });

  it("changes nothing and logs nothing for the same name", () => {
    const { s, a } = two();
    const lines = s.log.length;
    expect(renameHabit(s, a.id, "Pilates ")).toBe(a);
    expect(s.log.length).toBe(lines);
  });

  it("lets companions from older saves that share a name take new ones", () => {
    const { s, a, b } = two();
    b.name = "Pilates";
    expect(renameHabit(s, b.id, "Guitar")).toBe(b);
    expect(renameHabit(s, a.id, "Pilates at home")).toBe(a);
  });

  it("frees the old name", () => {
    const { s, a } = two();
    renameHabit(s, a.id, "Yoga");
    expect(addHabit(s, { name: "Pilates", attr: "body" })).toBeTruthy();
  });
});

describe("a companion's note", () => {
  it("starts empty, is trimmed and has a limit", () => {
    const s = seed();
    const h = addHabit(s, { name: "Pilates", attr: "body" });
    expect(h.note).toBe("");
    setHabitNote(s, h.id, "  Twice a week counts.  ");
    expect(h.note).toBe("Twice a week counts.");
    setHabitNote(s, h.id, "x".repeat(TUNE.noteMax + 10));
    expect(h.note.length).toBe(TUNE.noteMax);
  });
});

describe("the road", () => {
  it("tells of a region when the party first reaches it", () => {
    const s = seed();
    addHabit(s, { name: "Pilates", attr: "body" });
    for (let i = 0; i < 6; i++) defeatEnemy(s);
    expect(s.enemy.key).toBe(ENEMIES[6].key);
    expect(s.log.map((l) => l.text)).toContain(TIERS[1].lore);
  });

  it("begins again after the last foe", () => {
    const s = seed();
    addHabit(s, { name: "Pilates", attr: "body" });
    for (let i = 0; i < ENEMIES.length; i++) defeatEnemy(s);
    expect(s.loops).toBe(1);
    expect(s.enemy.star).toBe(1);
    expect(s.log[0].text).toContain("the rats are bigger");
  });
});

describe("a vice's name", () => {
  it("can't be one another vice has, case and spaces ignored", () => {
    const s = seed();
    expect(addVice(s, { name: "Smoking", attr: "body", cost: 10, drain: 2 })).toBeTruthy();
    expect(addVice(s, { name: " SMOKING ", attr: "mind", cost: 5, drain: 1 })).toBeNull();
    expect(s.vices.length).toBe(1);
  });

  it("is free again once its vice is deleted, and may match a companion's", () => {
    const s = seed();
    const v = addVice(s, { name: "Smoking", attr: "body", cost: 10, drain: 2 });
    removeVice(s, v.id);
    expect(addVice(s, { name: "Smoking", attr: "body", cost: 10, drain: 2 })).toBeTruthy();
    addHabit(s, { name: "Doomscrolling", attr: "mind" });
    expect(addVice(s, { name: "Doomscrolling", attr: "mind", cost: 10, drain: 2 })).toBeTruthy();
  });
});

describe("logging a vice", () => {
  it("says beforehand what it will take", () => {
    const s = seed();
    addHabit(s, { name: "Pilates", attr: "body" });
    const v = addVice(s, { name: "Smoking", attr: "body", cost: 15, drain: 2 });
    expect(vicePreview(s, v)).toEqual({ drain: 2, cost: 15, canPay: true });
    s.hero.gold = 0;
    expect(vicePreview(s, v).canPay).toBe(false);
    const r = logVice(s, v.id, () => 0);
    expect(r.drained).toBe(2);
    expect(r.paid).toBe(0);
  });
});

describe("dated history", () => {
  const T = new Date(2026, 10, 14, 20, 0).getTime();
  it("keeps the day of every check-in, and the Angel's extra attack is not one", () => {
    const s = seed();
    const h = addHabit(s, { name: "Pilates", attr: "body" });
    joinParty(s, h.id);
    h.days["2020-01-01"] = 3;
    attack(s, h.id, () => 0.5, T);
    expect(h.days).toEqual({ [dayKey(T)]: 1 });
    expect(h.lastAt).toBe(T);
    endTurn(s, () => 0.5);
    Object.assign(s.angel, { who: "lunaria", left: 3 });
    attack(s, h.id, () => 0.5, T + 60000);
    expect(h.days[dayKey(T)]).toBe(2);
    expect(historyDays(h.days)).toEqual([{ day: dayKey(T), n: 2 }]);
    expect(countSince(h.days, 7, T + 6 * 86400000)).toBe(2);
    expect(countSince(h.days, 7, T + 7 * 86400000)).toBe(0);
  });

  it("brings older saves up to date without inventing dates", () => {
    const s = seed();
    const h = addHabit(s, { name: "Pilates", attr: "body" });
    const v = addVice(s, { name: "Smoking", attr: "body", cost: 10, drain: 2 });
    delete h.days;
    delete h.lastAt;
    delete v.times;
    v.heat = 3;
    upgradeToDated(s);
    expect(h).toMatchObject({ days: {}, lastAt: null });
    expect(v.times).toEqual([]);
    expect(v).not.toHaveProperty("heat");
  });
});

describe("a vice repeated", () => {
  const T = new Date(2026, 10, 14, 20, 0).getTime(),
    D = 86400000;
  it("costs more for each tithe in the last 7 days, and only time cools it", () => {
    const s = seed();
    s.hero.gold = 1000;
    addHabit(s, { name: "Pilates", attr: "body" }).xp = 2000;
    const v = addVice(s, { name: "Smoking", attr: "body", cost: 10, drain: 2 });
    expect(viceNow(v, T)).toEqual({ cost: 10, drain: 2 });
    logVice(s, v.id, () => 0.5, T);
    expect(viceNow(v, T)).toEqual({ cost: 13, drain: 3 });
    const r = logVice(s, v.id, () => 0.5, T + D);
    expect(r.paid).toBe(13);
    expect(viceNow(v, T + D).cost).toBe(16);
    defeatEnemy(s, () => 0.5);
    expect(viceNow(v, T + D).cost).toBe(16);
    expect(viceNow(v, T + 7 * D).cost).toBe(13);
    expect(viceNow(v, T + 8 * D)).toEqual({ cost: 10, drain: 2 });
    expect(v.count).toBe(2);
  });
});

describe("a chest after victory", () => {
  it("always comes after a boss, and its items land in the bag", () => {
    const s = seed();
    s.enemy = spawnEnemy(5);
    const before = { ...s.bag };
    const chest = defeatEnemy(s, () => 0.99).pay.chest;
    expect(Object.keys(chest)).toHaveLength(3);
    for (const [k, n] of Object.entries(chest)) {
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(3);
      expect(s.bag[k]).toBe(before[k] + n);
    }
    expect(s.log.some((l) => l.text.includes("leaves a chest"))).toBe(true);
  });

  it("comes after an ordinary foe one time in four", () => {
    const s = seed();
    expect(defeatEnemy(s, () => TUNE.chest.chance).pay.chest).toBeNull();
    expect(defeatEnemy(s, () => TUNE.chest.chance - 0.01).pay.chest).not.toBeNull();
    expect(itemCount("remedy", 2)).toBe("2 Remedies");
    expect(itemCount("ether", 1)).toBe("1 Ether");
  });
});

describe("the Angel's place", () => {
  const party = (n = 1) => {
    const s = seed();
    const units = [];
    for (let i = 0; i < n; i++) {
      const h = addHabit(s, { name: "Habit " + i, attr: "body" });
      joinParty(s, h.id);
      units.push(h);
    }
    // A foe that won't fall during the test.
    s.enemy.maxHp = s.enemy.hp = 1e7;
    return { s, units };
  };
  const quiet = () => 0.5; // an average blow, and no critical hit
  const arrive = (s, who) => {
    chooseAngel(s, who);
    s.angel.left = TUNE.angel.turns;
  };
  const bite = { hits: [1, 1], size: "medium", name: "Bite", target: "one" };

  it("is chosen once, and only by name", () => {
    const { s } = party();
    expect(chooseAngel(s, "nobody")).toBe(false);
    expect(chooseAngel(s, "alecta")).toBe(true);
    expect(chooseAngel(s, "lunaria")).toBe(false);
    expect(s.angel.who).toBe("alecta");
  });

  it("does not fill until she is chosen, or on a turn with no deed", () => {
    const { s, units } = party();
    attack(s, units[0].id, quiet);
    endTurn(s, quiet);
    expect(s.angel.bar).toBe(0);
    chooseAngel(s, "lunaria");
    endTurn(s, quiet);
    endTurn(s, quiet);
    expect(s.angel.bar).toBe(0);
    units[0].hp = maxHpOf(units[0]);
    attack(s, units[0].id, quiet);
    endTurn(s, quiet);
    expect(s.angel.bar).toBeGreaterThan(0);
  });

  it("takes about 33 turns for a small party and about 22 for a full one", () => {
    expect(TUNE.angel.bar / angelFill(2, 0.05)).toBeCloseTo(33, -1);
    expect(TUNE.angel.bar / angelFill(5, 0.2)).toBeCloseTo(22, -1);
  });

  it("arrives on a full bar, stays 6 turns, then the bar starts again", () => {
    const { s, units } = party();
    chooseAngel(s, "lunaria");
    s.angel.bar = TUNE.angel.bar - 0.5;
    attack(s, units[0].id, quiet);
    endTurn(s, quiet);
    expect(s.angel).toMatchObject({ bar: 0, left: 6, arriving: true });
    for (let i = 6; i > 0; i--) {
      expect(angelHere(s)).toBe(true);
      attack(s, units[0].id, quiet);
      units[0].hp = maxHpOf(units[0]);
      endTurn(s, quiet);
      expect(s.angel.left).toBe(i - 1);
    }
    expect(angelHere(s)).toBe(false);
    expect(s.angel.bar).toBe(0);
  });

  it("stays when the party falls, with the turns she has left", () => {
    const { s, units } = party();
    arrive(s, "lunaria");
    s.angel.arriving = true;
    s.angel.bar = 0;
    units[0].hp = 0;
    expect(isWiped(s)).toBe(true);
    gameOver(s);
    expect(s.angel).toMatchObject({ who: "lunaria", left: TUNE.angel.turns, arriving: true });
  });

  it("gives Lunaria's extra attack damage only: one check-in and one deed", () => {
    const { s, units } = party();
    const u = units[0];
    const plain = attack(s, u.id, quiet).dmg;
    endTurn(s, quiet);
    arrive(s, "lunaria");
    const checkins = u.checkins;
    const hp = s.enemy.hp;
    const res = attack(s, u.id, quiet);
    expect(u.checkins).toBe(checkins + 1);
    expect(s.angel.deeds).toBe(1);
    expect(res.echo.dmg).toBe(Math.round(attackPower(u) * TUNE.angel.lunaria.echo));
    expect(hp - s.enemy.hp).toBe(plain + res.echo.dmg);
  });

  it("follows every action with the extra attack, and the foe does not counter it", () => {
    const { s, units } = party();
    const u = units[0];
    s.enemy.key = ENEMIES.find((e) => e.atk.counter).key;
    arrive(s, "lunaria");
    const r = memberGuard(s, u.id, quiet);
    expect(r.echo.dmg).toBeGreaterThan(0);
    expect(r.counter).toBeUndefined();
    endTurn(s, quiet);
    u.hp = maxHpOf(u);
    const t = addTask(s, { name: "Call the plumber", school: "force" });
    expect(castSpell(s, u.id, t.id, quiet).echo.dmg).toBeGreaterThan(0);
  });

  it("lets the extra attack win the battle, and doesn't strike a foe already beaten", () => {
    const { s, units } = party();
    const u = units[0];
    arrive(s, "lunaria");
    s.enemy.maxHp = 1000;
    s.enemy.hp = Math.round(attackPower(u)) + 1;
    const won = attack(s, u.id, quiet);
    expect(won.echo.dmg).toBeGreaterThan(0);
    expect(won.kill).toBeTruthy();
    expect(s.frontIndex).toBe(1);

    const next = party();
    arrive(next.s, "lunaria");
    next.s.enemy.hp = 1;
    const once = attack(next.s, next.units[0].id, quiet);
    expect(once.kill).toBeTruthy();
    expect(once.echo).toBeUndefined();
  });

  it("has Lunaria shelter the party and restore it each turn", () => {
    const { s, units } = party();
    const u = units[0];
    const bare = strike(s, u, bite, quiet).dmg;
    u.hp = maxHpOf(u);
    arrive(s, "lunaria");
    expect(strike(s, u, bite, quiet).dmg).toBe(Math.max(1, Math.round(bare * (1 - TUNE.angel.lunaria.shelter))));
    u.hp = 10;
    u.mp = 0;
    expect(closeTurn(s).regen).toEqual([
      { id: u.id, hp: Math.ceil(maxHpOf(u) * 0.1), mp: Math.ceil(maxMpOf(u) * 0.1) },
    ]);
  });

  it("has Alecta weaken the foe and sharpen the party's aim", () => {
    const { s, units } = party();
    const u = units[0];
    const bare = strike(s, u, bite, quiet).dmg;
    u.hp = maxHpOf(u);
    const plain = attack(s, u.id, quiet).dmg;
    endTurn(s, quiet);
    u.hp = maxHpOf(u);
    arrive(s, "alecta");
    expect(strike(s, u, bite, quiet).dmg).toBe(Math.max(1, Math.round(bare * (1 - TUNE.angel.alecta.unnerved))));
    u.hp = maxHpOf(u);
    const rolls = [0.5, 0.3]; // the spread, then the critical roll: no critical at 10%, a critical at 40%
    const res = attack(s, u.id, () => rolls.shift() ?? 0.5);
    expect(res.crit).toBe(true);
    expect(res.dmg).toBe(Math.round(Math.round(plain * 1.5) * TUNE.angel.alecta.exposed));
    expect(res.echo).toBeUndefined();
    expect(closeTurn(s).regen).toEqual([]);
  });

  it("comes back about every 40 turns for two companions acting every turn", () => {
    const { s, units } = party(2);
    chooseAngel(s, "alecta");
    let visits = 0;
    for (let t = 0; t < 330; t++) {
      for (const u of units) {
        u.hp = maxHpOf(u);
        attack(s, u.id, quiet);
      }
      s.enemy.hp = s.enemy.maxHp;
      endTurn(s, quiet);
      if (s.angel.arriving) {
        visits++;
        s.angel.arriving = false;
      }
    }
    expect(visits).toBeGreaterThanOrEqual(7);
    expect(visits).toBeLessThanOrEqual(10);
  });
});

describe("XP lost to knockouts", () => {
  const party = () => {
    const s = seed();
    const a = addHabit(s, { name: "Pilates", attr: "body" });
    const b = addHabit(s, { name: "Sleep", attr: "vitality" });
    joinParty(s, a.id);
    joinParty(s, b.id);
    for (const u of [a, b]) u.xp = 15; // most of the way to LV 2
    startSession(s);
    return { s, a, b };
  };

  it("is nothing for a knockout alone", () => {
    const { s, a } = party();
    applyDamage(s, a, a.hp);
    expect(a.hp).toBe(0);
    expect(a.xp).toBe(15);
    expect(s.log[0].text).toBe("Pilates is knocked out.");
  });

  it("is taken from everyone when the whole party falls", () => {
    const { s, a, b } = party();
    applyDamage(s, a, a.hp);
    applyDamage(s, b, b.hp);
    const lost = gameOver(s);
    expect(a.xp).toBeLessThan(15);
    expect(b.xp).toBeLessThan(15);
    expect(lost.map((l) => l.xp)).toEqual([15 - a.xp, 15 - b.xp]);
    expect(s.log[0].text).toBe(`The fall costs XP: Pilates −${15 - a.xp}, Sleep −${15 - b.xp}.`);
    expect(finishSession(s).members.map((m) => m.lost)).toEqual([15 - a.xp, 15 - b.xp]);
  });

  it("is nothing when the rest of the party escapes", () => {
    const { s, a } = party();
    applyDamage(s, a, a.hp);
    expect(attemptFlee(s, () => 0).ok).toBe(true);
    finishSession(s);
    expect(a.xp).toBe(15);
  });
});

describe("the party falls", () => {
  const fallen = () => {
    const s = seed();
    const a = addHabit(s, { name: "Pilates", attr: "body" });
    const b = addHabit(s, { name: "Sleep", attr: "vitality" });
    joinParty(s, a.id);
    joinParty(s, b.id);
    startSession(s);
    s.enemy.hp = 50;
    s.enemy.eng = { [a.id]: 40 };
    s.enemy.firstHit = a.id;
    a.hp = 0;
    b.hp = 0;
    b.statuses = [{ id: "poison", left: null }];
    gameOver(s);
    return { s, a, b };
  };

  it("leaves the foe its wounds and the credit earned against it", () => {
    const { s, a } = fallen();
    expect(s.enemy.hp).toBe(50);
    expect(s.enemy.eng).toEqual({ [a.id]: 40 });
    expect(s.enemy.firstHit).toBe(a.id);
  });

  it("keeps the party down until the battle closes, then wakes it at camp with 1 HP", () => {
    const { s, a, b } = fallen();
    expect(isWiped(s)).toBe(true);
    const report = finishSession(s);
    expect(report.gameOver).toBe(true);
    expect([a.hp, b.hp]).toEqual([1, 1]);
    expect(b.statuses).toEqual([]);
  });

  it("wakes the party at once outside a battle", () => {
    const s = seed();
    const a = addHabit(s, { name: "Pilates", attr: "body" });
    joinParty(s, a.id);
    a.hp = 0;
    gameOver(s);
    expect(a.hp).toBe(1);
  });
});

describe("a deed as a spell", () => {
  const ready = (attr = "vitality") => {
    const s = seed();
    const u = addHabit(s, { name: "Sleep", attr });
    joinParty(s, u.id);
    return { s, u };
  };

  it("needs no task, costs MP and counts the habit and the cast", () => {
    const { s, u } = ready();
    u.hp = 10;
    const now = new Date(2026, 11, 4, 9).getTime();
    const mp = u.mp;
    const res = castSpell(s, u.id, DEED, () => 0.5, now);
    expect(res).toBeTruthy();
    expect(u.mp).toBeLessThan(mp);
    expect(u.checkins).toBe(1);
    expect(u.casts).toBe(1);
    expect(u.days).toEqual({ [dayKey(now)]: 1 });
    expect(u.hp).toBeGreaterThan(10);
    expect(s.angel.deeds).toBe(1);
  });

  it("can't be cast twice in a turn, or without the MP", () => {
    const { s, u } = ready();
    expect(castSpell(s, u.id, DEED)).toBeTruthy();
    expect(castSpell(s, u.id, DEED)).toBeNull();
    endTurn(s, () => 0.5);
    u.hp = maxHpOf(u);
    u.mp = 0;
    expect(castSpell(s, u.id, DEED)).toBeNull();
  });

  it("leaves a task cast as it was: the task is done and the habit is not counted", () => {
    const { s, u } = ready("body");
    const t = addTask(s, { name: "Move the sofa", school: "force" });
    castSpell(s, u.id, t.id, () => 0.5);
    expect(t.done).toBe(true);
    expect(u.checkins).toBe(0);
    expect(u.casts).toBe(1);
  });
});

describe("a spell explains itself", () => {
  const quiet = () => 0.5;
  const ready = (attr) => {
    const s = seed();
    const u = addHabit(s, { name: "Habit", attr });
    joinParty(s, u.id);
    s.enemy = spawnEnemy(ENEMIES.findIndex((e) => e.key === "frost-giant"));
    s.enemy.hp = s.enemy.maxHp = 1e6;
    return { s, u };
  };

  it("says what its own school does, and when", () => {
    const { s, u } = ready("body");
    const i = spellInfo(s, u);
    expect(i.school).toBe("force");
    expect(i.when).toBe("now");
    expect(i.does).toBe(SCHOOLS.force.does);
    expect(spellInfo(s, ready("order").u).when).toBe("turn");
    expect(spellInfo(s, ready("mind").u).when).toBe("foe");
  });

  it("gives Force's damage as a cast would deal it", () => {
    const { s, u } = ready("body");
    const said = Number(spellInfo(s, u).now.match(/About (\d+) damage/)[1]);
    const dealt = castSpell(s, u.id, DEED, quiet).dmg;
    expect(Math.abs(said - dealt)).toBeLessThanOrEqual(1);
  });

  it("grows at the next level", () => {
    const num = (t) => Number(t.match(/(\d+)/)[1]);
    for (const attr of ["body", "vitality", "mind", "craft", "order", "resolve"]) {
      const { s, u } = ready(attr);
      expect(num(spellInfo(s, u, 5).now)).toBeGreaterThan(num(spellInfo(s, u, 1).now));
    }
  });

  it("keeps Charm's odds in words", () => {
    const { s, u } = ready("charisma");
    expect(spellInfo(s, u).now).not.toMatch(/\d/);
  });

  it("knows Ward and Anthem last only the turn they were cast", () => {
    for (const [attr, sc] of [
      ["order", "ward"],
      ["craft", "anthem"],
    ]) {
      const { s, u } = ready(attr);
      expect(spellActive(s, sc)).toBe(false);
      castSpell(s, u.id, DEED, quiet);
      expect(spellActive(s, sc)).toBe(true);
      expect(spellInfo(s, u).active).toBe(true);
      endTurn(s, quiet);
      expect(spellActive(s, sc)).toBe(false);
    }
  });

  it("knows Insight and Charm wait on the foe until its turn uses them up", () => {
    for (const [attr, sc] of [
      ["mind", "insight"],
      ["charisma", "charm"],
    ]) {
      const { s, u } = ready(attr);
      castSpell(s, u.id, DEED, () => 0); // a sure charm
      expect(spellActive(s, sc)).toBe(true);
      endTurn(s, quiet);
      expect(spellActive(s, sc)).toBe(false);
    }
  });
});

describe("the battle log", () => {
  const quiet = () => 0.5;
  const ready = (attr, foe = "frost-giant") => {
    const s = seed();
    const u = addHabit(s, { name: "Habit", attr });
    joinParty(s, u.id);
    s.enemy = spawnEnemy(ENEMIES.findIndex((e) => e.key === foe));
    s.enemy.hp = s.enemy.maxHp = 1e6;
    return { s, u };
  };
  const at = (s, part) => s.log.findIndex((l) => l.text.includes(part)); // 0 is the newest

  it("has the damage a spell deals", () => {
    const { s, u } = ready("body");
    const res = castSpell(s, u.id, DEED, quiet);
    expect(s.log[0].text).toBe(`Force hits Frost Giant for ${res.dmg}.`);
  });

  it("has a blow before the counter it drew", () => {
    const { s, u } = ready("body", "cave-bear");
    attack(s, u.id, quiet);
    expect(at(s, "hits back")).toBeGreaterThanOrEqual(0);
    expect(at(s, "hits back")).toBeLessThan(at(s, "Habit hits"));
  });

  it("has poison's bite at the end of the turn", () => {
    const { s, u } = ready("body", "cellar-rat");
    applyStatus(u, "poison");
    endTurn(s, quiet);
    expect(at(s, "from poison")).toBeGreaterThanOrEqual(0);
  });

  it("names who took what from the foe's attack", () => {
    const { s, u } = ready("body", "cellar-rat");
    const hp = u.hp;
    endTurn(s, quiet);
    expect(at(s, `Habit takes ${hp - u.hp}`)).toBeGreaterThanOrEqual(0);
  });

  it("has what Mend heals", () => {
    const { s, u } = ready("vitality");
    u.hp = 10;
    castSpell(s, u.id, DEED, quiet);
    expect(s.log.some((l) => l.text === `Mend: Habit +${u.hp - 10} HP.`)).toBe(true);
  });

  it("has what Lunaria gives back at the end of a turn", () => {
    const { s, u } = ready("body", "cellar-rat");
    Object.assign(s.angel, { who: "lunaria", left: 3 });
    u.hp = maxHpOf(u) - 10;
    endTurn(s, quiet);
    expect(at(s, "Lunaria tends the party: Habit +")).toBeGreaterThanOrEqual(0);
  });

  it("has a level reached after a victory", () => {
    const { s, u } = ready("body", "cellar-rat");
    s.enemy.hp = 1;
    s.enemy.eng[u.id] = 1;
    u.xp = lvOf(u).need - 1; // one XP short of LV 2
    attack(s, u.id, quiet);
    expect(lvOf(u).level).toBe(2);
    expect(at(s, "Habit reaches LV 2, with full HP and MP.")).toBeGreaterThanOrEqual(0);
  });

  it("has the foe's attack before the knockouts it caused", () => {
    const { s, u } = ready("body");
    u.hp = 1;
    endTurn(s, quiet);
    expect(at(s, "is knocked out")).toBeGreaterThanOrEqual(0);
    expect(at(s, "is knocked out")).toBeLessThan(at(s, "attacks with"));
  });
});

describe("a blow against a foe's defense", () => {
  it("always lands for at least 60% of its power", () => {
    const worst = Math.max(...ENEMIES.map(defenseOf));
    expect(worst).toBeLessThanOrEqual(0.4);
    expect(defenseOf(ENEMIES.find((e) => e.key === "elder-dragon"))).toBeGreaterThan(0);
    expect(defenseOf(ENEMIES.find((e) => e.key === "cellar-rat"))).toBe(0);
  });

  it("takes the foe's defense off the damage dealt", () => {
    const s = seed();
    const u = addHabit(s, { name: "Pilates", attr: "body" });
    joinParty(s, u.id);
    s.enemy = spawnEnemy(ENEMIES.findIndex((e) => e.key === "frost-giant"));
    s.enemy.hp = s.enemy.maxHp = 1e6;
    const def = defenseOf(ENEMIES.find((e) => e.key === "frost-giant"));
    const res = attack(s, u.id, () => 0.5);
    expect(res.dmg).toBe(Math.round(Math.round(attackPower(u)) * (1 - def)));
    expect(blowAgainst(u, s.enemy)).toBeCloseTo(attackPower(u) * (1 - def));
  });

  it("grows faster than the level: level 10 hits far more than ten times level 1", () => {
    const s = seed();
    const u = addHabit(s, { name: "Pilates", attr: "body" });
    const p1 = attackPower(u);
    u.xp = 1e4;
    expect(attackPower(u) / p1).toBeGreaterThan(10);
  });
});

describe("the shop", () => {
  it("sells a Phoenix Feather for 72 gold", () => {
    const s = seed();
    s.hero.gold = 72;
    const n = s.bag.feather;
    expect(buyItem(s, "feather")).toBe(true);
    expect(s.bag.feather).toBe(n + 1);
    expect(s.hero.gold).toBe(0);
  });
});

describe("a foe that gathers strength", () => {
  const quiet = () => 0.5;
  const ready = (foe = "frost-giant", n = 1) => {
    const s = seed();
    const units = [];
    for (let i = 0; i < n; i++) {
      const u = addHabit(s, { name: "Habit " + i, attr: "body" });
      joinParty(s, u.id);
      u.xp = 1e5; // tough enough to stand through a few turns
      u.hp = maxHpOf(u);
      units.push(u);
    }
    s.enemy = spawnEnemy(ENEMIES.findIndex((e) => e.key === foe));
    s.enemy.hp = s.enemy.maxHp = 1e6;
    return { s, u: units[0], units };
  };
  // The damage the party takes on a turn, with everyone healed first so no one falls.
  const taken = (s, units) => {
    units.forEach((u) => (u.hp = maxHpOf(u)));
    const before = units.reduce((t, u) => t + u.hp, 0);
    const rep = endTurn(s, quiet);
    return { rep, dmg: before - units.reduce((t, u) => t + u.hp, 0) };
  };

  it("are the giants, the dragons and the bosses from tier II on", () => {
    const chargers = ENEMIES.filter((e) => e.atk.charge);
    expect(chargers.every((e) => e.base === "giant" || e.base === "dragon" || (e.idx === 5 && e.tier >= 2))).toBe(true);
    expect(ENEMIES.filter((e) => e.base === "giant" || e.base === "dragon").every((e) => e.atk.charge)).toBe(true);
    expect(ENEMIES.filter((e) => e.idx === 5 && e.tier >= 2).every((e) => e.atk.charge)).toBe(true);
    expect(ENEMIES.find((e) => e.key === "pale-grub").atk.charge).toBeFalsy();
  });

  it("spends every third turn gathering strength, and the next one lands 2.5 times as hard", () => {
    const { s, units } = ready();
    const plain = taken(s, units).dmg;
    taken(s, units);
    const charging = taken(s, units);
    expect(charging.dmg).toBe(0);
    expect(charging.rep).toMatchObject({ charging: true, events: [] });
    expect(s.enemy.charged).toBe(true);
    expect(s.log.some((l) => l.text === "Frost Giant gathers its strength.")).toBe(true);
    const hit = taken(s, units);
    expect(hit.rep.unleashed).toBe(true);
    expect(hit.dmg / plain).toBeCloseTo(TUNE.charge.mult, 1);
    expect(s.enemy.charged).toBe(false);
    expect(s.log.some((l) => l.text.startsWith("Frost Giant unleashes Slam"))).toBe(true);
    taken(s, units);
    expect(taken(s, units).rep.charging).toBe(true);
  });

  it("is still turned aside by a guard", () => {
    const { s, u, units } = ready();
    s.enemy.charged = true;
    memberGuard(s, u.id, quiet);
    const guarded = taken(s, units).dmg;
    s.enemy.charged = true;
    expect(guarded / taken(s, units).dmg).toBeCloseTo(TUNE.guardShare, 1);
  });

  it("loses the gathered strength when charmed", () => {
    const { s, u, units } = ready();
    s.enemy.charged = true;
    s.enemy.charmed = u.id;
    const r = taken(s, units);
    expect(r.dmg).toBe(0);
    expect(r.rep).toMatchObject({ charmed: true, lostCharge: true });
    expect(s.enemy.charged).toBe(false);
    expect(s.log.some((l) => l.text.endsWith("loses its turn, and the strength it gathered."))).toBe(true);
  });

  it("forgets it when the party falls", () => {
    const { s, u } = ready();
    s.enemy.charged = true;
    u.hp = 0;
    gameOver(s);
    expect(s.enemy.charged).toBe(false);
  });

  it("is never a foe without it", () => {
    const { s, units } = ready("cellar-rat");
    for (let i = 0; i < 6; i++) expect(taken(s, units).dmg).toBeGreaterThan(0);
    expect(s.enemy.charged).toBe(false);
  });

  it("works on a foe saved before it existed", () => {
    const { s, units } = ready();
    delete s.enemy.turns;
    delete s.enemy.charged;
    taken(s, units);
    taken(s, units);
    expect(taken(s, units).rep.charging).toBe(true);
  });
});

describe("planning a turn", () => {
  const ready = (n = 3) => {
    const s = seed();
    const units = [];
    for (let i = 0; i < n; i++) {
      const u = addHabit(s, { name: "Habit " + i, attr: "body" });
      joinParty(s, u.id);
      units.push(u);
    }
    return { s, units, ids: units.map((u) => u.id) };
  };

  it("asks only those who can act, in party order", () => {
    const { s, units, ids } = ready(4);
    units[1].hp = 0;
    applyStatus(units[2], "freeze");
    expect(toPlan(s).map((u) => u.id)).toEqual([ids[0], ids[3]]);
  });

  it("moves on to the next member without a decision, wrapping round", () => {
    const { s, ids } = ready(3);
    expect(nextToPlan(s, {}, ids[0])).toBe(ids[1]);
    expect(nextToPlan(s, { [ids[1]]: { kind: "attack" } }, ids[0])).toBe(ids[2]);
    expect(nextToPlan(s, { [ids[0]]: { kind: "guard" } }, ids[2])).toBe(ids[1]);
    const all = Object.fromEntries(ids.map((id) => [id, { kind: "skip" }]));
    expect(nextToPlan(s, all, ids[0])).toBe(null);
    expect(nextToPlan(s, {}, null)).toBe(ids[0]);
  });

  it("can't plan an item twice when there is only one", () => {
    const { s, ids } = ready(2);
    s.bag.potion = 1;
    const plans = { [ids[0]]: { kind: "item", item: "potion", target: ids[1] } };
    expect(itemsLeft(s, plans, "potion")).toBe(0);
    expect(itemsLeft(s, plans, "potion", ids[0])).toBe(1);
  });

  it("can't plan the same task twice, but a deed can be cast by anyone", () => {
    const { ids } = ready(3);
    const plans = {
      [ids[0]]: { kind: "spell", task: "t1" },
      [ids[1]]: { kind: "spell", task: DEED },
    };
    expect(tasksPlanned(plans)).toEqual(["t1"]);
    expect(tasksPlanned(plans, ids[0])).toEqual([]);
  });
});
