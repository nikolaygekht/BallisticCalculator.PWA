# Project state

**Updated:** 2026-12-27 · **Step `001-skeleton`, the product discussion (D-018–D-028), the error
messages (`PRODUCT.md` §5) and the interface sketches v1 (D-029, `claude/UI.md`) are committed,
not pushed; the tree is clean. No step is active.**

## 1. What is ready

- **The process** — [`claude/DEV_APPROACH.md`](claude/DEV_APPROACH.md) and
  [`claude/dev/`](claude/dev/) with the step template, adopted from the Yacht Dice Game (D-001).
- **Step `001-skeleton`** ([summary](claude/dev/001-skeleton/SUMMARY.md)) — workspaces `app` and
  `e2e`; the library 0.1.1 from its `.tgz`, reached only through the calculator port; Vitest
  `unit` / `integration` / `integration-node`, Playwright in Chromium and WebKit at both sizes from
  `/bc/`; the gate `npm run verify`. The page shows the app's name and, as scaffolding, the
  library's reference drop computed in the browser. No PWA yet.
- **Decisions D-001 to D-029** — [`claude/DECISIONS.md`](claude/DECISIONS.md):
  - the process; documentation in English; the calculations from the released wasm package
    `@nikolaygekht/ballistic-calculator` 0.1.1, never rebuilt here (D-001–D-003);
  - the first version: the trajectory (table, chart) and the sight picture (BDC marks; the target
    dropped for now by D-028), no moving-target lead (D-004, D-008); phone and full-screen layouts (D-005); English UI from a
    string table (D-006); the Yacht Dice Game's stack (D-007);
  - inputs kept on the device, results always recalculated (D-009);
  - published at https://levsha-workshop.com/bc/ — HTTPS checked (D-010); GPL-3.0-or-later,
    `LICENSE` (D-011);
  - the app as five commands in order: ammunition (by hand or `.ammo`; `GC` via `.drg`), reticle
    (upload only), position (by hand or Geolocation), weather (Open-Meteo), shot (by hand or Ballistic
    Calculator 2's `.trajectory`) (D-012, its order and first two commands replaced by D-016);
  - lists on the device: ammunition (with its `.drg`), reticles, positions; no export; ammunition
    and positions editable, reticles only uploaded or deleted; a position may carry the direction of
    fire; one current shot (D-013–D-015);
  - the main screen is four commands — **Data** (the three lists: ammunition by hand or `.ammo` /
    `.ammox`, with its `.drg` in the ammunition's form; reticles uploaded or deleted; positions),
    **Position** (choose one, optional), **Weather** (Open-Meteo with a position, else by hand),
    **Shot**, where the ammunition and the reticle are chosen — replacing D-012's five-command
    order (D-016);
  - the workspace layout and the three Vitest projects (D-017);
  - a position: coordinates required, altitude and direction of fire optional, taken from the
    phone (Geolocation, Open-Meteo's elevation, the compass) on a button press; the shot has its
    own azimuth, filled from the position (D-018, D-025); the declination computed from the
    coordinates or typed in the position, a magnetic azimuth with a warning without them
    (D-026); Coriolis on by itself with a position and an azimuth (D-024);
  - Open-Meteo's wind only a hint; no weather offline; the weather, fetched or entered, kept 12
    hours (D-019, D-023);
  - the lists: every field edited; an uploaded ammunition of an existing name kept beside it, a
    reticle asks replace or cancel; an entry the shot uses, or the chosen position, cannot be
    deleted — Clear in Shot frees them (D-020);
  - Settings with the default system and angular units, a unit switch on every field (D-021);
  - `.trajectory` read in the app: the shot's setup, its ammunition replacing the list's of the
    same name, the reticle only from the list, not the weather or the wind; after the simple shot
    (D-022);
  - the shot's inputs split into basic and advanced, advanced values not at default always shown;
    the wind in the shot; a chosen reticle overwrites the fields it knows and says so; BDC from a
    fine trajectory (D-027); the sight picture: the far BDC only, from 100 yd (100 m) on, no
    target for now (D-028);
  - the result first, one view at a time (phone: Table, Reticle; full screen: Table, Trajectory,
    Reticle); the table fits the width, adjustments angular, a header tap to linear (D-029).
- **`claude/UI.md`** — sketches v1: the phone's result, setup and shot, the full screen; the
  visual language; the canvas link, sources in `claude/sketches/`.
- **`claude/PRODUCT.md`** — a draft: the app's name, the main screen, Data's lists, what is kept,
  the open questions.
- **`CLAUDE.md`** — the standing rules, the stack with its installed versions and the commands;
  references by repository, their local checkouts in the git-ignored `.localpath`. `.gitignore`, `LICENSE`.

## 2. Last session

- 2026-12-27: the open questions of `PRODUCT.md` §3 discussed with the user — positions, the
  weather, the azimuth and the compass, the lists, units, `.trajectory`, the shot's basic and
  advanced inputs. Recorded as D-018–D-028; `PRODUCT.md` §1–§4 updated, §5 the messages for the
  library's error codes. Then the interface: D-029, sketches v1 on a canvas, `claude/UI.md`.
  Documents only.
- 2026-12-22, later: step `001-skeleton` designed, planned and executed — see its `SUMMARY.md`.
  Found on the way: npm 12 needs `allow-remote=root` for the `.tgz` URL; the e2e server must be
  given `/bc/` itself or a wrong build base passes unnoticed.
- 2026-12-22: the user set out the main screen — Data with the three lists, then Position
  (optional), Weather, Shot. Recorded as D-016 (D-012 and D-013 marked partly replaced);
  `PRODUCT.md` §1 rewritten, §2 "Data — the lists" added, the open questions moved to §3, the
  inputs to §4. Documents only, by the user's choice.
- 2026-12-19 (the first): oriented on the Yacht Dice Game's method, the wasm package's API and
  Ballistic Calculator 2's features; wrote the process documents, D-001–D-015, the draft
  `PRODUCT.md`. Direction only, by the user's wish — the aim was to get the project moving.

## 3. Next

1. **The interface, the rest** (`UI.md` §4): Position, Weather, Data, Settings, the messages, the
   full screen's editors — sketched on the same canvas. The library's error messages (§5) grow
   as cases are found.
2. `PRODUCT.md` §4 — the inputs, outputs and units of every command and of the results; read
   Ballistic Calculator 2's `docs/*-tab.md`, `reading-the-table.md`, `chart-view.md`,
   `reticle-view.md` first. Then `BUILD-PLAN.md` (a capability per command of D-016).
3. The **PWA step** — manifest, service worker with the `.wasm` precached, offline, deployment
   to levsha-workshop.com/bc/ (D-003, D-010).
4. Then a step for **Data** (the lists on IndexedDB, uploads through the library's readers) — its
   `DESIGN.md` and `PLAN.md` before any code.
