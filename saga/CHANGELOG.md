# Changelog

What changed in Saga, newest first. Each version is tagged in git as `saga-v<version>`. How versions are numbered and released is in the [suite README](../README.md#versions-and-changelogs).

## Unreleased

## 4.2.0 — 2026-12-05

- **Minor:** Legacies: when you **Start over** with a hero that has beaten the first boss (the Cellar Meadows' sixth foe), you choose to keep it in the Hall of Fame as a legacy, frozen as it is, or to let it go. A kept hero stays beside your new one, and you can keep as many as you earn, one hero in play at a time. A hero that hasn't beaten the first boss leaves no legacy. The Hall of Fame marks your legacies _(your legacy)_, for you only.
- **Minor:** The start-over screen asks for the new hero's name with an empty field, and asks what becomes of the old hero before **Begin**.
- **Minor:** Removing a user from Heimdall no longer deletes their heroes: their legacies stay in the Hall of Fame with no owner, and so does their hero in play if it has beaten the first boss. Their saved game is deleted, and so is a hero in play that hasn't beaten it.
- **Minor:** The owner's command line (`players`, `rename-hero`) is gone: Heimdall manages users, and a player who dislikes their hero's name starts over. **By hand, optional:** `sudo rm /var/lib/saga/admin.token`, a file older versions left behind.

## 4.1.0 — 2026-12-05

- **Minor:** The Account page shows the Heimdall account you play as (only you see it), and no longer has a button to Heimdall: signing in and out is Heimdall's.
- **Minor:** **Start over** takes you back to the hero screen to choose a new name and look, then the opening story and the Angel. Your new hero takes your place in the Hall of Fame, under the new name, and your old name is free for others. Until you press **Begin**, **Keep my game** leaves everything as it was.
- **Minor:** There is no deleting your hero any more: once you have a name, you stay in the Hall of Fame. Only removing a user from Heimdall deletes their hero.
- **Minor:** The owner's `remove` command is gone, for the same reason. `players` and `rename-hero` stay.

## 4.0.0 — 2026-12-05

- **Major:** Saga signs in through Heimdall, like the other modules. Opening Saga without a Heimdall session sends you to Heimdall's sign-in, and back. Saga's own usernames, passwords and invite codes are gone, and nothing in Saga is public any more: the Hall of Fame too needs you to be signed in.
- **Major:** Every player starts over. The first start of this version deletes every player, hero and saved game, with the invite codes. On your first visit you make a new hero: a name of your choosing, now up to 40 letters (_Prefsbs, Destroyer of Delayed Tasks_), and a look.
- **Minor:** The Hall of Fame lists every hero, with or without habits, and shows only the hero's name, never who plays it. Removing a user from Heimdall deletes their hero and game the next time Saga starts, as in every module.
- **Minor:** The Account page links to Heimdall to sign in and out, and **Delete my hero** asks you to type the hero's name instead of a password. Your Heimdall account stays, and you can make a new hero.
- **Minor:** The owner's commands are `players`, `rename-hero` and `remove`, each taking the player's Heimdall username. `invite`, `invites` and `reset-password` are gone.
- **By hand, optional:** before installing, `sudo node /opt/saga/dist/server/admin.js players` shows who will lose their game, if you want to tell them. Anyone who should keep playing needs a Heimdall user.

## 3.0.1 — 2026-12-05

- **Fix:** Development only: Saga's code is split into smaller files by topic: the rules in `web/rules/`, each screen in `web/views/`, and the battle's canvas in `web/scene.js`. Nothing changes in play.
- **Fix:** **Sign out** now really signs you out. Before, the server never ended the session, so reloading the page signed you straight back in.

## 3.0.0 — 2026-12-04

- **Major:** A turn of battle is planned first, then played out. The game asks each companion in turn what it will do, with a box in its colour around the one being asked: **A** Attack, **S** Spell, **I** Item, **G** Guard, **Space** Skip, **P** and **N** to go back and forth and change a decision, **1–5** to jump to a companion, **Enter** to end the turn, **R** to run. In the Spell and Item lists, the arrow keys move and Enter picks. Nothing happens while you plan. When everyone has a decision (or on Enter) the decisions play out in party order, then the foe takes its turn, and the battle log updates once. Keys 1 to 5 no longer attack at once.
- **Minor:** Giants, dragons and every boss from tier II on now gather their strength every third turn instead of attacking, and their next attack lands 2.5 times as hard. A red CHARGING chip on the foe shows it is coming. Guard, Ward and Insight still soften the blow, and a Charm that lands takes the turn and the strength with it.

- **Fix:** When a list opens (spells, items, travel), its first choice is ready for Enter. Before, Enter closed the list.

## 2.2.0 — 2026-12-04

- **Minor:** A companion can be renamed: **Rename** on its card on the Roster. It keeps its levels, skills, XP and place in the party, and the new name follows the same rules as a new companion's. The Chronicle notes the change, and its older lines keep the old name.

- **Fix:** A new vice can't take a name another vice already has (capitals don't matter), so the log can always tell their tithes apart. Vices that already share a name keep it.
- **Fix:** Development only: Saga's account tests use a quick stand-in for password hashing, and the real hashing is checked once in its own test, so they run several times faster.

## 2.1.0 — 2026-12-04

- **Minor:** Spells say what they do. Choosing **Spell** shows what the companion's school does, whether it acts at once or lasts, and its effect at its level and the next (damage, percentages). The Spellbook says what each school does. In battle, outlined chips show what's up: WARD, ANTHEM and GUARD under the party's MP, WEAKENED and CHARMED under the foe's HP.
- **Minor:** A knocked-out companion no longer loses XP on the spot. XP is lost only when the whole party falls, by every companion in it, so a win or a successful escape costs none. The battle report shows what the fall cost.

- **Fix:** A new companion can't take a name another companion already has (capitals don't matter), so the battle log can always tell them apart. Companions that already share a name keep it.
- **Fix:** The battle log shows every change to HP in a turn: the damage a Force or Finish spell deals, who took how much from the foe's attack, poison at the end of the turn, what Mend, Purge and Lunaria heal, and the full HP of a companion who reaches a new level. Hits are listed before the counters and knockouts they cause.

