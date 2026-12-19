# Product

**What the app is**: its capabilities, the inputs and their units, the outputs, what is kept on the
device, the messages for the library's errors. Authoritative for the app (`../CLAUDE.md`); the
ballistics themselves are the library's (D-003). **Draft** — only the direction is written down so
far; each section is filled in before the step that needs it.

## 1. The flow

The user works through five commands, in order (D-012):

| # | Command | How | Library |
|---|---|---|---|
| 1 | **Ammunition** | choose from the kept list, or add one — by hand or by uploading an `.ammo` file; a custom drag table (`GC`) by uploading its `.drg` | `readAmmunition`, `readDrg` |
| 2 | **Reticle** | choose from the kept list, upload a `.reticle` file, or delete one — never edited (D-015) | `readReticle` |
| 3 | **Position** | choose from the kept list, or add one — by hand or from the browser's Geolocation API; a position may carry the direction of fire (D-014) | — |
| 4 | **Weather** | from [Open-Meteo](https://open-meteo.com/) once the position is known; otherwise by hand | — |
| 5 | **Shot** | by hand (basic and advanced inputs), or read from Ballistic Calculator 2's `.trajectory` file | not read by the library (D-012) |

Then the results: the trajectory as a table and a chart, and the sight picture — the reticle with
the BDC marks and the target, no moving-target lead (D-004, D-008).

What is kept on the device: **lists** to choose from — ammunition (each with its `.drg` when it has
one), reticles and positions (D-013, D-014); an entry is chosen, added or removed, never
exported; ammunition and positions can be edited, reticles cannot (D-015). The current weather and the one current shot are kept too, so the app opens where it was
left. The trajectory and the sight picture are always recalculated (D-009, D-012).

## 2. Open — to be agreed with the user

- **Basic vs advanced shot inputs** — which inputs a simple shot needs, and which go to "advanced".
  To be discussed separately.
- **Reading `.trajectory`** — in the app, or a reader added to the library and released.
- **Open-Meteo** — which values are taken (temperature, pressure, humidity; wind?), how the
  pressure is treated (station or sea level), and what happens offline.
- **Position** — what it feeds besides the weather: the latitude for Coriolis, the altitude.
- **The lists** — what editing an ammunition and a position covers (every field?).
- **Direction of fire** — how a position's direction feeds the shot: the azimuth for Coriolis, and
  turning the weather's compass wind into a wind relative to the shot.
- **Units** — the measurement systems offered and where the user picks them.
- **Messages** — the sentence for each library error code the app can trigger.

## 3. Inputs, outputs, units

To be written (sources: Ballistic Calculator 2's user guide — `docs/*-tab.md`,
`reading-the-table.md`, `chart-view.md`, `reticle-view.md`).
