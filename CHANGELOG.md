# Changelog

The Axis Suite as a whole, newest first: each version says which version of every module it is made of. What changed inside a module is in that module's own `CHANGELOG.md`. Each suite version is tagged in git as `axis-suite-v<version>`. How versions are numbered and released is in the [README](README.md#versions-and-changelogs).

## Unreleased

- Development only: a change to one module checks only that module (Heimdall and the shared parts still check everything), and Claude classifies changes to modules at 1.0.0 or later itself. Nothing changes on a server.

## 0.0.292 — 2026-12-05

Valhalla 2 0.0.71: a Haiku chat no longer asks the API for a fallback model, which Haiku doesn't have. Nothing changes in what you get back.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.38  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 4.2.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.71  |

## 0.0.289 — 2026-12-05

Heimdall 0.0.38: tiers of access. Every account is on a tier that decides which modules it may open: Tier 1 has every module but Valhalla 2, Tier 2 has none of its own yet, Tier 3 adds Valhalla 2, and Admin has everything. diro is Admin, everyone else Tier 1. Bifrost shows your tier and grays out the modules outside it, with an **Upgrade** button to a new upgrade page (free during the launch promotion; upgrading from it is coming soon). Valhalla 2 0.0.68: only Tier 3 and Admin accounts can open it; anyone else's data is kept. **By hand:** install Heimdall, then reinstall Valhalla 2; until then Valhalla 2 still lets everyone in.

- Development only: files have LF line endings in every checkout, Windows included, so `pnpm check` passes on Windows too. Nothing changes on a server.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.38  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 4.2.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.68  |

## 0.0.285 — 2026-12-05

Saga 4.2.0: legacies. Starting over with a hero that has beaten the first boss asks whether to keep it in the Hall of Fame as a legacy or let it go; a player keeps one hero in play and as many legacies as they earn. Removing a user from Heimdall no longer deletes their heroes from the Hall of Fame, only their saved game (and a hero in play that hadn't beaten the first boss). The owner's command line is gone. **By hand, optional:** `sudo rm /var/lib/saga/admin.token`.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.35  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 4.2.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.282 — 2026-12-05

Saga 4.1.0: the Account page shows the Heimdall account you play as, and no longer links to Heimdall. **Start over** goes back to the hero screen, and the new hero takes your place in the Hall of Fame. Heroes can't be deleted from Saga any more, by players or with the owner's `remove` command: only removing a user from Heimdall deletes one. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.35  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 4.1.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.279 — 2026-12-05

Saga 4.0.0: Saga signs in through Heimdall like every module, and nothing in it is public any more. Invite codes and Saga's own passwords are gone. Every player starts over: on their first visit they make a hero, whose name (up to 40 letters) is all the Hall of Fame shows, and the Hall of Fame lists every hero. Heimdall 0.0.35: Bifrost lists Habits Saga among the modules. **By hand, optional:** before installing Saga, `sudo node /opt/saga/dist/server/admin.js players` shows who will lose their game.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.35  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 4.0.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.276 — 2026-12-05

Saga 3.0.1: **Sign out** now really ends the session, so reloading the page no longer signs you back in. Saga's code is split into smaller files by topic, with nothing changed in play. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 3.0.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.271 — 2026-12-04

Saga 3.0.0: a turn of battle is planned first, companion by companion with keys (A, S, I, G, Space, P, N, Enter, R), then played out in party order before the foe's turn. Giants, dragons and bosses from tier II on gather their strength every third turn and hit far harder the next. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 3.0.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.268 — 2026-12-04

Saga 2.2.0: a companion can be renamed from its card on the Roster, keeping everything else, and two vices can't share a name. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 2.2.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.262 — 2026-12-04

Saga 2.1.0: spells say what they do, and the battle log shows every change to HP. Choosing Spell explains the companion's school with its numbers, and outlined chips show Ward, Anthem, Guard, Weakened and Charmed. A knockout no longer costs XP; only a fall of the whole party does. Two companions can't share a name. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 2.1.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.256 — 2026-12-04

Saga 2.0.0: new damage numbers and a kinder fall. Companions hit harder and grow faster with level, and foes turn aside part of each blow by their kind. When the party falls, the foe keeps its wounds and the Angel stays. A habit just done can be cast as a spell, Phoenix Feathers cost 72 gold, and the inn has a room and an innkeeper. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 2.0.0   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.254 — 2026-12-04

Yggdrasil 1.3.0: collapse all / expand all. Alt+Shift+↑ / ↓ fold or unfold everything on the page, and the bullet's ⋯ menu has Collapse all and Expand all for that bullet with everything under it. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.3.0   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.251 — 2026-12-01

Fafnir 2.1.0: yearly budgets. A spending category can have a limit for the whole calendar year instead of each month, for spending that comes in lumps; Spending shows the year so far against it. Budgets already set stay monthly. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.1.0   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.249 — 2026-11-28

Valhalla 2 0.0.66: each companion can choose the SDXL checkpoint its CivitAI pictures are made on, by pasting a CivitAI link (looked up for its name, base model and Buzz cost; only SDXL-family checkpoints are taken), and have its prompts written in Danbooru tags or plain sentences, guessed from the base model. The prompt writer is told the checkpoint, so it uses that family's quality tags. Every companion stays on WAI-illustrious until changed. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.66  |

## 0.0.247 — 2026-11-28

Valhalla 2 0.0.64: companions on GPT, OpenAI's models, beside Claude and Grok (GPT-6 Luna first, then Terra, Sol and Astra), with everything a GPT companion asks kept on OpenAI: replies, memory, scenes, tone tags and picture prompts. And OpenAI makes pictures too, beside CivitAI and Grok Imagine, for any companion (gpt-image-2.6-flare, medium quality to start, about 4¢ a picture, its cost shown). By hand: the OpenAI key in /etc/axis-suite/valhalla2-openai.key before installing (an empty file will do; without the file the service won't start).

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.64  |

