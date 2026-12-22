# Development approach

How work is *run*, step by step. The other documents answer different questions and this one does
not repeat them:

- [`PRODUCT.md`](PRODUCT.md) — **what the app is**: which calculations it offers, its inputs and
  outputs, what it keeps on the device. Authoritative for the app; the ballistics themselves belong
  to the library.
- [`UI.md`](UI.md) — **what the interface is**, with the sketches in [`sketches/`](sketches/).
- [`BUILD-PLAN.md`](BUILD-PLAN.md) — **what** we build, at what priority, and each capability's status.
- [`DECISIONS.md`](DECISIONS.md) — **why** things are the way they are, and what was rejected.
- [`../STATE.md`](../STATE.md) — **where the project is** right now: ready, last session, next.
- **This file** — how a single step is designed, tested, planned and executed.

The rule that gives everything else its shape: **design and plan are written down before code is
written.** A step that starts with an editor open on a `.ts` or `.svelte` file has skipped the part
that catches mistakes cheaply.

Adapted from the Yacht Dice Game's `DEV_APPROACH.md`, itself adapted from Codebase.Net (D-001).

---

## 1. The loop

Every step runs the same six phases. Each phase has an output; a phase is not done until its output
exists in the step folder.

| # | Phase | Output | Move on when |
|---|---|---|---|
| 1 | **Frame** — one small, verifiable step | `DESIGN.md` §Goal | The goal names its own verification, in one sentence |
| 2 | **Design** — modules and responsibilities (ECB + SOLID, §3) | `DESIGN.md` | Every module has one sentence of responsibility and an ECB role |
| 3 | **Test pyramid** — what is proved at which layer (§4) | `PLAN.md` §Tests | Each layer names what only *it* can catch, and each test names a promise, not a mechanism |
| 4 | **Seams** — what gets faked or mocked, and where (§5) | `DESIGN.md` §Seams | Every boundary the tests need to control is an interface |
| 5 | **Plan** — ordered sub-steps, each with its own check | `PLAN.md` §Steps | Every sub-step ends in something runnable or assertable |
| 6 | **Execute** | `STATE.md`, then `SUMMARY.md` | The step's gate passes, `SUMMARY.md` is written, and `BUILD-PLAN.md` §4 reflects what the step advanced |

Phases 2–5 are cheap to redo and expensive to skip. Phase 6 is the only one that writes production
code.

### What "small and verifiable" means

A step is the right size when **all** of these hold:

- it has exactly one gate, and that gate is mechanical (a test run, not an opinion);
- `PLAN.md` lists roughly 3–8 sub-steps, not twenty;
- it advances a single capability (`BUILD-PLAN.md` §4);
- the whole diff is reviewable in one sitting.

If any fails, split it. Two small steps with two gates beat one step with a gate that is really a
checklist. Splitting is free before phase 6 and expensive after.

A UI step is held to the same rule. "The screen looks right" is not a gate; "the end-to-end test
enters a load, zeroes it and reads the 300 yd row in Chromium and WebKit at both reference sizes"
is.

---

## 2. Step folders — `claude/dev/NNN-step-name/`

All work is tracked in numbered folders, so any step can be reconstructed later from its own record.

```
claude/dev/
├─ README.md                  index of steps (one line each)
├─ _template/                 copy this to start a step
└─ 001-step-name/
   ├─ DESIGN.md               phases 1, 2, 4 — goal, modules, responsibilities, seams
   ├─ PLAN.md                 phases 3, 5 — test pyramid, ordered sub-steps, gate
   ├─ STATE.md                phase 6 — live: where we are, deviations, blockers
   └─ SUMMARY.md              on completion — what shipped, what deviated
```

Starting a step:

```bash
cp -r claude/dev/_template claude/dev/001-step-name
```

Rules:

- **Numbers are never reused and never renumbered.** An abandoned step keeps its number and gets a
  `SUMMARY.md` saying why — that is information, not clutter. A folder that opens no capability (an
  audit, a spike) still takes the next number.
- **`STATE.md` is per-step and short-lived**; the root `STATE.md` is the project-level one and links
  to the active step. Project-level decisions go up, step mechanics stay down.
- **`SUMMARY.md` is what a future session reads.** Assume nobody re-reads `PLAN.md` after the step
  closes. If a decision matters beyond the step, it belongs in `SUMMARY.md` and, if project-level,
  in `DECISIONS.md`.
- **Commits name their step** (`001-skeleton: …`), so history and folders line up.

---

## 3. Design rules — ECB and SOLID

### 3.1 Entity / Boundary / Controller

Every module gets exactly one of three roles, named in `DESIGN.md`.

