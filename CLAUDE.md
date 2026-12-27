# Working in this repository

## Purpose

**Ballistic Calculator PWA** — an exterior-ballistics calculator for the phone and the browser,
shipped as an installable, offline PWA at <https://levsha-workshop.com/bc/> (D-010). It is the
touch-first companion of the desktop **Ballistic Calculator 2** (Avalonia) and covers part of it:
the trajectory and the sight picture (D-004).

The calculations are not ours: they come from the WebAssembly build of the BallisticCalculator
library, the npm package `@nikolaygekht/ballistic-calculator` (D-003). **The app's value is getting
the shooter's inputs into the library correctly and the answer out readably** — on a phone, offline,
in the field.

## Where things live

Each document owns its subject; the others link rather than restate it. Put a fact in one place.

| Document | Owns | Does not own |
|---|---|---|
| `CLAUDE.md` (this) | Rules to follow without being asked: the ground rules, the gotcha list, the technology stack, where things live, housekeeping | What the app does, priorities, rationale |
| `claude/PRODUCT.md` | **What the app is**: its capabilities, the inputs and their units, the outputs, what is kept on the device (D-009, D-012), the messages for the library's errors. Authoritative | Build order, process, interface, the ballistics themselves |
| `claude/UI.md`, `claude/sketches/` | **What the interface is**: screens, both layouts, visual language; the sketch sources | What the app does, decisions' rationale |
| `claude/BUILD-PLAN.md` | **What** we build and **at what priority**: platform, architecture, the capability inventory with status, hosting, risks | Per-step process |
| `claude/DECISIONS.md` | **Why** — product, interface and architecture decisions, alternatives rejected, as numbered D-entries | The architecture as it stands (that is the build plan) |
| `claude/DEV_APPROACH.md` | **How a step is run**: design (ECB + SOLID), test pyramid, seams, ordered sub-steps, execution | Scope, priorities |
| `claude/dev/NNN-step-name/` | The per-step record: `DESIGN.md`, `PLAN.md`, `STATE.md`, `SUMMARY.md` | Anything durable — that gets promoted |
| `STATE.md` | **Where we are**: what is ready, what changed last session, what is next. Nothing else | Decisions, rules, scope |

`PRODUCT.md` is a draft; `UI.md` is sketches v1; `BUILD-PLAN.md` is still to be written (see `STATE.md`).

## References (read-only from here)

Named by repository. **Where each is checked out on this machine is in `.localpath`** at the
repository root — machine-specific, git-ignored, never committed. Read it before opening a
reference; do not write local paths into committed files.

