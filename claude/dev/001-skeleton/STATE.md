# 001-skeleton — state

**Status:** done — `SUMMARY.md` written
**Current sub-step:** —

## Done so far

- [x] 1 — spike: the package from the v0.1.1 `.tgz` (SHA-256 matches `SHA256SUMS`); in Node Vitest
  loads `dist/node` (CommonJS); the port, the adapter, the reference controller; the contract test
  seen red (−60.5 expected, −61.4736 got), then green
- [x] 2 — string table and `t()`; the unit test red on the value, then green
- [x] 3 — Vite 8 + Svelte 5, `base: '/bc/'`; `App` test red (empty heading; `toFixed(2)`), then
  green; the build has the `.wasm` in `assets/`; `npm run dev` showed −61.5 with no console error
  (checked with a Playwright script, Chromium) — no `optimizeDeps` setting needed
- [x] 4 — ESLint; a value import of the package in `reference.ts` fails lint
- [x] 5 — Playwright, four projects, all pass (WebKit included)
- [x] 6 — `npm run verify` passes, also on a fresh copy after `npm ci`; the breaks below

## Measurements

Coverage (v8, all projects): `App.svelte` 100 % lines; `reference.ts` 100 % lines, the
"no 500 yd row" throw untested at layer 2 (it is reached by the `yd → m` break); `main.ts` 0 % —
the composition root runs only in the browser, covered by e2e. Mutation testing: not this step.

Breaks (each on a copy, restored, `md5sum` equal):

| Break | Failed |
|---|---|
| spread an empty object instead of the zero | integration-node, e2e |
| `100yd` → `100m` step | integration-node, e2e |
| `base: '/'` | e2e (after the fix below) |
| the heading as a literal | integration, e2e |
| a value import of the package outside `library.ts` (also of its `/web` subpath) | lint |
| the `<svelte:head>` title removed | e2e |
| a type error in `App.svelte` | typecheck |
| `document` in `t()` | unit |

## Deviations from the plan

- `.npmrc` with `allow-remote=root`: npm 12 refuses URL dependencies by default. `DESIGN.md`
  §Decisions updated.
- `base: '/'` first passed e2e — `vite preview` took the build's own base. The e2e server now gets
  `--base /bc/` itself. `DESIGN.md` §Guards, `PLAN.md` §Breaks updated.
- The zero break was `zeroDropAdjustment: null`, which also failed typecheck; replaced by spreading
  an empty object. `PLAN.md` §Breaks updated.
- `app/index.html` had a literal `<title>`, which made the e2e title check vacuous and kept a text
  outside the table (D-006); removed, the title comes from `App.svelte` only, and the break above
  added. The lint guard also covers the package's subpaths (`/web`).
- `DEV_APPROACH.md` §4 Mechanics updated to three Vitest projects (D-017).
- Playwright 1.66 rather than 1.65 (the `^1.65.0` range); `@types/node` added to `e2e` for
  `tsc -p e2e`.
