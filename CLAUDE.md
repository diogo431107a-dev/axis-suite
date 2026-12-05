# Working on the Axis Suite

How the suite is built, installed and operated is in [README.md](README.md). This file holds the rules for working on it.

## One module at a time

Work happens on one module at a time, on its own branch (e.g. `odin`), merged into `main` when it is ready.

- Edit only that module's folder. Registering a new module in `deploy/modules.conf` and `pnpm-workspace.yaml` is part of adding it (see "Adding a module" in the README).
- Everything else needs the owner's explicit OK first: other modules (Heimdall, Loggbok, …), `packages/`, `deploy/`, and the shared root config (`package.json`, `tsconfig*.json`, `.oxlintrc.json`, `.prettierrc.json`, `.github/`).
- If a module needs a change to a shared part, stop and propose it. It goes in its own commit and is checked against every module.

## Modules are independent

See "Modules are independent" in the README. When planning or building a module:

- It talks only to Heimdall. Never propose links, shared IDs, imports or reminders between modules, or anything that keeps their data in agreement. Whether two modules' data matches is up to the user.
- Design it for its own purpose, and don't reuse another module's look or way of working. Keep only generic choices that make things easier for the user, such as the version in the About box behind the logo at the top left.

## Environments

| Where                      | What it is                            | Rules                                                                                                                                                                                                      |
| -------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| This checkout (Windows)    | Development: `pnpm dev`               | Free to use.                                                                                                                                                                                               |
| WSL "Debian" distro        | Test install, the step before the VPS | Install, reconfigure and restart freely. Its data is disposable and needs no backup, unless the owner says it holds something worth keeping (e.g. a large database for profiling).                         |
| VPS (`*.gansoazul.com.br`) | Production, shared with a mail server | Never change it without asking first. Prefer step-by-step instructions the owner runs and pastes back, one step at a time, explaining what each does; take over only when asked. Be careful with its data. |

The VPS updates from its own clone in `~/axis-suite`: `git pull`, then `sudo bash deploy/install.sh <module>`.

The editor of choice is `vim`. When a step means editing a file by hand (e.g. `sudo vim /etc/caddy/sites.d/mail.caddy`), use it, not `nano`.

## Git

The owner is new to Git, so Claude runs it: branches, commits, merges, and cleaning up merged branches. Explain the result in plain words. The repository is public: confirm before every push.

Once the owner asks for a change, go straight through without stopping to ask: branch, change, changelog line, checks, commit, merge into `main`, delete the branch, install in WSL. Then report, and ask only before pushing.

## Versions and changelogs

Each module, and the suite as a whole, has its own version and `CHANGELOG.md` (see "Versions and changelogs" in the README).

- Every change adds a line to its module's changelog under **Unreleased** before it is merged into `main`. Write it for the owner, not for a programmer: what they will notice, and **By hand:** before any step they must take besides the installer.
- **Classify it yourself.** For a module at 1.0.0 or later (Yggdrasil, Urd, Saga, Fafnir), choose whether the change is **Major**, **Minor** or a **Fix**, start its changelog line with that word, and say which and why when reporting. The owner may overrule it before the release. A module still at 0.0.N needs no classification.
- A version is made only when the owner deploys, in one release commit:
  - A module at 0.0.N: N = `git rev-list --count --no-merges main -- <module>` plus one (the release commit), counted just before it.
  - A module at 1.0.0 or later: the largest kind in **Unreleased** decides (Major → x+1.0.0, Minor → x.y+1.0, Fix → x.y.z+1). Say which version it will be, and why, before tagging.
  - The suite: 0.0.N, N = `git rev-list --count --no-merges main` plus one. Add its entry to the root `CHANGELOG.md` with every module's version.
  - **Unreleased** becomes `## <version> — <date>`, both `package.json` files match, and the commit is tagged `<module>-v<version>` and `axis-suite-v<version>`, then pushed with `git push origin main --follow-tags`. Name the versions in the VPS steps.
- Only the owner moves a module to 1.0.0 (when its development map is complete) or the suite past 0.0. Never invent a number.
- Never move or delete a tag that has been pushed. A mistake gets a new version.

## Before committing

Check only what the change can affect. Modules are independent, so a change to one doesn't need the others tested.

- **Always**, from the root: `pnpm exec prettier --check .` and `pnpm exec oxlint` (seconds).
- **A change inside one module:** that module only: `pnpm --filter <module> typecheck`, `pnpm --filter <module> test`, `pnpm --filter <module> build`.
- **A change to Heimdall, `packages/`, `deploy/`, the shared root config or `pnpm-lock.yaml`:** everything: `pnpm check` and `pnpm build`. Every module depends on these.
- **A release commit** (only changelogs and version numbers): `pnpm exec prettier --check` on the files it changes.

Every checkout has LF line endings, Windows included (`.gitattributes`), so write files with LF.