## 0.0.241 — 2026-11-28

Valhalla 2 0.0.58: Grok Imagine makes pictures too, beside CivitAI, for any companion, on the xAI key the server already has. Each companion chooses under Pictures (Made by); Grok Imagine's prompts are plain sentences in an anime style, from their own Picture instructions, with Quality and Size settings, no seed and no negative prompt, and each picture shows what it cost (about 4¢). Every companion stays on CivitAI until changed. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.58  |

## 0.0.239 — 2026-11-28

Valhalla 2 0.0.56: Grok's voices for reading aloud, beside Azure's, for any companion, on the xAI key the server already has. A Grok voice reads feelings with Grok's own tags (whispered, soft, loud, slower, higher…) and takes only a speed, and the tone model may add a sound before a line (a sigh, a chuckle, a pause), correctable in the tags dialog. Companions on Azure voices read as before. The count under the composer names the engine, and each is counted apart. Nothing by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.56  |

## 0.0.237 — 2026-11-28

Valhalla 2 0.0.54: picture settings for each companion (steps, CFG, sampler, clip skip) and a seed that carries on from picture to picture; the companion page as one page of folding sections with big text boxes; memory can be paused in a chat, and what was written meanwhile kept or left out on resume; pictures keep the character's pose and draw only what shows, from shorter prompts; groundwork for other picture and voice engines. By hand: only if you rewrote a companion's Scene reading instructions or Picture instructions, which keep your words.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.54  |

## 0.0.231 — 2026-11-28

Valhalla 2 0.0.48: reading aloud with feeling and the scene are now separate, each with its own model and effort per companion. The tags a reply is read aloud with get their own window, and work without memory and on Grok; the scene is for pictures only, of the character alone unless you add someone. By hand: only if you rewrote a companion's Scene reading instructions, since the lines' feelings now have their own Tone instructions.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.48  |

## 0.0.229 — 2026-11-27

Valhalla 2 0.0.46: Grok companions can have memory, kept by Grok. A new one can be made with it, and an existing one can have it turned on from its Pins page. Nothing to do by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.46  |

## 0.0.227 — 2026-11-26

Valhalla 2 0.0.44: its Chats page explains what to do when a reply steps out of character and refuses to go on, on Claude and on Grok. Documentation only; nothing to do by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.44  |

## 0.0.225 — 2026-11-26

Valhalla 2 0.0.42: switching a chat from canon to one-shot takes its events back out of the story, a long chat no longer forgets the turns that slide out of it for a while, and how everything works, memory above all, is explained in its new `docs/` folder. Nothing to do by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.42  |

