# Design Decisions

**Why** things are the way they are: decisions about the product, the interface and the
architecture, and the alternatives rejected. What the app does is `PRODUCT.md`; what we build and
the architecture as it stands is `BUILD-PLAN.md`.

**Conventions.** Newest last, never renumbered. A new decision gets the next number; a superseded
one is not deleted or rewritten but marked "replaced by D-xxx". An entry states its context, the
decision, what was rejected and why, and the consequence — the part that is expensive to
reconstruct and easy to relitigate. Do not relitigate an adopted entry without new information.

---

## Adopted

### D-001 · The working process is taken from the Yacht Dice Game
*2026-12-19*

**Context.** A new project. The Yacht Dice Game (`nikolaygekht/yacht5dice`) — also an installable,
offline PWA — already runs a process that works: small steps, each designed and
planned in writing before code, with a record that outlives the chat.

**Decision.** Adopt it. Every step has a goal, a design, a plan, a live execution state and a
closing summary, in `claude/dev/NNN-step-name/` (`DEV_APPROACH.md`). Where the game had
`GAME-DESIGN.md`, this app has `PRODUCT.md`; the build plan with its capability inventory
(`BUILD-PLAN.md`), the interface (`UI.md` and `sketches/`) and this file keep their roles.
`CLAUDE.md` holds the standing rules and `STATE.md` says where the project is.

**Adapted, not copied.** The game's pure `engine/` was ours to write and prove; here the ballistics
are a library that is already proven against real-world reference tables (D-003). So the library
is a **boundary** reached through one narrow port, the app's own entities are the translation
between the user's input and the library's, and tests prove that translation and the flow — never
the ballistics again. The game's bots, simulator, calibration and determinism rules have no
counterpart.

**Rejected — a lighter process** (a task list and commits). What goes wrong in a calculator app is
quiet: a unit lost between a field and the library, a zero computed with the wrong load. Those are
cheap to design out and expensive to find in a number that merely looks plausible.

**Consequence.** No source file is opened for a step before its `DESIGN.md` and `PLAN.md` exist.

### D-002 · Project documentation is in English
*2026-12-19*

**Context.** The game, the desktop calculator (Ballistic Calculator 2) and the library's repositories
all keep their documentation in English.

**Decision.** `CLAUDE.md`, everything under `claude/`, code and comments are in English. Working
conversation stays in Russian.

**Rejected — Russian documents.** They would be the only ones in the family, and the library's
documentation, error texts and API names the app quotes are English.

**Consequence.** The interface language is a separate question (`PRODUCT.md`), not decided here.

### D-003 · The calculations come from the released wasm package, not rebuilt here
*2026-12-19*

**Context.** The ballistics are the Rust port of BallisticCalculator, compiled to WebAssembly and
published as the npm package `@nikolaygekht/ballistic-calculator` (repository
`nikolaygekht/BallisticCalculator.Rust`, public). It is not on npmjs.com; each release attaches a
`.tgz` to its GitHub Release. Building it needs Rust and wasm-pack, which the app's machines need
not have.

**Decision.** The app depends on a **released** version of the package, installed from its GitHub
Release `.tgz` and pinned to that version (0.1.1 at the start). The app imports the package's
default (`esm`) entry, which Vite bundles with no plugin: it loads the `.wasm` through
`new URL(…, import.meta.url)` with a top-level `await`. The app never builds Rust and never copies
the library's sources.

**Rejected —**
- **a path dependency on the local checkout**: the app would build against whatever is in the
  working tree, and a clean clone of the app could not build at all;
- **the CDN build on GitHub Pages** (`…/web/<version>/`): a network dependency at run time, and the
  service worker would have to cache a third-party origin;
- **re-implementing anything the library lacks** in TypeScript: two ballistic engines that disagree
  are worse than one feature missing.

