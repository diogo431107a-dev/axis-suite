# Saga

**Habits Saga**: a habit tracker played as a pixel-art fantasy game. Your habits become companions, your one-off tasks become spells, and every real repetition is a blow against the Dragon's brood. Heroes are ranked in a Hall of Fame.

Players sign in through Heimdall, like every module. On their first visit they make a hero, with a name of their choosing, and that name is all the Hall of Fame shows of them.

The thinking behind the game is in `docs/`: the [philosophy](docs/philosophy.md), the [player's manual](docs/manual.md), the [lore](docs/lore.md), the [in-game help text](docs/help.md), the [roadmap](docs/roadmap.md) and the [credits](docs/credits.md).

| Layer    | Technology                                                                |
| -------- | ------------------------------------------------------------------------- |
| Frontend | Plain JavaScript and a canvas, bundled by Vite 8; pixel fonts bundled too |
| Backend  | Express 5, SQLite through Node's built-in `node:sqlite`                   |
| Database | `/var/lib/saga/saga.db` on a server, `data/saga.db` in development        |
| Sign-in  | Heimdall, through `@axis-suite/heimdall-client`                           |

```
server/
  index.ts           routes, /healthz, the owner's /admin routes
  db.ts              SQLite schema and migrations (PRAGMA user_version)
  heroes.ts          each player's hero: its name and look
  saves.ts           each player's saved game, and the ranking
  admin.ts           the owner's command line
web/
  data.js            every balance number (TUNE), attributes, classes, foes, items, statuses
  grids.js           the pixel art: sprite grids, props, battle backgrounds
  rules/             the game itself: plain functions over the state object, no DOM
    core.js            a companion's numbers, lookups, the log, dated history, the hero's sheet
    fight.js           a battle: damage, falls, the Angel, the foe's turn, actions, victory, fleeing
    spells.js          what each school does, casting, the Spellbook's tasks
    camp.js            the shop's items, the inn, travel
    roster.js          companions and the party
    vices.js           vices and their tithes
    progress.js        fame, titles, the ranking's numbers, the battle report
    save.js            a new game, GAME_VERSION and the migrations of older saves
  rules.js           every file in rules/ in one import, for tools/balance.js
  state.js           the game in play: the one state object the page works on
  views.js           draws the page: the top bar and whichever screen is open
  views/             each screen as HTML strings (camp, roster, spellbook, shop, bestiary,
                     rewards, account and hero creation, fame), the picker dialog, and the
                     parts they share
  battle.js          the battle screen: the command list, the turn's plan and its choreography
  scene.js           the battle's canvas: the loop, sprites in place, damage numbers
  inn.js             the inn's scene
  sprites.js         grids into pixels, the battle backgrounds
  sound.js           the sound effects, as note lists the browser plays, and the volume
  input.js           clicks, keys and forms
  net.js             the hero, loading and saving the game, the ranking, the trip to Heimdall
  main.js            start-up
public/
  angels/            the paintings of Lunaria and Alecta (see docs/credits.md)
deploy/
  saga.service       systemd unit (sandboxed)
  saga.caddy         Caddy site: /api to the service, everything else from dist/web
```

## How it works

**The game runs in the browser.** All of a player's game is one object (`state`). The rules in `web/rules/` change it, and the screens are drawn from it. The server never plays the game. It keeps it: about a second after anything changes, the page sends the whole game to `PUT /api/save` (and again as the tab closes), so a reload or another device carries on exactly where you were, in the middle of a battle included.

**Sound** is made in code too: each effect is a short list of notes in `web/sound.js`, played by the browser's Web Audio, so there are no sound files. It is always on. The volume slider on the Account page is kept in that browser only, not in the saved game.

**Trust.** An attack means "I just did this habit", so the game is played on trust anyway. The server checks only the shape and size of a save, not whether the moves in it were fair.

**Two tabs or devices.** Each save names the revision it was built on. If another tab or device saved in between, the server refuses it and the page reloads with the newer game and a notice, so nothing is overwritten by an older copy.

**New players** start with an empty roster, some gold and a starter bag. The camp asks for their first habit before they can fight.

**The Hall of Fame** lists every hero, the top 100 by fame (ties by level) or by level (ties by fame), and a player also sees their own row below. Like everything in Saga, only signed-in users can see it. It shows heroes, never whose they are: a Heimdall username is half of someone's sign-in, so the only username Saga ever sends to a page is the player's own, for their Account page. With every save the page also sends the numbers the ranking sorts by (level, fame, furthest foe, dragons). The server keeps them in columns next to the game, so ranking never needs to read the saved games.

**Players and heroes.** Who is signed in comes from Heimdall, on every request; Saga has no accounts, passwords or sessions of its own. A player's first visit asks for their hero: a name of up to 40 letters, unique in any case (_Prefsbs, Destroyer of Delayed Tasks_), and a look. The Account page shows which Heimdall account the hero belongs to; signing in and out happens in Heimdall. **Start over** goes back to the hero screen: a new hero, with a new name and look, takes the player's one row in the Hall of Fame, and the old game goes, with the old name free for anyone. Nothing in Saga deletes a hero: once a player has a name, they stay in the Hall of Fame. Only removing a user from Heimdall deletes their hero and game, the next time Saga starts, as in every module.

## The owner's commands

On the server, as root:

```bash
sudo node /opt/saga/dist/server/admin.js players              # every player with a hero: their Heimdall username, hero, level, fame
sudo node /opt/saga/dist/server/admin.js rename-hero ana Ana the Bold   # e.g. a name that shouldn't be in the Hall of Fame
```

The commands ask the running service, which is the only thing that writes the database. On every start, the service writes a fresh token to `/var/lib/saga/admin.token`, and only root can read that file. The commands send that token to `http://127.0.0.1:3011/admin/…`. Caddy forwards only `/api`, so these routes can't be reached from outside.

Players are named by their Heimdall username. In development: `pnpm --filter saga admin players`.

## Development

```bash
pnpm dev                   # every module; Saga at http://127.0.0.1:5183, the API on 127.0.0.1:3011
```

Saga needs Heimdall running to sign in, so start it with the rest of the suite. Sign in as one of Heimdall's demo users (`odin`, `freya`, `john`). Data goes in `data/saga.db`, and `dev.env` lists the users whose heroes are kept. In development, a strip of tools under each page adds gold, defeats the current foe and so on. Those tools change the saved game. They are left out of the production build, because the Hall of Fame is shared by every player.

**Changing the game.** The balance numbers are all in `TUNE` in `web/data.js`. If a change reshapes the state object (a new field that old saves won't have, a renamed one), raise `GAME_VERSION` in `web/rules/save.js` and add a step to `MIGRATIONS` beside it that upgrades an older save. Saves are upgraded when they are loaded.

## Installing and data

```bash
sudo bash deploy/install.sh saga
```

With a real domain, `saga.<domain>` needs a DNS record first, unless there is a wildcard. Every hero and saved game is in `/var/lib/saga/saga.db`. Back it up with the service stopped, as for every module (see the [suite README](../README.md#operating-it)).
