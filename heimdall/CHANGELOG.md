# Changelog

What changed in Heimdall, newest first. Each version is tagged in git as `heimdall-v<version>`. How versions are numbered and released is in the [suite README](../README.md#versions-and-changelogs).

## Unreleased

## 0.0.38 — 2026-12-05

- **Tiers of access.** Every account is on a tier that decides which modules it may open: Tier 1 has every module but Valhalla 2, Tier 2 has none of its own yet, Tier 3 adds Valhalla 2, and Admin has everything. Higher tiers include the lower ones. diro is Admin; prefsbs, odin, freya and john are on Tier 1, so prefsbs can no longer open Valhalla 2 (their data in it is kept). A tier is changed in `server/users.ts`, like a password; it applies right after Heimdall is reinstalled, without signing anyone out.
- Bifrost shows your tier at the top, then the modules you can open, then the ones your tier doesn't include, grayed out, each with an **Upgrade** button.
- A new upgrade page lists the tiers above yours and what they open, free during the launch promotion. Upgrading isn't possible from it yet: it says **Coming soon**.
- Heimdall's page shows your tier, with a link to the upgrade page.
- Opening a module outside your tier, from Bifrost, its address or after signing in, takes you to the upgrade page.
- **By hand:** after installing Heimdall, also reinstall Valhalla 2 (`sudo bash deploy/install.sh valhalla2`). Until then Valhalla 2 still lets everyone in. The other modules need nothing now; they pick the change up on their next install.

## 0.0.35 — 2026-12-05

- Bifrost lists Habits Saga among the modules, now that Saga signs in through Heimdall, and counts it in your order like the others. Only Roundcube stays under "Also on this server".
- Development only: signing in on the development server can send you back to Saga's, at 127.0.0.1:5183.

## 0.0.33 — 2026-11-26

- Bifrost has a look of its own: the rainbow bridge over snowy plains, with snow falling (it stays still if your device is set to reduce motion).
- Every link in Bifrost opens in a new tab, so Bifrost stays open in its own.
- Opening Bifrost while signed out shows the sign-in page, and signing in brings you back to Bifrost instead of Heimdall's page. Useful for a bookmark, or an address that sends people straight to Bifrost.

## 0.0.31 — 2026-11-26

- Heimdall's page has an **Open Bifrost** button. Bifrost lists every installed module with its address and what it is for (hover over a module, or tap its **?**, to read more), and puts the ones you open most often from there first. Each user has their own order. Below them, links to Habits Saga and to Roundcube, the webmail, which have sign-ins of their own.
- Development only: Valhalla 2's development server, at 127.0.0.1:5188, is listed in Bifrost and can receive you after sign-in.

## 0.0.28 — 2026-11-26

- Development only: signing in on the development server (`pnpm dev`) can send you back to Star's, at 127.0.0.1:5184. Nothing changes on a server, so this alone needs no new install.
- Runs on Node.js 24 instead of 22. The installer upgrades Node.js on the server by itself the first time it runs.

## 0.0.21 — 2026-10-25

- Development only: signing in on the development server (`pnpm dev`) can send you back to Mimir's, at 127.0.0.1:5181. Nothing changes on a server, so this alone needs no new install.
- Development only: the same for Urd's, at 127.0.0.1:5182.
- Clicking the logo on the sign-in and account pages opens an About box with Heimdall's version and the Axis Suite version it was built with. Every module of the suite opens its About box the same way.

## 0.0.17 — 2026-10-13

- Althing can ask Heimdall who is signed in anywhere in the suite, for its "online" list. Asking doesn't keep anyone's session open.

## 0.0.15 — 2026-10-13

The first numbered version: Heimdall as it runs in production on this date. Its 15 commits so far, this one included, give the number.

- The suite's sign-in service. Users are listed in the code (`server/users.ts`), with hashed passwords.
- Every other module asks Heimdall who is signed in, so none of them has a login of its own. The session cookie covers every module's subdomain.
- Three wrong attempts lock that client out for 5 minutes.
- The installer hands Heimdall's usernames to every module, and a user's data is deleted from every module once they are removed.