## 0.0.222 — 2026-11-26

Heimdall 0.0.33: Bifrost has a snowy plains look of its own, opens every link in a new tab, and brings you back to it after signing in if you opened it signed out. Nothing to do by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.33  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.39  |

## 0.0.220 — 2026-11-26

Heimdall 0.0.31 adds Bifrost: an **Open Bifrost** button on Heimdall's page leads to a list of every installed module, with its address and what it is for, each user's most-opened modules first, and links to Habits Saga and Roundcube below them. Nothing to do by hand.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.31  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.39  |

## 0.0.217 — 2026-11-26

Every module now runs on Node.js 24 instead of 22; Node.js 24 is supported until April 2028. The installer upgrades Node.js on a server by itself the first time it runs, so there is nothing to do by hand. Heimdall 0.0.28 also lets the development server send you back to Star's after signing in. Nothing else changes for whoever uses the modules.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.28  |
| Loggbok    | 0.0.18  |
| Yggdrasil  | 1.2.1   |
| Janus      | 0.0.9   |
| Papyrus    | 0.0.9   |
| Vinr       | 0.0.8   |
| Chronos    | 0.0.9   |
| Valkyrie   | 0.0.8   |
| Althing    | 0.0.6   |
| Mimir      | 0.0.8   |
| Urd        | 2.1.1   |
| Saga       | 1.1.1   |
| Star       | 0.0.6   |
| Fafnir     | 2.0.1   |
| Tyr        | 0.0.10  |
| Valhalla 2 | 0.0.39  |

## 0.0.214 — 2026-11-26

Yggdrasil 1.2.0: moving bullets is much easier. The sidebar shows the whole outline as a tree you can unfold and fold, and a bullet dragged onto any bullet there moves inside it. Alt+Shift+M, or **Move to…** in a bullet's menu, asks where to move it: type part of a name and press Enter. Ctrl+/, or the small ? at the top, lists the keyboard shortcuts. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.2.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla 2 | 0.0.37  |

## 0.0.211 — 2026-11-26

Valhalla 2 0.0.37: long chats without memory no longer get stuck. A Grok companion, or a Claude one without memory, used to send the whole chat every turn until the model refused it; now its oldest turns stop being sent at about 160K tokens, a line in the chat shows where, and no Grok request reaches the 200K tokens where xAI charges twice the rate. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla 2 | 0.0.37  |

## 0.0.209 — 2026-11-26

Valhalla 2 0.0.35: cheaper by default. A new companion starts on Haiku 5.5 at high effort, about forty times cheaper per token than Opus 5.5; memory and picture prompts stay on Sonnet 5.5, and existing companions keep their settings. Memory updates now read their earlier steps from the cache, so they cost less. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla 2 | 0.0.35  |

## 0.0.207 — 2026-11-26

Valhalla 2 0.0.33: a voice's speed, pitch and speaking style. Each companion keeps, along with its voice, how fast and how high its replies are read and, for voices with styles of their own, a style to speak in; Hear it tries them before saving, and feelings are read on top of them.

- **Valhalla is retired.** The original companions module is removed from the suite, in favour of
  Valhalla 2: its folder, its place in `deploy/modules.conf` and the workspace, and its mentions in
  the README. It was already stopped and removed from the VPS by hand. This and later versions'
  tables no longer list it.

The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla 2 | 0.0.33  |

## 0.0.204 — 2026-11-25

Valhalla 2 0.0.30: Grok companions, and companions without memory. A new companion is now either Claude or Grok (Grok 4.7, through the xAI API, when the server has an xAI key), chosen once when it is created; nothing a Grok companion says ever goes to Claude, or the other way round. A Grok companion has no memory: every chat is sent whole with its pins, pictures are drawn from the chosen message, and replies are read aloud as written. A new Claude companion can be made the same way, without memory, or with memory as before. Grok companions have a temperature setting. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.30  |

## 0.0.201 — 2026-11-25

Valhalla 2 0.0.27: scenes, feeling and quieter memory. Before a picture of a moment, or a reply read aloud, Claude works out the scene from the companion's memory and the chat around it: the place, the weather and what it has done, who is there and in what state, and how each line is said. Pictures are drawn from it, replies are read with each line's feeling, and a clapperboard under any message shows it for correcting. Memory now stays in the background, keeping a scene's gist rather than its every detail, and a new Leave alone list on the Memory page stops a companion bringing up chosen topics. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.27  |

