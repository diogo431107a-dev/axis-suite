// What Bifrost says about each module. Which modules it lists, and at what address, comes from the
// RETURN_ORIGIN_<MODULE> variables the installer gives Heimdall, so only installed modules appear.
import type { Tier } from "./tiers.ts";

export interface ModuleInfo {
  /** The name users see. */
  name: string;
  /** What it is, in a few words. */
  what: string;
  /** A brief explanation, shown in the tooltip. */
  about: string;
}

export interface ModuleEntry extends ModuleInfo {
  /** The lowest tier that may open it (see tiers.ts). */
  tier: Tier;
}

export const MODULES: Readonly<Record<string, ModuleEntry>> = {
  loggbok: {
    name: "Loggbok",
    what: "Notes",
    about: "A notes manager. Your notes are yours alone, unless you share one with someone.",
    tier: 1,
  },
  yggdrasil: {
    name: "Yggdrasil",
    what: "Outliner",
    about:
      "One tree of bullets for everything, in the style of Workflowy and Dynalist. Zoom into any bullet to work on just that part.",
    tier: 1,
  },
  janus: {
    name: "Janus",
    what: "Password manager",
    about:
      "A vault of passwords in the style of KeePass: groups, entries with username, password, URL and notes, and two-factor (TOTP) codes.",
    tier: 1,
  },
  papyrus: {
    name: "Papyrus",
    what: "Journal",
    about:
      "One page for every day, in as many journals as you like (a diary, a work log, dreams…), with an optional mood and #tags.",
    tier: 1,
  },
  vinr: {
    name: "Vinr",
    what: "Contacts",
    about:
      "Your contacts: phones, emails, addresses, birthdays and other dates to remember, in groups. Vinr is Old Norse for “friend”.",
    tier: 1,
  },
  chronos: {
    name: "Chronos",
    what: "Calendar",
    about:
      "Any number of calendars, each with a colour, shown or hidden as you like. Events are made here or imported from .ics files.",
    tier: 1,
  },
  valkyrie: {
    name: "Valkyrie",
    what: "Kanban boards",
    about: "Boards with lists side by side, and cards that move along the lists as the work goes.",
    tier: 1,
  },
  althing: {
    name: "Althing",
    what: "Chat",
    about:
      "Real-time chat: a lobby, rooms anyone can open, and direct messages, under a nickname. Everything said there stays on record.",
    tier: 1,
  },
  mimir: {
    name: "Mimir",
    what: "Mind maps",
    about:
      "Maps that start from one idea in the middle and branch out to both sides, laid out by themselves as they grow.",
    tier: 1,
  },
  urd: {
    name: "Urd",
    what: "Time tracker",
    about:
      "One clock and one Play/Stop button, open all day. It tells you how much effective work you did and how often you were interrupted.",
    tier: 1,
  },
  saga: {
    name: "Habits Saga",
    what: "Habit tracker game",
    about:
      "A habit tracker played as a pixel-art fantasy game, where your heroes are ranked in a Hall of Fame under the names you give them.",
    tier: 1,
  },
  star: {
    name: "Every Man is a Star",
    what: "People and their families",
    about:
      "The people you know and their families, charted as a night sky. Each bright star is someone you know, with their family around them.",
    tier: 1,
  },
  fafnir: {
    name: "Fafnir Personal Finances",
    what: "Personal finances",
    about:
      "What you have, what you owe and where your money goes, with crypto, loans and budgets, added up in US dollars.",
    tier: 1,
  },
  tyr: {
    name: "Tyr",
    what: "Dossier of people",
    about:
      "What people said, when and where, and how you came to know it: what matters to them, what they fear, how they treat others.",
    tier: 1,
  },
  valhalla2: {
    name: "Valhalla 2",
    what: "AI companions",
    about:
      "Companions you define, who talk with you through the Claude API and remember, or through Grok without memory.",
    tier: 3,
  },
};

/** The name and description of a module, or a plain one for a module Bifrost doesn't know. */
export function moduleInfo(key: string): ModuleInfo {
  return MODULES[key] ?? { name: key.charAt(0).toUpperCase() + key.slice(1), what: "", about: "" };
}

export interface OutsideLink extends ModuleInfo {
  /** Where it is on the VPS. */
  url: string;
}

/** What else runs on the server without signing in through Heimdall, in the order shown. */
export const OUTSIDE_LINKS: readonly OutsideLink[] = [
  {
    name: "Roundcube",
    what: "Webmail",
    about: "The webmail of the mail server that shares this server. It has its own sign-in.",
    url: "https://roundcube.gansoazul.com.br",
  },
];