- **The library** — [`nikolaygekht/BallisticCalculator.Rust`](https://github.com/nikolaygekht/BallisticCalculator.Rust),
  folder `BallisticCalculator/` of the local checkout. Its API for JavaScript is `js/README.md`
  (every function, the input shapes, measurement strings like `"100yd"`, the error codes); the
  browser sample is `examples/js/browser/`; documentation at
  <https://nikolaygekht.github.io/BallisticCalculator.Rust/>. The `.tgz` of each version is attached
  to its GitHub Release. **Never edit it from here**: a change to the calculations is made in that
  repository and released (D-003).
- **The desktop app** — [`nikolaygekht/ballistic.calculator.app.avalonia`](https://github.com/nikolaygekht/ballistic.calculator.app.avalonia)
  (Ballistic Calculator 2): what the calculator does and how the user thinks about it — `README.md`,
  `docs/*.md` (the user guide, online at
  <https://nikolaygekht.github.io/ballistic.calculator.app.avalonia/>: one page per input tab, the
  table, the chart, the reticle view), `docs/screenshots/`, `STATUS.md`. Its built-in data is in
  `data/` (`reticle/`, `ammo/`, `drg/`). Its code is C#/Avalonia and is **not** a model for this
  app's code.
- **The method** — [`nikolaygekht/yacht5dice`](https://github.com/nikolaygekht/yacht5dice) (the Yacht
  Dice Game): the process this project adopted (D-001) and a working PWA on the same stack — its
  `app/` set-up, `vite-plugin-pwa` configuration and Playwright projects are the first place to look
  for how a mechanical thing was already done.

## Ground rules

**`PRODUCT.md` is the source of truth for what the app does.** If code and the document disagree,
the document wins — or the document has a bug worth fixing, not working around silently. A
behaviour the document does not state is a gap to fill there, not a judgement call to make in code.

**Design and plan before code.** Follow `claude/DEV_APPROACH.md`: small verifiable steps, each
designed (modules and responsibilities, ECB + SOLID), then its test pyramid and seams planned, then
broken into ordered sub-steps, and only then executed. **Do not open a source file for a new step
before its `DESIGN.md` and `PLAN.md` exist.**

**The ballistics are the library's.** The app never computes a trajectory, a zero, an atmosphere or
a unit conversion of its own; it calls the library. The library is reached through one narrow port
of ours (a boundary), so the app's logic is tested over a fake and the port is tested against the
real package.

**A wrong number is worse than no number.** A unit lost between a field and the library, a zero
computed with the shot's load instead of the zero's, a row in the wrong unit — these look plausible
and are dangerous. Every value carries its unit from the field to the library and back; an input
that cannot be read is refused, not guessed.

**Language.** Project documentation and code are in English (D-002); the interface is English, from
a string table (D-006). Working conversation is in Russian.

### Non-obvious gotchas

- **Measurements are strings with units** — `"168gr"`, `"2700ft/s"`, `"0.223G7"`. The library's
  TypeScript types (`DistanceString`, …) make a wrong unit a compile error: keep them, do not widen
  to `string`.
- **The library's quirks** (from its `js/README.md` and the C# guide): humidity is 0…1, not percent;
  windage is positive to the left; spin drift needs the rifling and the bullet's diameter and
  length; a `GC` coefficient needs its drag table; `calculateTrajectory` is not zeroed unless the
  zero's `zeroDropAdjustment` is spread into the shot; results come back in the engine's units unless
  `outputUnits` is given.
- **Library errors carry a `code`.** Map each code the app can trigger to a sentence (`PRODUCT.md`);
  a `ZERO_RANGE_CANNOT_BE_REACHED` is an answer for the user, not a crash.
- **`"mil"` is not a milliradian** — in the library's units `"mil"` is the military mil, 1/6400 of a
  circle, ~1.9 % off `"mrad"`. The Mil-Dot reticle is built in milliradians.
- **The wasm must be in the service worker's precache**, or the app is not offline.
- **The app lives under `/bc/`** (D-010): `base`, the manifest's `start_url` / `scope` and the
  service worker all use that path; the end-to-end tests serve the build from it. From Git Bash pass
  URL paths with `MSYS_NO_PATHCONV=1`, or `/bc/` is rewritten into a Windows path.
- **Only inputs are saved, never results** (D-009, D-012) — a trajectory is always recalculated.
- **Two layouts, one app** — phone portrait 390×844 and full screen 1440×900 (D-005).
- **Measure a phone over https.** iOS Safari ran the Yacht Dice Game's page about ten times slower
  over plain http from a local address than over https.

## Technology stack

Canonical list — other documents point here rather than repeat it (D-007).

TypeScript (`strict`), **Vite**, **Svelte 5** (plain Svelte, no SvelteKit), **vite-plugin-pwa**
(manifest + Workbox service worker), npm, Node LTS (≥ 22). The calculations:
**`@nikolaygekht/ballistic-calculator`** 0.1.1, installed from its GitHub Release `.tgz` by URL
(D-003; `.npmrc` has `allow-remote=root`, since npm 12 refuses URL dependencies by default).
Tests: **Vitest** (v8 coverage; projects `unit` in Node, `integration` in **jsdom** and
`integration-node` in Node for the calculator port against the real package),
**@testing-library/svelte**, **fake-indexeddb**, **Playwright** (Chromium and WebKit), **StrykerJS**
for mutation testing. Checks: **svelte-check**, **ESLint** with **typescript-eslint** and
**eslint-plugin-svelte**.

Installed by `001-skeleton` (the rest join with the step that needs them — vite-plugin-pwa with the
PWA step, fake-indexeddb with storage, StrykerJS with the first logic): TypeScript 6.0, Vite 8.4,
Svelte 5.63, Vitest 5.1, jsdom 31, @testing-library/svelte 5.4, Playwright 1.66, ESLint 10,
typescript-eslint 8.77, eslint-plugin-svelte 3.24, svelte-check 4.8.

**Layout** (D-017): npm workspaces `app` (`@bc/app`) and `e2e` (`@bc/e2e`); `app/src/` holds only
what ships, tests are in `app/test/unit/` and `app/test/integration/` (`*.node.test.ts` run in
Node), end-to-end specs in `e2e/tests/`.

| Command | Does |
|---|---|
| `npm run dev` | the dev server, at `http://localhost:5173/bc/` |
| `npm run build` | `app/dist/`, built for `/bc/` |
| `npm run preview` | serves `app/dist/` under `/bc/` |
| `npm run typecheck` | `svelte-check` (warnings fail) and `tsc` for `e2e` |
| `npm run lint` | ESLint, `--max-warnings 0` |
| `npm run test:unit` / `test:integration` | the Vitest projects |
| `npm run test:e2e` | builds, then Playwright: Chromium and WebKit × 390×844 and 1440×900, from `/bc/` |
| `npm run coverage` | the Vitest projects with v8 coverage |
| `npm run verify` | **the gate**: typecheck, lint, unit, integration, e2e |

A fresh clone also needs `npx playwright install chromium webkit` (in `e2e/`).

## Housekeeping

**Start a session by reading [`STATE.md`](STATE.md)** — what is ready, what changed last session,
what is next. It is state only; do not let decisions or rules accumulate there.

Keep the documents true as you work:

| When you… | Update |
|---|---|
| finish a session | `STATE.md` — all three sections |
| commit | `STATE.md`'s header line **first**, in the same commit, phrased so it is true *after* the commit lands |
| decide something, or reject an alternative | `claude/DECISIONS.md` (new entry; supersede, never rewrite) |
| change what the app does | `claude/PRODUCT.md` — not a note elsewhere |
| change a screen or the visual language | `claude/UI.md` and the sketches |
| advance or complete a capability | its status in `claude/BUILD-PLAN.md` §4 |
| close a step | the step's `SUMMARY.md`, then `claude/dev/README.md` |

Commit and push only when asked. Work directly on `main` — no branches unless requested. Commits
name their step (`001-skeleton: …`).

**`STATE.md`'s header names no commit hash**, deliberately: a file cannot name the commit it is part
of. It says the date, whether the tree is clean or what is still uncommitted. Hashes belong in §2,
where they are past-tense claims about work already landed.

# Ground Rules

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.** The step process in
`claude/DEV_APPROACH.md` is how this is done here; the principle:

- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant
clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
