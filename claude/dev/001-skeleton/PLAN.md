# 001-skeleton — plan

Phases 3 and 5 of [`DEV_APPROACH.md`](../../DEV_APPROACH.md). Written after `DESIGN.md`, before code.

## Tests

| Layer | Tests | Catches what nothing below can |
|---|---|---|
| 1 Unit (`unit`, Node) | `app/test/unit/strings/index.test.ts`: `t('app.title')` is `"Ballistic Calculator"` | A wrong value in a pure module with no DOM present |
| 2 Component (`integration`, jsdom) | `app/test/integration/App.test.ts`: `App` given `referenceDrop = -61.4734` has a level-1 heading *Ballistic Calculator* and an output reading `-61.5` | Svelte compiles and renders; the text comes from the table |
| 2 Contract (`integration-node`, Node) | `app/test/integration/skeleton/reference.node.test.ts`: `referenceDrop500(libraryCalculator)` is −61.5 ± 0.05 | The real package loads and computes through our port; the zero is spread into the shot (without it the drop is not −61.5) |
| 3 Fault injection | **None this step** — the inputs are fixed and valid; error codes are deferred (`DESIGN.md`) | — |
| 4 Acceptance (`e2e`) | `e2e/tests/start.spec.ts`, Chromium and WebKit × 390×844 and 1440×900, the **built** app from `/bc/`: heading and title *Ballistic Calculator*; the output reads `-61.5`; no request failed; no console error | The web build of the wasm loads and computes in each engine; assets resolve under `/bc/` |

**Expected values.**
- *Ballistic Calculator* — the app's name, `DESIGN.md` §Decisions.
- −61.5 in at 500 yd — `examples/expected/trajectory.txt` of `nikolaygekht/BallisticCalculator.Rust`,
  for the inputs of its `examples/js/node/trajectory.mjs`, copied as written there.
- "No failed request, no console error" — an invariant of a working page.

## Steps

| # | Step | Verify by |
|---|---|---|
| 1 | **Spike: the package.** Root `package.json` (workspaces `app`, `e2e`), `tsconfig.base.json`, `app/package.json`; install the package from the v0.1.1 Release `.tgz` (SHA-256 checked against `SHA256SUMS`); Vitest with `unit` and `integration-node`; `port.ts`, `library.ts`, `reference.ts` with its contract test written first | The contract test seen red (a wrong expected value), then green; recorded in `STATE.md`: which `dist/` the Node project resolves, and whether jsdom resolves the same (keeps or drops the split) |
| 2 | **Strings and the unit project.** `en.ts`, `t()`, its test written first | `npm run test:unit` red, then green, in Node |
| 3 | **The app.** Vite 8 + Svelte 5, `base: '/bc/'`; `App.svelte`, `main.ts`, `index.html`; the `integration` project (jsdom, `svelteTesting()`) with the `App` test written first; `svelte-check` | The `App` test red, then green; `npm run build` writes `app/dist/` with the `.wasm` among the assets; `npm run dev` shows −61.5 by hand (noted in `STATE.md`) |
| 4 | **Lint and the guards.** `eslint.config.js`: `typescript-eslint` strict, `eslint-plugin-svelte`, the package import restricted to `library.ts` | `npm run lint` passes; a value import of the package in `reference.ts` fails it |
| 5 | **End-to-end.** `e2e/` with `@playwright/test`, Chromium and WebKit installed, four projects, `vite preview` on port 6173 serving `/bc/`; the start spec | `npm run test:e2e` passes in all four projects |
| 6 | **The gate, the docs, the proof.** Script `verify`; `CLAUDE.md` stack versions and a commands table; the breaks below, each on a copy restored with an `md5sum` check (`DEV_APPROACH.md` §4); `SUMMARY.md`, a D-entry for the layout, `claude/dev/README.md`, root `STATE.md` | `npm run verify` passes, also on a fresh copy after `npm ci`; every break reddens only the named checks |

Coverage after each sub-step on the files it changed (`DEV_APPROACH.md` §4).

### Breaks (sub-step 6)

| Break | Must fail | Must not fail |
|---|---|---|
| spread an empty object instead of the zero in `reference.ts` (`...(zero && {})`, so nothing else breaks) | integration-node, e2e | unit, integration |
| `"yd"` → `"m"` in the reference shot's step | integration-node, e2e | unit, integration |
| `base: '/'` in `app/vite.config.ts` | e2e only (its server is given `/bc/` itself) | unit, integration |
| the heading drops `t()` for other text | integration, e2e | unit |
| a value import of the package (or its `/web` subpath) outside `library.ts` | lint | — |
| the `<svelte:head>` title removed | e2e only | unit, integration |
| a type error in `App.svelte` | typecheck | — |
| `document` used in a unit-tested module | unit | — |

## Gate

```
npm run verify
```

exits 0 — `typecheck`, `lint`, `test:unit`, `test:integration`, `test:e2e`, stopping at the first
failure.

## Risks

| Risk | Cheapest early exposure |
|---|---|
| Under Vitest the package resolves a build that cannot load (the `esm` entry fetches the `.wasm` by URL with a top-level `await`) | Sub-step 1, before anything is built on the port |
| Vite 8 handles `new URL('….wasm', import.meta.url)` in the dev server differently from the build (the library's own sample was checked with Vite 7, build and preview only) | Sub-step 3, `npm run dev` by hand; `optimizeDeps.exclude` if the `.wasm` is not found |
| Playwright's WebKit on Windows fails the wasm or the top-level `await` | Sub-step 5 runs WebKit from the first spec |
| The `.tgz` URL install is not reproducible by `npm ci` | Sub-step 6, the fresh copy |
