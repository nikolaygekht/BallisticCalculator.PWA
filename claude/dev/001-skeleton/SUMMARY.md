# 001-skeleton — summary

**Outcome:** completed  ·  **Gate:** passed (`npm run verify`, in the working tree and in a fresh
copy after `npm ci`)  ·  **Commits:** the one named `001-skeleton`
**Capability advanced:** `APP-SHELL` (provisional — `BUILD-PLAN.md` is not written yet; it gets the
row as *in progress*: build, tests and the library loading done, the PWA half next).

## What shipped

- **Workspaces** `app` (`@bc/app`: Vite 8, Svelte 5, the library) and `e2e` (`@bc/e2e`:
  Playwright), D-017. Shared `tsconfig.base.json` (`strict`), `eslint.config.js`,
  `vitest.config.ts`; `.npmrc` with `allow-remote=root`.
- **The library** `@nikolaygekht/ballistic-calculator` 0.1.1 from its Release `.tgz` by URL, its
  hash in the lockfile.
- **The calculator port**: `app/src/calculator/port.ts` (`CalculatorPort`: `calculateZero`,
  `calculateTrajectory`, `measurementValue`, the library's own types) and `library.ts`, the only
  module ESLint lets import the package's values.
- **The page** (`/bc/`): the heading and title *Ballistic Calculator* from the string table
  (`app/src/strings/`), and — scaffolding — the library's reference shot's drop at 500 yd,
  −61.5 in, computed in the browser by `app/src/skeleton/reference.ts` and passed to `App` by
  `main.ts`.
- **Tests**: `unit` (the string table), `integration` (`App` in jsdom), `integration-node`
  (the reference shot through the real port), `e2e` (Chromium and WebKit × 390×844 and 1440×900,
  the built app served under `/bc/` by the test itself; no failed request, no console error).
- **Commands** in `CLAUDE.md`; the gate is `npm run verify`.

`app/src/skeleton/` is scaffolding: it goes when the first real calculation arrives, with its tests
and the `skeleton.*` strings.

## Deviations from the design

- `.npmrc` `allow-remote=root` — npm 12 refuses URL dependencies by default.
- The e2e server is given `/bc/` itself (`vite preview --base /bc/`): with the build's own base a
  build for `/` passed e2e. Found by the break table.
- One break reformulated (it failed typecheck as well); a break for the title added after the
  literal `<title>` was removed from `index.html`. Playwright 1.66.

## What this step proved

- The released package installs reproducibly from its `.tgz` URL (`npm ci` on a fresh copy).
- Under Vitest in Node the package loads its `dist/node` (CommonJS) build and computes the
  library's reference shot through our port to the published value (−61.5 in at 500 yd).
- The bundled web build (`.wasm` emitted by Vite, top-level `await`) loads and computes the same
  value in Chromium and WebKit, from `/bc/`, at both reference sizes; the dev server does too.
- Each check fails on the break it guards, and only there (`STATE.md`, Measurements).

## Deferred

PWA (manifest, service worker, the `.wasm` in the precache, offline, deployment) — the PWA step.
Library error codes as values; a fake port with a shared contract suite — the first step that needs
them. Storage — the Data step. StrykerJS — the first step with logic.

## For the next step

- New tests that need the real library go in `*.node.test.ts`; jsdom tests must not import the
  package (its web build fetches the `.wasm` by URL).
- `BUILD-PLAN.md` and `UI.md` are still to be written before the screens of D-016.