**Consequence.** A fix or a missing function in the calculations is made in the library's
repository and reaches the app through a new release and a version bump here. The service worker's
precache must include the `.wasm` file — checked when the PWA step lands.

### D-004 · The first version: the trajectory and the sight picture
*2026-12-19*

*Narrowed by D-008 (no lead), D-012 (the user's uploaded reticles), D-028 (no target for now).*

**Context.** Ballistic Calculator 2 (the Avalonia desktop app,
`nikolaygekht/ballistic.calculator.app.avalonia`) is the reference for what the calculator does. Its own guide describes a mobile version as a separate,
simpler, touch-first interface built on the shared logic, not the desktop panels adapted. The PWA
"partly corresponds" to it.

**Decision.** The first version has two of Ballistic Calculator 2's capabilities:
- **the trajectory** — the shot's inputs (ammunition, weather, wind including zones along the path,
  rifle, zero — with its own ammunition, atmosphere and wind if they differ — and the shot's
  parameters) and the results as a table and a chart;
- **the sight picture** — the trajectory through a reticle (the built-in reticles of
  Ballistic Calculator 2 and the Mil-Dot), with the BDC marks, the target, and the moving target's
  lead (how the lead is drawn is open: the library computes it, `movingTargetLead`, but its
  `drawReticleSvg` draws no lead box).

What each contains in detail is `PRODUCT.md`.

