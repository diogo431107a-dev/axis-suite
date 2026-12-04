# Changelog

What changed in Yggdrasil, newest first. Each version is tagged in git as `yggdrasil-v<version>`. How versions are numbered and released is in the [suite README](../README.md#versions-and-changelogs).

## Unreleased

## 1.3.0 — 2026-12-04

- **Minor:** Alt+Shift+↑ collapses every bullet on the page you are looking at (Home, or the bullet you zoomed into), so only the top level shows; Alt+Shift+↓ expands them all again. Handy after importing a long outline. If you were typing in a bullet that gets folded away, the caret moves to the top-level bullet it is in. Ctrl+Z undoes it, and it is in the Ctrl+/ list. The bullet's ⋯ menu (or right-click on its dot) also has **Collapse all** and **Expand all**, for that bullet and everything under it — on a phone too.

## 1.2.1 — 2026-11-26

- **Fix:** Runs on Node.js 24 instead of 22. The installer upgrades Node.js on the server by itself the first time it runs.

## 1.2.0 — 2026-11-26

- **Minor:** The sidebar shows your whole outline, not only the top level: click the arrow beside a bullet to unfold or fold it there. This doesn't collapse or expand anything in the outline itself. The sidebar remembers what you unfolded in this browser, and opens the way to the bullet you are zoomed into.
- **Minor:** Drag a bullet by its dot onto any bullet in the sidebar, or onto Home, to move it there, with everything under it. It goes first inside that bullet. Hold it over a folded bullet for a moment to unfold it and go deeper.
- **Minor:** Alt+Shift+M, or **Move to…** in the bullet's ⋯ menu, asks where to move the bullet: type part of a bullet's name, choose with ↑ ↓ and press Enter. The bullet goes first inside the one you chose, with everything under it. It also works on bullets selected with Esc, and Ctrl+Z puts them back.
- **Minor:** Ctrl+/, or the small ? at the top right, shows the keyboard shortcuts and what the mouse does on a bullet's dot. Esc or a click outside closes it, and you are back where you were typing.

## 1.1.0 — 2026-11-10

- **Minor:** Alt+M duplicates a bullet, with its note and everything under it: the copy appears right below and the caret moves into it. It also works on bullets selected with Esc, and is in the bullet's ⋯ menu as **Duplicate**. The copy has no star and is not shared.
- **Minor:** On a phone, the ⋯ menu at the right of every bullet is always shown, and its new first item, **Zoom in**, opens the bullet. Tapping the dot also opens it more reliably: a slightly shaky tap no longer counts as dragging the bullet.

- **Fix:** After some saves, the page asked the server for the bullet it had just saved, which it already had. It no longer does. Nothing you will notice: just one request fewer.

## 1.0.2 — 2026-10-25

- **Fix:** Clicking Yggdrasil at the top left opens an About box with Yggdrasil's version and the Axis Suite version it was built with. Every module of the suite opens its About box the same way. The name no longer takes you Home: the house at the start of the breadcrumbs does. On a phone, the tree logo is shown where the name has no room.

## 1.0.1 — 2026-10-15

- **Fix:** Letters typed just before a short pause could disappear a moment later, and the next key you pressed saved the bullet without them. It happened when an older copy of the bullet came back from the server after the newer text was already saved. The older copy no longer replaces it.
- **Fix:** In development (`pnpm dev`), the page no longer runs a second, hidden copy of its saving and syncing next to the real one, so the server's log shows only the requests the page really makes. Nothing changes in production, which never ran the second copy.

## 1.0.0 — 2026-10-13

The first numbered version: Yggdrasil as it runs in production on this date. Its development map is complete, so it starts at 1.0.0 rather than at its commit count, which would have made it 0.0.16. From here, every change is classified as major, minor or a fix.

- An outliner in the style of Workflowy and Dynalist: one tree of bullets per user, any bullet can be zoomed into, and the keyboard does nearly everything (keys in the README).
- Dynalist's inline markup: bold, italic, strike, code, links, `#tags`, `@mentions` and date chips. Search with words, phrases, tags and operators such as `has:date` or `date:overdue`.
- Changes are saved in the background and kept in the browser while offline. Other tabs and devices update live.
- Sharing a bullet, with everything under it, with other users to read or edit.
- Images and files in a bullet's text, up to 200 MB each, kept in `/var/lib/yggdrasil/files/` next to `tree.db`. Backups must cover that whole folder.
- Alt+S to star. OPML import; export as OPML, plain text or Markdown.