## 2.0.0 — 2026-12-04

- **Minor:** When the whole party falls, the foe keeps its wounds and the Angel stays with the turns she has left. Each knockout still costs its XP, and no gold is lost.
- **Fix:** When the last companion fell, the party could be seen standing again before "The party falls" appeared. It now stays down until then.
- **Minor:** Phoenix Feathers cost 72 gold instead of 90.
- **Minor:** A habit you've just done can be cast as its companion's spell instead of an attack: choose **Spell**, then the habit at the top of the list. It costs MP and counts the habit. The Spell button works even with no task of that school.
- **Major:** New damage numbers. Companions hit harder and gain more HP the higher their level, foes turn aside a share of each blow by their kind (never more than 40%), and later foes have more HP and pay more XP. The first regions feel about the same, the middle ones are the hardest, and a party kept long enough grows past the dragons. The foe you're facing keeps the HP it has; the new numbers start with the next one.
- **Minor:** The inn has a room and an innkeeper. **Inn** at camp opens it: the innkeeper names the night's price for the region, and the party rests or leaves. It takes the place of the inn's panel on the camp page.
- **Minor:** A new page, [Counting a deed](docs/honor.md), with advice on deciding what one blow is for each habit. The help links to it.

## 1.1.1 — 2026-11-26

- **Fix:** Runs on Node.js 24 instead of 22. The installer upgrades Node.js on the server by itself the first time it runs.

## 1.1.0 — 2026-11-14

- **Minor:** Dates. Each companion's card says when you last did its habit ("Last done yesterday · 13 Nov"), and each vice's card says when you last paid it. A new **History** button on both shows the last 7 days, the last 30 days and all time, then every day it happened. Dates are kept from this version on, so older check-ins and tithes have none.
- **Minor:** The Chronicle shows the date of each line, and **Show all** opens up to its last 200 lines.
- **Minor:** A vice now costs more the more often you pay it: each tithe in the last 7 days raises the next one. After 7 days without one it is back to its first price. Victories no longer cool vices, so any extra cost your vices carry now goes away.
- **Minor:** A vice's price is chosen only when you name it. The sliders have left its card.
- **Minor:** Beaten foes sometimes leave a chest of shop items, a few of each, and a boss always does. The battle report lists what was inside.
- **Minor:** The attribute list no longer shows what vices have taken in purple. The numbers already count it.

