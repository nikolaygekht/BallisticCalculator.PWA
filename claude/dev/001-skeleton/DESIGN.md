# 001-skeleton — design

Phases 1, 2 and 4 of [`DEV_APPROACH.md`](../../DEV_APPROACH.md). Written **before** any code.

## Goal

An empty app with all of its infrastructure, and the library proven to work inside it: from a clean
clone, one command — `npm run verify` — type-checks, lints, runs the unit and the integration
tests, builds the app, and runs the end-to-end tests against **that built app served from `/bc/`**
in Chromium and WebKit at both reference sizes. The page shows the app's name and **one number the
library computed in that browser**: the drop at 500 yd of the library's own reference shot,
−61.5 in. The step is done when that command passes and each of its parts has been seen to fail
when the thing it guards is broken (§Acceptance).

**Capability:** `APP-SHELL` — provisional: `BUILD-PLAN.md` is not written yet and gets this row
when it is; this step advances its build-and-test half and the library's loading.
**Governing sections:** `CLAUDE.md` §Technology stack, §Ground rules, §Non-obvious gotchas;
`DEV_APPROACH.md` §3, §4; D-003, D-005, D-006, D-007, D-010.

## Not in this step

| Deferred | To |
|---|---|
| The main screen of D-016 (Data, Position, Weather, Shot) and every screen behind it | `UI.md` first, then their own steps |
| PWA: `vite-plugin-pwa`, manifest, icons, service worker, the `.wasm` in the precache, offline (D-003, D-010) | the PWA step |
| Storage: IndexedDB, `fake-indexeddb` | the Data step |
| Turning a library error `code` into a value the UI explains (`DEV_APPROACH.md` §3.4) | the first step that lets the user enter something — the skeleton's inputs are fixed and valid |
| A fake calculator port and its shared contract suite | the first controller tested over a fake |
| StrykerJS — nothing here has logic worth mutating | the first step with logic |
| Deployment to levsha-workshop.com, its headers (D-010) | the PWA step |
| Continuous integration | not asked for; `npm run verify` runs locally |

## Repository layout

```
package.json          npm workspaces app, e2e; the scripts below; engines Node >= 22
tsconfig.base.json    strict compiler settings every workspace extends
eslint.config.js      one flat config; the library-only-through-the-port guard (§Guards)
vitest.config.ts      three Vitest projects: unit, integration, integration-node
app/                  @bc/app — Vite + Svelte 5; depends on @nikolaygekht/ballistic-calculator
  src/                  production code only
  test/unit/            unit tests (Node, no DOM), mirroring src/
  test/integration/     component tests (jsdom) and *.node.test.ts (Node), mirroring src/
e2e/                  @bc/e2e — Playwright; imports nothing from app
  tests/
```

There is no `engine` workspace as in the Yacht Dice Game: the ballistics are the library's (D-003),
and the app's own entities (mapping, shaping) live in `app/src/` beside the controllers that use
them (`DEV_APPROACH.md` §3.1, "Folders are by purpose").

### Scripts (root `package.json`)

| Script | Does |
|---|---|
| `dev` | Vite dev server for `app` |
| `build` | `app` → static site in `app/dist/`, for `/bc/` |
| `preview` | serves `app/dist/` under `/bc/` |
| `typecheck` | `svelte-check` for `app` (warnings fail), `tsc` for `e2e` |
| `lint` | ESLint over the repository, `--max-warnings 0` |
| `test:unit` | Vitest project `unit` |
| `test:integration` | Vitest projects `integration` and `integration-node` |
| `test:e2e` | builds, then Playwright against the built app |
| `coverage` | the Vitest projects with v8 coverage |
| `verify` | **the gate**: `typecheck`, `lint`, `test:unit`, `test:integration`, `test:e2e` — stops at the first failure |

## Modules

| Module | Role | Responsibility | Notes |
|---|---|---|---|
| `app/src/calculator/port.ts` | Boundary | `CalculatorPort` — the library functions the app uses: `calculateZero`, `calculateTrajectory`, `measurementValue` | an interface only; types are the library's (`import type`), measurement strings stay typed |
| `app/src/calculator/library.ts` | Boundary | `libraryCalculator` — the port over the real package | **the only module that imports the package's values** (§Guards) |
| `app/src/skeleton/reference.ts` | Controller | **Scaffolding.** `referenceDrop500(port)` — zeroes and computes the library's reference shot (`examples/js/node/trajectory.mjs`) and returns its drop at 500 yd in inches, a number | takes the port as an argument; goes when the first real calculation arrives |
| `app/src/strings/en.ts` | Entity | The English string table (D-006) | pure data; keys are a closed union |
| `app/src/strings/index.ts` | Entity | `t(key)` — the text for a key | pure; the one place a language would be chosen |
| `app/src/App.svelte` | Boundary | Renders the app's name as heading and document title, and the reference drop it is given (to 0.1 in) | text only through `t()`; takes the number as a prop, never the port |
| `app/src/main.ts` | Boundary | Composition root: builds the real port, computes the reference drop, mounts `App` | the only place the real library is wired in |
| `app/index.html` | Boundary | The page shell; the viewport for the phone layout | |