**Not now.** Chosen by the user (2026-12-19): the tools (BC conversion, hit probability,
point-blank range, twist) and the libraries and files (the built-in ammunition and drag tables,
opening and saving `.ammo` / `.drg`, profiles of one's own). Inferred from that choice, not asked:
the drag table editors, comparing loads on one chart, the reticle editor. Each can come later as
its own capability. The library has the calculations for all of them but two: the drag table from
a multi-BC curve, and drawing the lead on a reticle.

**Consequence.** The interface is designed for these two; the rest is not stubbed in the menus.

### D-005 · Two layouts: phone and full screen
*2026-12-19*

As in the Yacht Dice Game: one app with an adaptive layout, not two interfaces — **phone**, portrait
(reference 390×844), and **full screen**, a tablet in landscape and a PC (reference 1440×900).
Screens, states and text are shared; only the arrangement changes. The desktop app's dense panels
are not the model for either (D-004).

### D-006 · The interface is in English, its strings in a table
*2026-12-19*

The interface is written in English first. Its strings are not hard-coded: from the first screen
they live in a string table, so a translation needs no change to the logic. No other language in
the first version.

### D-007 · The stack is the Yacht Dice Game's
*2026-12-19*

**Decision.** TypeScript (`strict`), Vite, Svelte 5 (plain Svelte, no SvelteKit), vite-plugin-pwa,
Vitest and Playwright with Chromium and WebKit — the canonical list is `CLAUDE.md`.

**Rejected — another framework.** Nothing in this app asks for one, and the game's set-up, checks
and deployment are known to work.

**Consequence.** WebKit is tested from the first step: the wasm must load in Safari, and iPhone is a
target.

### D-008 · No moving-target lead in the first version
*2026-12-19*

*Narrowed by D-028: the sight picture shows the BDC marks only, no target, for now.*

**Context.** D-004 put the moving target's lead into the sight picture. The library computes the
lead (`movingTargetLead`) but its `drawReticleSvg` draws no lead box, so showing it would need the
app to draw over the reticle, or a new release of the library.

**Decision.** The user (2026-12-19): the lead is not in the first version. The sight picture is the
reticle with the BDC marks and the target. This narrows D-004; the rest of it stands.

**Consequence.** When the lead comes back, how it is drawn is decided then.

### D-009 · The shot's inputs are kept on the device; results are recalculated
*2026-12-19*

**Decision.** The user (2026-12-19): the app keeps the **inputs** of the current shot on the device,
so it opens with the shot as it was left. The results — the zero, the trajectory, the sight picture
— are **never stored**: they are calculated again from the inputs on every start.

**Rejected — storing the results too.** A stored trajectory can disagree with its inputs (a new
library version, a half-written save); recalculating is cheap and is always right.

**Consequence.** The saved inputs are outside data: decoded and checked where they enter, an old or
damaged record is dropped rather than half-used (`DEV_APPROACH.md` §3.4). Storage is a boundary with
a fake for the tests.

### D-010 · The app is published at https://levsha-workshop.com/bc/
*2026-12-19*

**Decision.** The user (2026-12-19): the app lives at `levsha-workshop.com/bc`. The site serves
HTTPS (checked 2026-12-19: nginx; plain http answers with a 301), which a service worker and
installing require.

**Consequence.** The app is built for the sub-path `/bc/`: the build's `base`, the manifest's
`start_url` and `scope`, and the service worker all sit under it, and the end-to-end tests run the
built app from that sub-path. The site must serve `sw.js` and the manifest with `no-cache`, the
manifest as `application/manifest+json` and `.wasm` as `application/wasm` (needed for streaming
compilation). How a build reaches the site is decided with the PWA step.

### D-011 · The app is licensed GPL-3.0-or-later
*2026-12-19*

**Decision.** The user (2026-12-19): GPL 3.0 — `GPL-3.0-or-later`, as the Yacht Dice Game; the
full text is `LICENSE`. The library it links (`@nikolaygekht/ballistic-calculator`,
LGPL-2.1-or-later) is compatible with it.

**Consequence.** `package.json` says `"license": "GPL-3.0-or-later"`.

### D-012 · The app is a sequence of five commands; files come in
*2026-12-19*

*Partly replaced by D-016: the main screen is Data, Position, Weather, Shot; adding
ammunition and reticles moved from commands 1–2 to Data.*

**Context.** New information from the user (2026-12-19) on how the app is used in the field. It
narrows the first version's flow and brings in files that D-004 left out, and changes what D-009
keeps on the device.

**Decision.** The user works through five commands, in this order:

1. **Define the ammunition** — entered by hand, or **uploaded as a file** (`.ammo`, the ammunition
   file of Ballistic Calculator 2; the library reads it with `readAmmunition`). A **custom drag table
   (`GC`) is in the first version**: its `.drg` file is uploaded too (`readDrg`).
2. **Define the reticle** — **upload only** (a `.reticle` file, `readReticle`). This replaces
   D-004's built-in reticles: the app ships none and has no reticle editor.
3. **Define our position** — entered by hand, or taken from the browser's Geolocation API.
4. **Get the weather** — once a position is known, from the open weather service
   [Open-Meteo](https://open-meteo.com/); otherwise the weather is entered by hand.
5. **Define the shot** — entered by hand, or **read from a file as Ballistic Calculator 2 saves it**
   (its `.trajectory` file). The shot's inputs are split into **basic** — enough to set up a simple
   shot quickly — and **advanced**; which input goes where is still to be agreed with the user
   (`PRODUCT.md`).

The results (the trajectory as a table and a chart, the sight picture) follow from these, as in
D-004 and D-008.

**Replaces** in D-004: "the built-in reticles of Ballistic Calculator 2 and the Mil-Dot" (now: the
user's own uploaded reticle) and, from the "not now" list, opening `.ammo` / `.drg` files (now in).
The tools, the drag table editors, comparing loads and the reticle editor stay out.

**Consequence.**
- What D-009 keeps on the device grows from the shot's inputs to the results of every command —
  the ammunition (with its drag table), the reticle, the position, the weather and the shot — so the
  app opens where it was left; results are still recalculated, never stored.
- Uploaded files are outside data: each is read by the library's reader where it enters, and a file
  the library refuses is reported, not half-used.
- **The library does not read `.trajectory`**: it is Ballistic Calculator 2's own format
  (`TrajectoryFormState`, BXml), not the library's. Reading it in the app — or adding a reader to the
  library and releasing it (D-003) — is an open question for `PRODUCT.md` / the step that does it.
- **Open-Meteo is a network service**: the weather command needs a connection, and the user's
  position is sent to it. Offline, or without a position, the weather is entered by hand. Which of
  its values map to the library's atmosphere (temperature, pressure — station or sea level —,
  humidity, and possibly wind) is `PRODUCT.md`'s.
- The position also gives the latitude (Coriolis) and possibly the altitude; whether and how they
  are used is `PRODUCT.md`'s.

### D-013 · Ammunition and reticles are kept as lists to choose from
*2026-12-19*

*Partly replaced by D-016: the lists are managed in Data, not in the ammunition and reticle
commands.*

**Context.** D-012 keeps the result of each command on the device — one ammunition, one reticle.
The user (2026-12-19): a shooter has several loads and several scopes, and should not upload the
same file again to switch between them.

**Decision.** The app keeps **lists** on the device: every **ammunition** entered by hand or
uploaded, and every **reticle** uploaded. The ammunition and reticle commands offer **choosing one
from the list** as well as adding a new one. A custom drag table (`.drg`) is kept with the
ammunition that uses it.

**Consequence.** The lists are the app's own data: they need to be named, shown, and their entries
removed; what else is done with them (renaming, editing an entry, exporting) is `PRODUCT.md`'s. The
current shot refers to the chosen ammunition and reticle. Whether the position and the shot are
lists too is not decided — for now they are one each (D-012).

### D-014 · List entries are edited, not exported; positions are a list and carry the shot's direction
*2026-12-19*

**Context.** D-013 left open what is done with a list entry, and whether positions and shots are
lists too.

**Decision.** The user (2026-12-19):
- **An entry of a list can be edited** (as well as chosen, added and removed). **No export** — too
  much for this app.
- **Shots are not a list**: there is one current shot.
- **Positions are a list**: people shoot at the same places again and again. A position may also
  carry the **direction of fire** — on a range it is usually fixed — so choosing the position sets
  the shot's direction too.

~~**Inferred, to confirm in `PRODUCT.md`:** editing a reticle means its name (and other descriptive
data), not its drawing — the reticle editor stays out (D-012).~~ Replaced by D-015.

**Consequence.** Three lists on the device: ammunition (with its `.drg`), reticles, positions. The
direction of fire is the shot's azimuth — what the library needs for Coriolis (`barrelAzimuth`, with
the latitude), and what turns a compass wind from the weather into a wind relative to the shot; how
the app uses it is `PRODUCT.md`'s.

### D-015 · A reticle is only uploaded or deleted
*2026-12-19*

**Decision.** The user (2026-12-19): a reticle in the list is **chosen, uploaded or deleted** —
nothing else; it is **not edited**, not even renamed. Replaces D-014's inferred note. Editing an
entry (D-014) applies to the ammunition and the positions.

**Consequence.** A reticle is kept as the library read it from its file; its name is the file's.

### D-016 · The main screen: Data, Position, Weather, Shot
*2026-12-22*

**Context.** D-012 made the app five commands in order, the first two adding an ammunition and a
reticle as well as choosing one (D-013). D-014 added positions as a third list. The user
(2026-12-22) set out the main screen.

**Decision.** The main screen has four commands:

1. **Data** — manages the lists kept on the device (D-013, D-014), each holding many entries:
   - **Ammunition** — added by hand or by uploading a file (`.ammo` or `.ammox`; the library's
     `readAmmunition` reads both), then edited or deleted. A custom drag table (`GC`) is added in
     the ammunition's own form by uploading its `.drg` (`readDrg`), as Ballistic Calculator 2 does.
     An uploaded ammunition file that names a `.drg` not yet uploaded is kept, marked incomplete
     until its `.drg` is uploaded.
   - **Reticles** — uploaded (`.reticle`, `readReticle`) or deleted, nothing else (D-015).
   - **Positions** — added, edited, deleted (by hand or from the browser's Geolocation API, D-012).
2. **Position** — chooses one position from the list. **Optional**: a shot can be set up without
   one.
3. **Weather** — sets the current weather. With a position chosen, the app tries to fetch it from
   Open-Meteo (D-012); without one, or when the fetch fails, it is entered by hand.
4. **Shot** — sets up the shot; the shot's **ammunition and reticle are chosen here** from Data's
   lists, since they no longer have commands of their own (confirmed by the user, 2026-12-22).

**Rejected.** Adding and editing list entries inside the commands that use them (D-012's
ammunition and reticle commands, D-013): the user puts managing every list in one place, Data, and
leaves the other commands to choose and set.

**Consequence.**
- The ammunition and reticle commands of D-012 are gone (choosing moved into Shot); D-012's five-command order is replaced by
  this screen. The results (the table, the chart, the sight picture) are unchanged (D-004, D-008).
- Without a chosen position there is no latitude (Coriolis) and no automatic weather; what the shot
  does then is `PRODUCT.md`'s.
- Kept on the device (D-009): the three lists, the chosen position, the current weather and the
  current shot. Results are recalculated, never stored.

### D-017 · The workspace: `app` and `e2e`, tests beside the sources, three Vitest projects
*2026-12-22*

**Context.** Step `001-skeleton` fixes the layout (`CLAUDE.md` §Technology stack). The Yacht Dice
Game's layout has an `engine` workspace for its pure game logic.

**Decision.** npm workspaces **`app`** (`@bc/app`: Vite, Svelte, the library) and **`e2e`**
(`@bc/e2e`: Playwright, imports nothing from `app`). `app/src/` holds only what ships; tests are in
`app/test/unit/` and `app/test/integration/`, mirroring `src/`. Three Vitest projects: **`unit`**
(Node, no DOM), **`integration`** (jsdom, components) and **`integration-node`** (Node, files named
`*.node.test.ts` — the calculator port against the real package, which Node loads as its
`dist/node` build). The library is reached only through the calculator port
(`app/src/calculator/`), enforced by ESLint.

**Rejected — an `engine` workspace.** The ballistics are the library's (D-003); the app's own
entities are small mapping rules that live beside the controllers using them
(`DEV_APPROACH.md` §3.1).

**Consequence.** The port's contract test runs the package's Node build while the app ships its
web build; the end-to-end tests close that gap by asserting a library-computed number in each
browser engine.

### D-018 · A position: coordinates required, altitude and direction optional, filled on request
*2026-12-27*

**Context.** `PRODUCT.md` §3 left open what a position holds and what it feeds; D-014 let a position
carry the direction of fire.

**Decision.** The user (2026-12-27):
- A position holds a **name**, its **coordinates** (latitude, longitude) — **required** — and,
  optionally, its **altitude** and the **direction of fire** (the barrel's azimuth): a position is
  usually shot in the same direction, and it is known.
- Whatever can be taken from the phone is taken from it — the coordinates and the altitude from
  the Geolocation API; when the phone gives no altitude, it is taken from Open-Meteo (the
  elevation it returns for the coordinates). **Only on a button press**, never by itself.
- **The shot has its own azimuth**: choosing a position fills it from the position's direction of
  fire, and the user may change it (a range may have more than one direction).

**Rejected.** The azimuth kept only in the position: a shot in another direction from the same
place would need another position.

**Consequence.** A chosen position gives the latitude for Coriolis and the coordinates for the
weather; its altitude feeds the atmosphere. Coriolis is switched on by D-024; the azimuth from the
phone's compass is D-025, D-026.

### D-019 · Open-Meteo's wind is a hint; no weather offline
*2026-12-27*

*Partly replaced by D-023: the current weather is kept for 12 hours after it was fetched.*

**Context.** D-012 left open which Open-Meteo values the app takes, and what happens offline.

**Decision.** The user (2026-12-27):
- The wind from Open-Meteo is shown **as a hint**, not put into the shot: a model's 10 m wind,
  averaged over its grid, is not the wind at the target.
- **Offline the weather is not fetched**, and no earlier fetch is offered in its place — old
  weather is useless. The weather is then entered by hand.

**Rejected.** Keeping the last fetched weather as an offline fallback (stale data looks plausible —
"a wrong number is worse than no number").

**Consequence.** The atmosphere's values (temperature, humidity, pressure with its altitude) are
`PRODUCT.md`'s; the hint's compass wind is turned into a wind relative to the shot through the
shot's azimuth (D-018).

### D-020 · The lists: every field edited; duplicates; an entry in use is not deleted
*2026-12-27*

**Context.** `PRODUCT.md` §3 left open what editing covers, what an upload with a name already in
the list does, and deleting an entry the current shot uses.

**Decision.** The user (2026-12-27):
- **Editing** an ammunition or a position covers **every field** (an ammunition's `.drg` included).
- **An uploaded ammunition whose name is already in the list** is kept beside it — both stay; it
  can be renamed.
- **An uploaded reticle whose name is already in the list**: the user is asked — replace the old
  one, or cancel. A reticle cannot be renamed (D-015), so two of one name could not be told apart.
- **An entry the current shot uses cannot be deleted** — nor the chosen position.
- So the shot has a **Clear** operation: it resets the current shot — the ammunition and the
  reticle no longer chosen, the other inputs back to their defaults — which frees its entries.
  The position is let go in Position (choosing none; it is optional, D-016).

**Rejected.** Deleting an entry in use with a confirmation, leaving the shot without it.

**Consequence.** The shot refers to its entries; an edit to an entry it uses changes the shot's
results at the next calculation.

### D-021 · Settings with default units; a unit switch on each field
*2026-12-27*

**Context.** `PRODUCT.md` §3 left open the units offered and where they are picked.

**Decision.** The user (2026-12-27):
- **Settings** hold the **default measurement system** (Imperial / Metric) and the **default
  angular units**.
- **Each measurement field has its own unit switch**: one ammunition's weight is in grams
  (European), another's in grains (American); a single system cannot serve both.

**Rejected.** One global system with no per-field switch (recommended first, for the phone's
narrow screen): it cannot hold data that comes in mixed units.

**Consequence.** Every value is kept with the unit it was entered in (the library's measurement
strings), and the defaults only pick a new field's unit and the results' units. Where Settings sit
on the main screen is `UI.md`'s.

### D-022 · `.trajectory` is read in the app: its shot's setup, not the weather
*2026-12-27*

**Context.** D-012 left open whether Ballistic Calculator 2's `.trajectory` (`TrajectoryFormState`,
BXml) is read in the app or by a reader added to the library. The file carries the whole shot: the
ammunition entry, the sight, the rifling, the zeroing (possibly with another ammunition, its own
atmosphere and wind), the atmosphere, the winds, the shot's parameters, and the whole reticle.

**Decision.** The user (2026-12-27):
- The app reads the **shot's setup**: the ammunition, the sight, the rifling, the zeroing and the
  shot's parameters. Not the results.
- **The file's atmosphere and winds are not taken** — the weather and the wind are the ones set in
  the calculator; nor its Coriolis latitude and azimuth — they come from the position and the shot
  (D-018).
- **The file's ammunition wins**: an ammunition of the same name in the list is replaced by the
  file's; otherwise the file's is added. (Uploading an `.ammo` / `.ammox` still keeps both, D-020.)
- **The reticle is taken only if it is already in the list** (uploaded earlier); the drawing in the
  file is not read. A reticle not in the list gives a **warning**: the user chooses or uploads one.
- **A zero in other conditions** (another ammunition, atmosphere, wind at zero, an impact offset)
  waits, as the import does, until the simple shot works.
- **Read in the app**, as a local reader beside the library — parsing a file is not ballistics.
- Not before the shot works by hand.

**Rejected.** A reader added to the library and released: proposed to avoid parsing the
ammunition and the reticle twice; with the reticle not read and the measurements passed on as the
library's strings, there is nothing to duplicate.

**Consequence.** Every value read is a measurement string checked against the library's units; an
unreadable one refuses the file, never half-imports it. The file's `zero-drop-adjustment` is not
used — the zero is always recalculated. An imported `GC` ammunition whose `.drg` is not in its
entry is incomplete, as an upload is (D-016).

### D-023 · The weather is kept for 12 hours
*2026-12-27*

**Context.** D-016 keeps the current weather on the device; D-019 calls old weather useless and
offers no earlier fetch offline. Which one holds when the app is opened again?

**Decision.** The user (2026-12-27): the current weather — **fetched or entered by hand** — stays
until **12 hours after it was set**; older, it is **cleared** when the app opens, and must be
fetched again or entered again.

**Consequence.** The weather is kept with the time it was set. Replaces D-019's "no earlier fetch
is offered" within those 12 hours.

### D-024 · Coriolis is on by itself when a position is chosen and the shot has an azimuth
*2026-12-27*

**Decision.** The user (2026-12-27): with a position chosen (it always has the latitude, D-018) and
an azimuth set in the shot, Coriolis is calculated — no switch of its own. Without either, it is
not.

**Consequence.** The library is given `latitude` and `barrelAzimuth` only then. Whether the zero's
calculation gets them too (it was made elsewhere, in other conditions) is `PRODUCT.md` §4.

### D-025 · The azimuth can be taken from the phone's compass
*2026-12-27*

*Extended by D-026: the declination is also computed from the coordinates; a typed one stays and
wins.*

**Decision.** The user (2026-12-27): a **compass button** fills the azimuth from the phone's
compass — the position's direction of fire and the shot's azimuth (D-018), on a press, as the
other values taken from the phone.

**Consequence.** The browser's compass reads magnetic north (iOS `webkitCompassHeading`, Android's
absolute device orientation, after a permission on iOS) and is a few degrees accurate; Coriolis
and turning a compass wind into a relative one want true north. So **a position may carry the
magnetic declination** (optional; it is printed on every map), entered by the user, and the
compass's reading is corrected by it (the user, 2026-12-27, "at worst"). D-026 adds the computed
declination; the typed one stays and is used when given.

### D-026 · The magnetic declination is computed from the coordinates
*2026-12-27*

**Context.** D-025: the compass reads magnetic north; a declination entered per position was the
fallback.

**Decision.** The user (2026-12-27): the declination is **computed from the coordinates** with a
geomagnetic model, offline, in the app. **While no declination is known** (no coordinates), the
compass's **magnetic azimuth is taken, with a warning**. A position **may still carry a
declination typed by the user** (optional, "just in case"); when it does, it is used instead of
the computed one.

**Rejected.** Typing the declination from a map as the only way (D-025's fallback): the model
gives it from the coordinates every position already has.

**Consequence.** A geomagnetic model (the World Magnetic Model; WMM2025 is valid to 2030, then its
coefficients are replaced) ships in the app — not ballistics, so not the library's. Which package
or code is the design of the step that brings the compass.

### D-027 · The shot's inputs: basic and advanced
*2026-12-27*

**Context.** D-012 split the shot's inputs into basic — enough for a simple shot set up quickly —
and advanced, leaving which is which to the user.

**Decision.** The user (2026-12-27), on Claude's proposal:
- **Basic**: the ammunition and the reticle (from Data's lists; the reticle optional — without it,
  only the table and the chart); the sight height; the zero distance; the maximum distance and the
  table's step; the shot angle; the azimuth (filled from the position, D-018); one wind — velocity
  and direction, with Open-Meteo's hint beside it (D-019).
- **Advanced**: the vertical and horizontal click; the rifling (step and direction, for spin
  drift); the angle at zeroing; the impact offset at zero (vertical, horizontal); the clicks
  already on the turrets (or the reticle's turret mark); the cant; wind zones (a wind from a
  distance on).
- **Advanced values that are not at their default are always shown in one line**, even with the
  advanced part closed — a cant or a click left from last time silently moves the answer.
- **The wind lives in the shot**, not in the weather.
- **Choosing a reticle fills the fields it knows** — the sight height, the clicks, the zero
  distance, the rifling — **overwriting** them, and tells the user which fields changed.
- **The BDC marks are computed from a fine trajectory of their own** (as Ballistic Calculator 2:
  2.5 m steps, out to at least 3000 m or the maximum distance), whatever the table's step — the
  library itself asks for a step of 25 yd or less. Still the library's calculation, called twice.

**Rejected.** Filling only the empty fields from the reticle: a field kept from another scope is a
wrong number that looks right.

**Consequence.** A zero in other conditions (another ammunition, atmosphere, wind at zero) is not
among them and waits with the `.trajectory` import (D-022). The fields, units and defaults are
`PRODUCT.md` §4.

### D-028 · The sight picture shows the BDC marks only, for now
*2026-12-27*

**Decision.** The user (2026-12-27): the sight picture is the reticle with the **BDC marks**; the
**target is not drawn** for now. Narrows D-004 and D-008 (the target). **Only the far BDC**, labelled
**from 100 yd on (100 m in the metric system — the default system of Settings, D-021), whatever
the zero distance** — 100 yd or 100 m is usually a range's first line. How the library is
asked for it is the step's design: its `BdcOverlay.zero` is documented as the sight's zero
distance, so passing 100 yd there must first be checked to start the labels there and change
nothing else.

**Consequence.** The shot has no target inputs (distance, size, offset); when the target comes
back, they are added then.

### D-029 · The result first, one view at a time; the table fits the width; no chart on the phone
*2026-12-27*

**Context.** The main screen (D-016) has four commands, but the app's value is the result. How the
phone shows the inputs and the results was open (D-005).

**Decision.** The user (2026-12-27):
- **The phone opens on the result**, filling the screen. The cards of the current state
  (Position, Weather, Shot) are a screen of their own, reached by a **button**; there is no
  pull-down to them — the vertical scroll on the result belongs to the table.
- **The phone's result has two views — Table and Reticle** — switched by a horizontal swipe and
  by ◀ ▶ arrows too. **No chart on the phone**: at that size it is too small to be of use.
- **The full screen shows one result at a time** too — Table, Trajectory (the chart), Reticle —
  switched by tabs and arrows, the cards beside it; not all three side by side, which is cramped.
  **The chart chooses what it plots**: drop, windage, velocity, Mach, energy (as Ballistic
  Calculator 2), the drop and the windage in angular or linear units, the linear drop over the
  line of sight or over the muzzle level with the line of sight drawn.
- **The table always fits the width** — no horizontal scroll, which would fight the swipe. On the
  phone it has three columns: the distance, the drop, the windage; wider screens add columns.
- **The drop and the windage are shown as adjustments in the angular units of Settings** (D-021);
  **a tap on the column's header switches it** to the linear drop or windage (cm, in).
- **No quick fields** (wind, shot angle) on the result screen for now: the user shoots from a
  bench, not in the field, and leaves it open until someone who does can say.

**Rejected.** The cards above the result, pulled down to (Claude's first proposal): it fights the
table's own scroll. Sets of table columns switched by a button: on the phone the three columns are
enough. The full screen's table, chart and reticle side by side (the first sketch): cramped.

**Consequence.** `UI.md` and the sketches (`claude/sketches/`) show both layouts.