| Role | What it is here | Rules |
|---|---|---|
| **Entity** | The app's own things and rules: a load, a rifle, a shot as the user entered it, the units the user chose, the reticle picked, the saved inputs of the shot (D-009); the rules that turn the user's input into the library's input and the library's output into rows to show — pure functions over values | A thing's methods change only that thing; a rule is values in, values out. **No DOM, no storage, no clock, no `Math.random`, no ambient state, no call into the library.** Never mocked — construct the real thing |
| **Boundary** | Everything that touches the outside world: **the calculation library** (wasm), the built-in data the app ships (reticles), device storage (IndexedDB) for the shot's inputs, the clock, a Web Worker channel, and the Svelte components the user sees | Interfaces, thin, no logic worth testing. The **only** place browser APIs and the library's functions appear. This is where test doubles attach |
| **Controller** | One use case each, orchestrating: calculating a trajectory for the current shot, zeroing, drawing the sight picture, switching units | Owns no browser handle and no rule. Takes boundaries via its constructor or arguments. Holds the sequencing worth testing without a browser |

**The ballistics are not ours.** The trajectory model, zeroing, drag tables, the tools and the file
formats live in the library (`@nikolaygekht/ballistic-calculator`, D-003), which is already tested
against real-world reference tables. The app does not re-implement or re-prove any of it. The
library is a **boundary**: it is reached through one narrow interface of our own (the calculator
port), so controllers can be tested over a fake and the real library is wired in only at the
composition root.

Why this split earns its keep here: what can go wrong *in the app* is the translation — a unit lost
between the form and the library, a zero computed with the shot's ammunition instead of the zero's,
a row shown in the wrong unit, a BDC mark labelled with the wrong distance. Those live in entities and
controllers, and making them pure means they are tested at memory speed, in Node, with no browser.
Svelte components stay a thin boundary: they render state and forward events to controllers, and
hold no rule.

The failure mode to watch for: a component that converts units or builds the library's input
itself, or a controller that reads `Date.now()`. That is a boundary and an entity fused together,
and it can only be tested through the UI.

**Folders are by purpose, not by role.** A controller lives next to the entities it drives, not in a
`controllers/` folder. The role is named in the step's `DESIGN.md` and in the module's header
comment.

### 3.2 SOLID, stated concretely

- **SRP** — input mapping, calculation flow and persistence are three modules, never one. If a name
  contains "and", split it.
- **OCP / LSP** — variants (a standard drag table or a custom one; one wind or several; imperial or
  metric output) are resolved **once, where they enter**, into a value or a strategy. Do not scatter
  `if (units === 'metric')` through the code.
- **ISP** — boundary interfaces stay narrow enough to fake by hand in three lines. If a test has to
  stub eight members to exercise one, the interface is too wide. The calculator port exposes the
  library functions the app actually uses, not the whole package.
