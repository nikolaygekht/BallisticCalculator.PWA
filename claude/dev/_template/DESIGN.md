# NNN-step-name — design

Phases 1, 2 and 4 of [`DEV_APPROACH.md`](../../DEV_APPROACH.md). Written **before** any code.

## Goal

One or two sentences: what this step makes possible, and how we will know it works. Name the
verification here — if the goal cannot state its own gate, the step is not framed yet.

**Capability:** `…` (`BUILD-PLAN.md` §4)  ·  **Governing sections:** `PRODUCT.md` §… / `UI.md` §…

## Not in this step

What a reader might reasonably expect here but is deliberately deferred, and to where. Keeps the
step small and stops scope creep being mistaken for progress.

## Modules

One row per module (or class). Every module gets exactly one ECB role (`DEV_APPROACH.md` §3.1) and
one sentence of responsibility — if the sentence needs an "and", split it.

| Module | Role | Responsibility | Notes |
|---|---|---|---|
| `src/xxx/yyy.ts` | Entity | … | pure: values in, values out |
| `src/xxx/zzz.ts` | Boundary | … | the only place the browser API or the library appears |
| `src/xxx/www.ts` | Controller | … | takes the boundary as an argument, owns no handle |

## Public surface

The exports this step adds or changes, and what it deliberately does not expose yet.

## Seams

What the tests need to control, and the interface that lets them (`DEV_APPROACH.md` §5).

| Seam | Interface | Faked how | Used to test |
|---|---|---|---|
| calculation | `CalculatorPort` | hand-written fake returning fixed rows | flow, layer 2 |
| library failures | `CalculatorPort` | `vi.fn()` that throws an `Error` with a `code` | error messages, layer 3 |

## Decisions

Choices made here that a later reader should not have to re-derive — and the alternatives rejected,
with the reason. What the app does belongs in `PRODUCT.md`, not here; project-level decisions go to
`DECISIONS.md`.

## Open questions

Anything that must be answered to finish this step, and who or what answers it.