## 0.0.194 — 2026-11-25

Valhalla 2 0.0.20: a voice for each companion. A new Voice section on a companion's page lists every voice Azure offers, finds one by name, language or gender, and reads a line so you can hear it before choosing; a companion that chooses none keeps the server's voice. The boxes under "Valhalla 2's own words" now open holding the default text, ready to edit, and the code behind Valhalla 2 is reorganised into smaller parts with nothing changing in use. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.20  |

## 0.0.186 — 2026-11-17

Valhalla 2 0.0.12: like a reply. A heart under each of the companion's replies likes it and asks, optionally, what made it good. With a comment, the memory model reads it at its next run and keeps what you liked in the companion's feedback memory, so later chats do more of it; without one, the like is just for you. A like never goes into the chat itself, and memory is told when praise it already has is taken back. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.12  |

## 0.0.184 — 2026-11-14

Saga 1.1.0: dated history, vices that cool with time, and victory chests. Each companion and vice card says when its habit or tithe last happened, and a History button lists every day. The Chronicle is dated and can show its last 200 lines. A vice costs more for each tithe in the last 7 days and returns to its first price after a week without one; victories no longer cool it, and its price is set only when it is named. Beaten foes sometimes leave a chest of shop items, and bosses always do. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.1.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.10  |

## 0.0.181 — 2026-11-14

Valhalla 2 0.0.10: copy a message, and pinned moments. A copy button under every message puts its words on the clipboard. A pin button keeps chosen words from a message, with who said them, and sends them word for word in every chat with that companion, after its memory; the memory model never rewrites them. Pins are listed and removed on the companion's Memory page. The other modules are unchanged.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.0.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.10  |

## 0.0.179 — 2026-11-14

Valhalla 2 0.0.8: replies read aloud. A speaker button under every reply reads it with Azure's voice Ava, who also speaks Portuguese, and a switch in the chat's header reads new replies as they arrive. Each reply is read by Azure once and the audio kept beside the pictures, so playing it again costs nothing. The other modules are unchanged.