- **DIP** — controllers depend on boundary interfaces. The real library and the real storage
  are constructed only at the composition root (the app's entry), nowhere else.

### 3.3 What design does not get to decide

`PRODUCT.md` settles what the app offers and what it keeps; `UI.md` and `DECISIONS.md` settle the
interface; the library settles the ballistics. Design decides *module shape*. If a design seems to
need a behaviour `PRODUCT.md` does not state, that is a gap in `PRODUCT.md` to fill — not a
judgement call to make in code. If it needs something the library does not offer, that is a
decision for `DECISIONS.md` (do without it, or change the library in its own repository) — never a
re-implementation of ballistics in the app.

### 3.4 Shape rules

- **Redesign, do not bolt on.** When a new requirement does not fit the design, ask what would have
  been built had it been known from the start, design that, and deliver it in steps.
- **Subtract before you add.** Take complexity out before putting any in.
- **Make the illegal state impossible to write.** Prefer a type that cannot hold a wrong value to a
  check that rejects it later — the library's measurement string types (`DistanceString`, …) over a
  bare `string`, a unit as a union. Code that is already clear and local stays as it is.
- **Parse once, where the data enters.** Outside data — a built-in `.reticle` file, the shot's inputs
  read back from the device, a URL parameter, a value typed into a field — is checked at the edge, by the entity that decodes it;
  inside, it is trusted.
- **Do not silence the compiler.** `strict` TypeScript, lint warnings are errors, and none is
  suppressed: no `@ts-ignore`, no `as any`, no non-null `!` to make one go away. Fix the cause.
- **Make operations idempotent.** Calculating the same inputs twice ends in the same state; if the
  app keeps data on the device, so does saving twice, or again after a crash halfway through.
- **A library error is an answer, not a crash.** The library throws `Error`s with a `code`
  (`ZERO_RANGE_CANNOT_BE_REACHED`, `INVALID_MEASUREMENT`, …). The boundary turns each into a value
  the UI can explain; nothing reaches the user as a stack trace.

---

## 4. The test pyramid

Four layers. The top one is the gate — but it is deliberately **not** the whole suite.

| Layer | Runs against | Catches what nothing below it can | Speed |
|---|---|---|---|
| **1. Unit** (most tests) | Entities: input mapping (form → library input), output shaping (library rows → displayed rows), unit choice, validation of entered values, decoding the saved inputs | Every branch and edge of the translation, exhaustively | µs |
| **2. Component** | Controllers over a fake calculator port and in-memory storage; Svelte components rendered in isolation; **the calculator port against the real library in Node** (its contract test) | Sequencing — zero before trajectory, the zero's own ammunition and air, a new trajectory after an input changes, the shot as it was left after a restart — and that the port and its fake agree | ms |
| **3. Fault injection** | Hostile input: saved inputs that are damaged or from an older version, storage that refuses or throws, a built-in file the library refuses, a library error for every code the app can trigger, values out of any sensible range | What normal use never produces, because every normal entry is sensible | ms |
| **4. Acceptance** | End-to-end runs of the built app in **Chromium and WebKit**, at both reference sizes, from a sub-path, offline after the first visit | Whether the real app works — the wasm loads in every engine, installed and offline, the numbers on screen are the library's | s–min |

### The two rules that make this work

**Every claim about the app ends at layer 4.** A capability is not "done" until the built app shows
it in a real browser engine. Layers 1–3 can all pass on an app whose wasm never loads in Safari.

**Layer 4 must not be the only thing standing.** End-to-end runs are slow and say *that* something
is wrong, rarely *where*. So:

- when a defect is found at layer 4, add the regression test at **the lowest layer that can catch
  it**, and keep the layer 4 check too;
- a step whose tests live only at layer 4 has an untestable design — go back to phase 2.

### Tests assert the contract, not the implementation

**A test states what a unit promises its caller, and asserts only that** — the input it accepts,
the value or state it produces, the invariants it keeps, the errors it is documented to raise.
Which helper it calls, in what order, what it stores privately — that is *how*, and belongs to
nobody but the code.

The check: **if a rewrite that keeps the promise breaks the test, the test was wrong.**

The converse check: **if the test would still pass with every function under it returning nothing —
`undefined`, an empty array, a no-op — throw it out.**

| Assert this | Not this |
|---|---|
| a load entered as 168 gr, 0.223 G7, 2700 ft/s becomes `{ weight: "168gr", ballisticCoefficient: "0.223G7", muzzleVelocity: "2700ft/s" }` | that the mapper called `formatMeasurement` three times |
| with "zero with another load" set, the zero is computed with that load | that `calculateZero` was called before `calculateTrajectory` |
| changing the zero distance changes the zero the trajectory uses | that `calculateZero` was called again |
| `ZERO_RANGE_CANNOT_BE_REACHED` is shown as the sentence in `PRODUCT.md` | that the error handler's switch has a case for it |

Three habits that quietly turn a contract test into an implementation test:

- **Re-deriving the expected value with the code under test's own logic.** If the test converts
  units with the same helper the code uses, it asserts that the code agrees with itself. Write the
  value down.
- **Reaching past the public surface.** Export for *seams*, not to assert on private state. If a
  fact matters enough to test, it is observable.
- **Spying as a substitute for an assertion.** Verify an interaction only when the interaction *is*
  the requirement — "the zero uses the zero's own
  atmosphere". Say so in the test's name.

**Name the promise, not the function.** `zero_withOwnAmmunition_usesZeroLoad` survives a refactor;
`mapper test 3` does not even describe one.

### Expected values: where they may come from

The ballistics are the library's and already proven there; the app's tests prove the **translation**
and the **flow**. So:

- **Values written down from `PRODUCT.md` and the library's documented contract** — the input shape
  a form must produce, the unit a row is shown in, the sentence an error code maps to. Cite the
  section.
- **The library's own published expectations** — its `examples/expected/` output and the reference
  tables its tests use — when a test needs a real trajectory number (the end-to-end check that the
  screen shows the library's answer). Cite the file.
- **Invariants:** a round trip (`decode(encode(p))` equals `p`; a unit converted there and back), a
  zero that puts the drop at the zero distance at zero, rows in ascending distance.
- **Not allowed:** an expectation produced by running the code under test and pasting its output.
  The one exception is a **regression snapshot**, labelled as such: it guards against *unintended
  change*, it never proves *correctness*.

### Test first, in execution

In phase 6, each sub-step starts from a test:

- write the failing test before changing the code;
- see it fail **for the reason you expect** — a compile error or a missing module proves nothing yet;
- make the smallest change that makes it pass.

If an honest test is impractical, do not write a bad one: record the gap in the step's `STATE.md`.

### Proving a gate: break the code and watch it fail

A gate that has never failed is a gate nobody has checked. Before a step closes, break the code the
gate protects — drop a unit suffix, zero with the shot's ammunition instead of the zero's, show the
drop in the wrong unit — and confirm that **exactly the intended tests go red**, then restore. A
break that reddens nothing means the gate is decorative; a break that reddens the whole suite means
it is not localised enough to say what it proves.

**Never restore by `git checkout <file>` while the step is uncommitted.** That discards the step's
own uncommitted work along with the deliberate break. Either copy the file aside first, restore
from the copy and check it with `md5sum`, or run the break-the-code checks after the step is
committed. **Copy aside the file you are about to break, and restore that same file.**

### Measuring it

- **After each sub-step — coverage** (Vitest, v8) on the files the sub-step changed. A function the
  sub-step added that shows 0% has no test at its own level: write it while the sub-step is open,
  or record the gap in `STATE.md`.
- **Periodically — mutation testing** (StrykerJS), not at every step: before a milestone, or after
  a few steps that change logic. One full run, the survivors worked through in one pass; after
  fixes, re-run only the files touched.
- The numbers go into the step's `STATE.md`; `SUMMARY.md` confirms the final run was made.

Neither number is a gate: a gap or a surviving mutant is a finding to explain, not a failure that
stops the step from closing.

### Mechanics

- Layers 1–3 run under Vitest, in three projects (D-017): **`unit`** (layer 1, in Node with no
  DOM), **`integration`** (layers 2 and 3, in jsdom) and **`integration-node`** (files named
  `*.node.test.ts`: the port's contract test against the real library, in Node). Tests live in `test/unit/` and `test/integration/`, mirroring `src/`, which holds
  only what ships. Layer 4 is Playwright, in the `e2e` workspace.
- The fast layers run alone during development; layer 4 runs before a step closes.

---

## 5. Test doubles

Vitest's own `vi.fn()` / `vi.spyOn()` are the mocking tools; no other library is needed.

### What to fake

| Fake it | Do not fake it |
|---|---|
| Boundaries we own: the calculator port, storage, the built-in data, the clock | Entities — construct the real load, the real shot; they are pure and cheap |
| Types we own that wrap something we don't (the wasm library, IndexedDB, `fetch`) | The mapping rules — faking those fakes the thing under test |
| Failure behaviour: a library call that throws a given code, storage that throws or is full | |

### Fake vs mock

Prefer a **hand-written fake** when the test needs *data* — a calculator port that returns three
fixed rows is clearer than a mock with stubbed calls, and it does not break when an unrelated call
is added.

**A hand-written fake needs a contract test.** A fake is a second implementation written from
memory, and nothing makes it agree with the real one. Write the promises **once**, as a shared test
suite, and run **both** the fake and the real implementation through it — the real calculator port
over the library's Node build, the real IndexedDB storage under `fake-indexeddb`.

Reach for a **mock** when the test needs *behaviour that is hard to produce for real*: a library call that throws a code the inputs cannot easily provoke. That is layer 3.

- Assert **outcomes**, not call counts. A spy's call check is for interactions that *are* the
  requirement.
- No mock appears in a layer 4 test.

---

## 6. When execution contradicts the plan

It will. The rule is that the documents stay true, not that the plan was right.

1. Update `DESIGN.md` / `PLAN.md` **in place** — they describe what we are doing, not what we once
   intended.
2. Note the change and its reason in the step's `STATE.md` while it is live.
3. List it under **Deviations** in `SUMMARY.md` when the step closes.
4. If it is a project-level decision, add it to `DECISIONS.md` so the next session does not
   relitigate it. If it changes what the app does, it changes `PRODUCT.md`.

A deviation that is written down is a finding. A deviation that is not is a trap for whoever reads
the code next.

**Fix the cause, not the symptom.** Reproduce the failure with a test, then fix what produced it.
If the cause is in the library, it is fixed in the library's repository and reaches the app through
a new release (D-003) — not worked around here silently.

**Attack the premise.** When two fixes that rest on the same assumption fail the same gate, stop.
Write the assumption down in one sentence, test it directly, and find where the design holds it.
Do not try a third fix until that is done.

---

## 7. Traceability

- One step → one folder → one commit, or a short series of commits all naming that step.
- Each commit message says why, what changed, and how it was proved.
- The root `STATE.md` names the active step folder; the active step's `STATE.md` names the current
  sub-step.
- `claude/dev/README.md` is the index: one line per step, newest last, with its status.
- Closing a step updates the capability's status in `BUILD-PLAN.md` §4 — that table, not this
  folder, is the project's answer to "what is done".
- Nothing that matters is recorded only in a chat transcript.