## Public surface

- `app` is an application: nothing exported for others.
- The page shows the end-to-end tests only what a user sees: the heading, and the reference drop as
  the text of an `<output>` labelled by `t('skeleton.drop500')` — scaffolding, with
  `referenceDrop500`.

## Test projects

| Project | Where | Environment | Layer | Tests in this step |
|---|---|---|---|---|
| `unit` | `app/test/unit/**/*.test.ts` | Node, no DOM | 1 | `t('app.title')` is *Ballistic Calculator* |
| `integration` | `app/test/integration/**/*.test.ts`, not `*.node.test.ts` | jsdom, `@testing-library/svelte` | 2 | `App` given `-61.4734` shows the heading *Ballistic Calculator* and `-61.5` |
| `integration-node` | `app/test/integration/**/*.node.test.ts` | Node | 2 (the port's contract) | `referenceDrop500(libraryCalculator)` rounds to −61.5 in — the real library through the port |
| `e2e` | `e2e/tests/` | the built app, served from `/bc/` | 4 | heading and title; the reference drop is `-61.5`; no failed request (the `.wasm` among them); no console error |

`e2e` runs four Playwright projects: {Chromium, WebKit} × {phone 390×844, full screen 1440×900}
(D-005, D-007).

## Guards

- **The library only through the port** (`CLAUDE.md` §Ground rules): ESLint `no-restricted-imports`
  on `@nikolaygekht/ballistic-calculator` everywhere in `app/` except `app/src/calculator/library.ts`,
  with type imports allowed — entities need its measurement string types (`CLAUDE.md`, gotcha 1).
- **Strict, unsilenced** (`DEV_APPROACH.md` §3.4): `strict`; `--max-warnings 0`; `@ts-ignore`,
  explicit `any` and non-null `!` are lint errors (`typescript-eslint` strict).
- **Text through the table** (D-006): `App.svelte` holds no literal interface text.
- **Built for `/bc/`** (D-010): `base: '/bc/'` in `app/vite.config.ts`, not on a command line, so
  `dev`, `build` and `preview` agree and Git Bash cannot rewrite it. The end-to-end server is given
  `/bc/` **itself** (`vite preview --base /bc/` in `e2e/playwright.config.ts`): served with the
  build's own base, a build for another path still passed (found by the break table).

## Seams

| Seam | Interface | Faked how | Used to test |
|---|---|---|---|
| the calculation | `CalculatorPort` | **not faked this step**: `App` takes a number, not the port, so its test needs no calculator; `referenceDrop500` runs over the real port in Node | — |

## Decisions

- **The port's contract test runs the package's Node build; the app ships its web build.** In Node
  the package's `exports` resolve `node` (`dist/node`); a bundler takes `default` (`dist/esm`, which
  loads `dist/web` with a top-level `await`). Both are the same Rust compiled by the same release.
  Which build each Vitest project actually resolves is settled by sub-step 1 (the spike); the
  difference is closed at layer 4, which asserts a real number in each browser engine.
- **The skeleton's number is the library's reference shot**, so its expected value comes from the
  library's published output (`examples/expected/trajectory.txt` in
  `nikolaygekht/BallisticCalculator.Rust`, the 500 yd row: −61.5 in), never from our own run.
- **The library is installed from its GitHub Release `.tgz` by URL** (D-003), checked against the
  release's `SHA256SUMS` once; the lockfile keeps its integrity hash from then on. npm 12 refuses
  URL dependencies by default (`EALLOWREMOTE`): `.npmrc` sets `allow-remote=root`, the narrowest
  setting — only URLs in our own `package.json` files.
- **Workspaces `app` and `e2e`; tests in `test/` beside `src/`; three Vitest projects** — the Yacht
  Dice Game's layout less its `engine`. Recorded as a D-entry when the step closes.
- **Versions start from the Yacht Dice Game's known-good set** (TypeScript 6, Vite 8, Svelte 5,
  Vitest 5, Playwright 1.65), not from "latest"; the installed versions go into `CLAUDE.md`.
- **The e2e server's port is 6173**, not Vite's 4173: Windows reserves port blocks that took 4173 on
  one of our machines (the Yacht Dice Game's lesson).
- **The app's name is *Ballistic Calculator*** — the heading and the title, confirmed by the user and
  recorded in `PRODUCT.md`; the installed name is the PWA step's.

## Open questions

None. Sub-step 1 settled the split: in Node, Vitest loads the package's `dist/node` (CommonJS — its
`default` is the exports object, not the web build's `init` function). No jsdom test imports the
package (`App` takes a number), so the split stays as designed.
