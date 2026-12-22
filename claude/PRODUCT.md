# Product

**What the app is**: its capabilities, the inputs and their units, the outputs, what is kept on the
device, the messages for the library's errors. Authoritative for the app (`../CLAUDE.md`); the
ballistics themselves are the library's (D-003). **Draft** — only the direction is written down so
far; each section is filled in before the step that needs it.

The app is called **Ballistic Calculator** (the user, 2026-12-22).

## 1. The main screen

Four commands (D-016):

| Command | What it does | Library |
|---|---|---|
| **Data** | manages the lists kept on the device — ammunition, reticles, positions (§2) | `readAmmunition`, `readDrg`, `readReticle` |
| **Position** | chooses one position from the list; **optional** | — |
| **Weather** | sets the current weather: fetched from [Open-Meteo](https://open-meteo.com/) when a position is chosen; otherwise, or when the fetch fails, entered by hand | — |
| **Shot** | sets up the shot — by hand (basic and advanced inputs), or read from Ballistic Calculator 2's `.trajectory` file (D-012); the ammunition and the reticle are chosen here from Data's lists (D-016) | not read by the library (D-012) |

Then the results: the trajectory as a table and a chart, and the sight picture — the reticle with
the BDC marks and the target, no moving-target lead (D-004, D-008).

What is kept on the device: the three lists, the chosen position, the current weather and the one
current shot, so the app opens where it was left. The trajectory and the sight picture are always
recalculated (D-009, D-016).

## 2. Data — the lists

Each list holds many entries. Nothing is exported (D-014).

| List | Add | Change | Remove |
|---|---|---|---|
| **Ammunition** | by hand, or by uploading `.ammo` / `.ammox` | edit | delete |
| **Reticles** | upload `.reticle` only | — (not even renamed, D-015) | delete |
| **Positions** | by hand, or from the browser's Geolocation API | edit | delete |

- **An ammunition entry** is what the library calls an `AmmunitionLibraryEntry`: a name; the
  ammunition itself — weight, ballistic coefficient with its drag table, muzzle velocity, and
  optionally the bullet's diameter and length; and the descriptive notes — source, caliber, type,
  barrel length — which never reach the calculation. The fields, their units and which are required
  are §4's.
- **A custom drag table (`GC`)** is added in the ammunition's form by uploading its `.drg`, and kept
  with that ammunition (D-013). As in Ballistic Calculator 2: the coefficient becomes `1 GC`; the
  weight, diameter and length are taken from the file's header where it carries them; the muzzle
  velocity is left to the user. An uploaded ammunition file that names a `.drg` not yet uploaded
  is kept, **marked incomplete** until its `.drg` is uploaded; an incomplete entry cannot be used
  for a shot (D-016).
- **A reticle** is kept as the library read it; its name is the file's (D-015).
- **A position** has a name and a place, and may carry the direction of fire (D-014).
- **A file the library refuses is reported and not kept** — never half-stored (D-012).

## 3. Open — to be agreed with the user

- **Basic vs advanced shot inputs** — which inputs a simple shot needs, and which go to "advanced".
  To be discussed separately.
- **Reading `.trajectory`** — in the app, or a reader added to the library and released.
- **Open-Meteo** — which values are taken (temperature, pressure, humidity; wind?), how the
  pressure is treated (station or sea level), and what happens offline.
- **Position** — what it feeds besides the weather: the latitude for Coriolis, the altitude; and
  what the shot does when no position is chosen.
- **The lists** — what editing an ammunition and a position covers (every field?); what a position
  holds exactly; an uploaded file whose name is already in the list (replace, keep both, refuse?);
  deleting an entry the current shot uses.
- **Direction of fire** — how a position's direction feeds the shot: the azimuth for Coriolis, and
  turning the weather's compass wind into a wind relative to the shot.
- **Units** — the measurement systems offered and where the user picks them.
- **Messages** — the sentence for each library error code the app can trigger.

## 4. Inputs, outputs, units

To be written (sources: Ballistic Calculator 2's user guide — `docs/*-tab.md`,
`reading-the-table.md`, `chart-view.md`, `reticle-view.md`).
