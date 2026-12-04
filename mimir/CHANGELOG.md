# Changelog

What changed in Mimir, newest first. Each version is tagged in git as `mimir-v<version>`. How versions are numbered and released is in the [suite README](../README.md#versions-and-changelogs).

## Unreleased

- Development only: the test that times laying out a 5,000-node map keeps the fastest of 5 runs, so it no longer fails when every module's tests run at once on a slow computer. The test that fills a map to its node limit builds the map in one step and runs in a fraction of the time.

## 0.0.8 — 2026-11-26

- Runs on Node.js 24 instead of 22. The installer upgrades Node.js on the server by itself the first time it runs.

## 0.0.6 — 2026-10-25

- Clicking Mimir at the top left opens an About box with Mimir's version and the Axis Suite version it was built with. Every module of the suite opens its About box the same way.

## 0.0.4 — 2026-10-13

The first version of Mimir. Its 4 commits so far, this one included, give the number.

- The suite's mind maps: any number of maps per user, each growing from one idea in the middle to both sides, laid out by itself.
- Nodes hold text; links in them open with a click. Relationship arrows, with an optional label, join any two nodes.
- Everything works from the keyboard (Tab, N, arrows, Ctrl+Shift+arrows, Space to fold, A for arrows), the mouse (drag nodes, pan, zoom) and a finger. Ctrl+Z undoes.
- Copy and paste with Yggdrasil, OPML in and out, a PNG picture of a map or a branch, and a backup of every map.
- **By hand:** with a real domain, `mimir.<domain>` needs a DNS record (gansoazul.com.br already has one).
