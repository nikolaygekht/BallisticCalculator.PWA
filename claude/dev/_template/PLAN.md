# NNN-step-name — plan

Phases 3 and 5 of [`DEV_APPROACH.md`](../../DEV_APPROACH.md). Written after `DESIGN.md`, before code.

## Tests

What each layer proves. Every layer must name something **only it** can catch; a layer with nothing
to add is a layer to drop for this step (`DEV_APPROACH.md` §4).

| Layer | Tests | Catches what nothing below can |
|---|---|---|
| 1 Unit | … | … |
| 2 Component | … | … |
| 3 Fault injection | … | … |
| 4 Acceptance | … end-to-end in Chromium and WebKit | whether it holds for real |

**Expected values.** Where each expectation comes from: a value from `PRODUCT.md` or the library's documented contract
(cite the section), an invariant, the library's published expectations (`examples/expected/`, reference tables), or a labelled regression snapshot. Never
the code under test's own output (`DEV_APPROACH.md` §4).

## Steps

3–8 of them. Each one ends in something runnable or assertable; "write module X" is not a step,
"module X maps every field of the load form to the library's input and its unit tests pass" is.

| # | Step | Verify by |
|---|---|---|
| 1 | … | … |
| 2 | … | … |

## Gate

The single mechanical check that closes this step. One command, one pass/fail.

## Risks

What could make this step wrong rather than merely late, and the cheapest thing that would expose it
early.