## 1.0.0 — 2026-10-30

Saga's development map is complete: the first version numbered as finished. From here on, each change is classified as Major, Minor or Fix.

- **The Angel's place.** Every hero chooses, once and for their whole road, who stands there: Lunaria by right, or Alecta usurping her. New heroes choose after the story, and existing heroes on their next visit. A gold bar fills slowly on turns when you do a deed. When it is full she arrives, with her painting, and stays 6 turns. Beside Lunaria each companion strikes again after acting, takes less damage and recovers each turn. Beside Alecta the foe takes more and deals less, and critical hits come far more often. The extra attack is only damage: it records nothing and raises no mastery. Neither Angel strikes a blow.
- The game now tells a story. A new hero sees its opening once, and existing heroes see it once on their next visit. Regions, foes, titles and buttons speak in its voice: "Pay the tithe" replaces "Log a vice", "Run" replaces "Flee", and the party falls and wakes at camp instead of "Game Over".
- Screens are much emptier. Most explanations left the game for the manual, including what spells do and how foes attack. Damage, HP, MP, gold and levels stay, and so do the warnings before anything irreversible.
- A **?** at the top of every screen, battle included, opens a short help with a link to the manual.
- Each companion's card has a **Note** for your own words on the habit, and its mastery, spell and flee levels are now behind a **Skills** button.
- Creating a habit with a full party no longer asks who steps out: the new companion waits on the bench.
- New companions and vices start on the attribute you are viewing, not always Body, and the Roster stays on that attribute afterwards.
- The Spellbook stays on the school you picked after you add a task, so you can write several in a row. It starts on the attribute the Roster is showing.
- Resolve now means exceptional work and extra effort, not only finished projects.
- New documents in `saga/docs`, for you to review: the philosophy behind the game and its attributes, a player's manual, a draft of the lore, the text for an in-game help, and a roadmap of what changes next. A credits file names the Civitai users the art of Lunaria and Alecta came from.

## 0.0.12 — 2026-10-25

- Clicking HABITS SAGA at the top left opens an About box with Saga's version and the Axis Suite version it was built with. Every module of the suite opens its About box the same way.

## 0.0.10 — 2026-10-25

- Habits Saga has sound: a fanfare for victories, a sad tune for Game Over, coins at the shop and the inn, and sounds for hits, misses, spells, items, guarding, fleeing, vices and level-ups. The volume is a slider at the top of the Account page, remembered on each device (0 is silent).

## 0.0.8 — 2026-10-25

- Companions can be deleted, from a Delete button on their card in the Roster. It asks first, and says what goes: the companion's level, skills and XP, and the attribute points it gave the hero, so the hero's level (and place in the Hall of Fame by level) can drop. Fame stays.
- Vices can be deleted the same way. The points they already took stay taken.
- Logging a vice asks first, on the Roster and in the Log a vice window, saying what it will take right now: the points, the gold, or an ailment when the purse can't pay.
- The number next to a companion's attribute now reads "+3 CRAFT": what the companion adds to the hero's sheet, 3 for each of its levels. Hovering over it says so.
- `admin.js invites` no longer lists a code as unused after the player who used it was removed (it couldn't be used again anyway), and says when a code has expired.

## 0.0.5 — 2026-10-25

The first numbered version: Saga as it is first installed on the server. Its 5 commits, this one included, give the number.

- Habits Saga, the habits game from the "Habits Fantasy" demo, at `saga.<domain>`. It has its own players, not Heimdall's: people join with an invite code you make on the server, and you reset forgotten passwords there too (see "The owner's commands" in its README).
- Each player's game is saved on the server as they play, so it carries on from any device, even mid-battle. Two tabs never overwrite each other: the older one reloads with the newer game.
- New players start with an empty roster instead of the demo's sample habits, vices and tasks.
- The Hall of Fame lists the real players, by fame or by level, and anyone can see it without signing in.
- The demo's prototype tools (+100 gold, defeat the foe…) are only there in development.
- **By hand:** before the first install, a DNS record for `saga.gansoazul.com.br` (unless there is a wildcard). After it, make your own invite with `sudo node /opt/saga/dist/server/admin.js invite "me"` and join.