**By hand:** before installing Valhalla 2, put the Azure Speech key in `/etc/axis-suite/valhalla2-speech.key` (an empty file turns reading aloud off; Valhalla 2 won't start while it is missing). The command is in Valhalla 2's README.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.0.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.8   |

## 0.0.177 — 2026-11-14

Valhalla 2 0.0.6: pictures. Under any message, a picture button has Claude write a prompt for that moment, which you can change before CivitAI makes the picture; it appears under its message. Each companion has a Pictures page with its profile pictures and chat pictures. The picture files live beside Valhalla 2's database and are not in its daily backups. The other modules are unchanged.

**By hand:** before installing Valhalla 2, put the CivitAI API key in `/etc/axis-suite/valhalla2-civitai.key` (an empty file turns pictures off; Valhalla 2 won't start while it is missing). The command is in Valhalla 2's README.

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.0.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.6   |

## 0.0.175 — 2026-11-13

Valhalla 2 0.0.4 joins the suite: a fork of Valhalla that runs beside it, with its own address, service, database and API key file, while the two are compared. Companions are one profile text box; chats open with a greeting and can be swiped, branched, edited and deleted; and each companion keeps a long-term memory, updated from your chats by a second model, with tidy-ups, a rebuild from every chat and daily backups. Valhalla itself is unchanged.

**By hand:** before installing Valhalla 2, add a DNS record for `valhalla2.<domain>` (unless a wildcard covers it) and put the Claude API key in `/etc/axis-suite/valhalla2-anthropic.key` (see Valhalla 2's README).

| Module     | Version |
| ---------- | ------- |
| Heimdall   | 0.0.21  |
| Loggbok    | 0.0.16  |
| Yggdrasil  | 1.1.0   |
| Janus      | 0.0.7   |
| Papyrus    | 0.0.7   |
| Vinr       | 0.0.6   |
| Chronos    | 0.0.7   |
| Valkyrie   | 0.0.6   |
| Althing    | 0.0.4   |
| Mimir      | 0.0.6   |
| Urd        | 2.1.0   |
| Saga       | 1.0.0   |
| Star       | 0.0.4   |
| Fafnir     | 2.0.0   |
| Tyr        | 0.0.8   |
| Valhalla   | 0.0.6   |
| Valhalla 2 | 0.0.4   |

## 0.0.169 — 2026-11-12

Valhalla 0.0.6: a turn the API declines no longer breaks the conversation, the note under a turn another model answered names both models, the cost shown is closer to the bill, and on Haiku the fallback checkbox is greyed out because Haiku has no fallback. The other modules are unchanged.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.1.0   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 2.0.0   |
| Tyr       | 0.0.8   |
| Valhalla  | 0.0.6   |

## 0.0.167 — 2026-11-12

Valhalla 0.0.4 joins the suite: companions you write yourself, in conversations with Claude that stream in as they are written. Everyone signed in to Heimdall has their own, kept as plain files. The other modules are unchanged.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.1.0   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 2.0.0   |
| Tyr       | 0.0.8   |
| Valhalla  | 0.0.4   |

## 0.0.160 — 2026-11-10

Yggdrasil 1.1.0: Alt+M duplicates a bullet with everything under it, and on a phone the ⋯ menu is always shown and has Zoom in. Also one request fewer after some saves. The other modules are unchanged.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.1.0   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 2.0.0   |
| Tyr       | 0.0.8   |

## 0.0.157 — 2026-11-02

Fafnir 2.0.0: what you're worth at each month's end as a chart, where it is now, and monthly budgets per spending category in reais or dollars, with the last 12 months of spending. The other modules are unchanged.

**By hand:** back up `fafnir.db` before installing, since its database layout changes.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 2.0.0   |
| Tyr       | 0.0.8   |

## 0.0.153 — 2026-11-02

Fafnir reaches 1.0.0: crypto (BTC, ICP and USDC, with what each coin cost), loans, and the things you own at a value you type. The other modules are unchanged.

**By hand:** back up `fafnir.db` before installing, since its database layout changes. If the server limits outgoing connections, also allow HTTPS to `api.exchange.coinbase.com` and `api.kraken.com`.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 1.0.0   |
| Tyr       | 0.0.8   |

## 0.0.142 — 2026-10-31

Tyr gains care and trust: Handle with care, word given, concerns with a mandatory review, what was said about you, incidents and a briefing. The other modules are unchanged.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 0.0.4   |
| Tyr       | 0.0.8   |

## 0.0.138 — 2026-10-31

A new module, Tyr (`tyr`): a dossier of people, saying what was said, when and where, and how you came to know it, with its own database and sign-in through Heimdall. The README now says that modules are independent and meant to differ. The other modules are unchanged.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 0.0.4   |
| Tyr       | 0.0.4   |

## 0.0.133 — 2026-10-30

Fafnir can now exchange between reais and dollars, take prices in the other currency, and show why what you're worth changed each month. The other modules are unchanged.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 0.0.4   |

## 0.0.131 — 2026-10-30

A new module, Fafnir Personal Finances (`fafnir`): what you have, what you owe and where your money goes, in US dollars, with its own database and sign-in through Heimdall. The other modules are unchanged.

**By hand:** before the first install, make sure `fafnir.<domain>` points at the server. Fafnir fetches exchange rates from outside, so if the server limits outgoing connections, allow HTTPS to `olinda.bcb.gov.br` and `api.frankfurter.dev`.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |
| Fafnir    | 0.0.2   |

## 0.0.127 — 2026-10-30

A new module, Every Man is a Star (`star`): the people you know and their families, charted as a night sky, with its own database and sign-in through Heimdall. The other modules are unchanged.

**By hand:** before the first install, make sure `star.<domain>` points at the server.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |
| Star      | 0.0.4   |

## 0.0.122 — 2026-10-30

Saga reaches 1.0.0, with the story in its labels, an in-game help and the Angel's place. The other modules are unchanged.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 1.0.0   |

## 0.0.115 — 2026-10-25

Every module has an About box: click its logo or name at the top left to see its version and the Axis Suite version it was built with. All twelve modules get a new version for it, and Urd 2.1.0 also brings dark mode and New task. A module that hasn't been reinstalled for a while shows the suite version it was last installed from.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.21  |
| Loggbok   | 0.0.16  |
| Yggdrasil | 1.0.2   |
| Janus     | 0.0.7   |
| Papyrus   | 0.0.7   |
| Vinr      | 0.0.6   |
| Chronos   | 0.0.7   |
| Valkyrie  | 0.0.6   |
| Althing   | 0.0.4   |
| Mimir     | 0.0.6   |
| Urd       | 2.1.0   |
| Saga      | 0.0.12  |

## 0.0.101 — 2026-10-25

Saga 0.0.10: Habits Saga has sound, with a fanfare for victories, a sad tune for Game Over, coins at the shop, battle sounds, and a volume slider on the Account page.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.17  |
| Loggbok   | 0.0.14  |
| Yggdrasil | 1.0.1   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
| Althing   | 0.0.2   |
| Mimir     | 0.0.4   |
| Urd       | 2.0.0   |
| Saga      | 0.0.10  |

## 0.0.99 — 2026-10-25

Saga 0.0.8: companions and vices can be deleted, logging a vice asks first, and the number next to a companion's attribute reads "+3 CRAFT".

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.17  |
| Loggbok   | 0.0.14  |
| Yggdrasil | 1.0.1   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
| Althing   | 0.0.2   |
| Mimir     | 0.0.4   |
| Urd       | 2.0.0   |
| Saga      | 0.0.8   |

## 0.0.96 — 2026-10-25

Saga 0.0.5: Habits Saga joins the suite at `saga.<domain>`, a habits game with its own players (by invite code), saved games and a public Hall of Fame. It is the one module that doesn't sign in through Heimdall.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.17  |
| Loggbok   | 0.0.14  |
| Yggdrasil | 1.0.1   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
| Althing   | 0.0.2   |
| Mimir     | 0.0.4   |
| Urd       | 2.0.0   |
| Saga      | 0.0.5   |

## 0.0.89 — 2026-10-16

Urd 2.0.0: no session stops by itself any more, time past midnight is split between the days, sessions can have tasks, recent tasks resume in one click with their tags, and the numbers show the longest uninterrupted work.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.17  |
| Loggbok   | 0.0.14  |
| Yggdrasil | 1.0.1   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
| Althing   | 0.0.2   |
| Mimir     | 0.0.4   |
| Urd       | 2.0.0   |

## 0.0.84 — 2026-10-15

Loggbok 0.0.14: a download arrow saves the open note as a text file. Urd, the suite's time tracker, gets its first version, 1.0.0.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.17  |
| Loggbok   | 0.0.14  |
| Yggdrasil | 1.0.1   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
| Althing   | 0.0.2   |
| Mimir     | 0.0.4   |
| Urd       | 1.0.0   |

## 0.0.82 — 2026-10-15

Yggdrasil 1.0.1: letters typed just before a short pause no longer disappear.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.17  |
| Loggbok   | 0.0.12  |
| Yggdrasil | 1.0.1   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
| Althing   | 0.0.2   |
| Mimir     | 0.0.4   |

## 0.0.74 — 2026-10-13

Mimir joins the suite: mind maps that lay themselves out from the centre to both sides, with relationship arrows, OPML in and out, and PNG pictures.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.17  |
| Loggbok   | 0.0.12  |
| Yggdrasil | 1.0.0   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
| Althing   | 0.0.2   |
| Mimir     | 0.0.4   |

## 0.0.68 — 2026-10-13

Althing joins the suite: a real-time chat with a lobby, rooms and direct messages, all kept on record. Heimdall can now tell Althing who is signed in.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.17  |
| Loggbok   | 0.0.12  |
| Yggdrasil | 1.0.0   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
| Althing   | 0.0.2   |

## 0.0.65 — 2026-10-13

The first numbered version: the suite as it runs in production on this date. Its 65 commits so far, this one included, give the number.

| Module    | Version |
| --------- | ------- |
| Heimdall  | 0.0.15  |
| Loggbok   | 0.0.12  |
| Yggdrasil | 1.0.0   |
| Janus     | 0.0.5   |
| Papyrus   | 0.0.5   |
| Vinr      | 0.0.4   |
| Chronos   | 0.0.5   |
| Valkyrie  | 0.0.4   |
