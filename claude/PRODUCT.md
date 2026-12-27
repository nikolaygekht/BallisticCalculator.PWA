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
| **Weather** | sets the current weather: fetched from [Open-Meteo](https://open-meteo.com/) when a position is chosen; otherwise, offline, or when the fetch fails, entered by hand. The weather, fetched or entered, is kept 12 hours, then cleared (D-019, D-023). Open-Meteo's wind is shown as a hint, not put into the shot (D-019) | — |
| **Shot** | sets up the shot — by hand (basic and advanced inputs, §4), or, once the simple shot works, imported from Ballistic Calculator 2's `.trajectory` file (§4, D-022); the ammunition and the reticle are chosen here from Data's lists (D-016) | `.trajectory` is read in the app, not by the library (D-022) |

Then the results: the trajectory as a table and a chart, and the sight picture — the reticle with
the far BDC marks (from 100 yd on, 100 m in the metric system, whatever the zero), computed from
a fine trajectory of their own; no target and no moving-target lead for now (D-004, D-008, D-027,
D-028).

**Settings** hold the default measurement system (Imperial / Metric) and the default angular
units; every measurement field also has its own unit switch, and a value is kept in the unit it
was entered in (D-021).

What is kept on the device: the three lists, the chosen position, the current weather with the
time it was set (D-023), the one current shot and Settings (D-021), so the app opens where it was
left. The trajectory and the sight picture are always recalculated (D-009, D-016).

## 2. Data — the lists

Each list holds many entries. Nothing is exported (D-014).

| List | Add | Change | Remove |
|---|---|---|---|
| **Ammunition** | by hand, or by uploading `.ammo` / `.ammox` | edit | delete |
| **Reticles** | upload `.reticle` only | — (not even renamed, D-015) | delete |
| **Positions** | by hand; the coordinates and altitude from the phone on a button press (D-018) | edit | delete |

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
- **A position** has a name and its **coordinates** (latitude, longitude, required), and
  optionally its **altitude**, the **direction of fire** (the barrel's azimuth) and a typed
  **magnetic declination**, used instead of the computed one (D-026). The coordinates and the
  altitude can be taken from the phone (Geolocation API); when the phone gives
  no altitude, from Open-Meteo's elevation for the coordinates; an azimuth from the phone's compass,
  corrected by the magnetic declination computed from the coordinates — without coordinates, the
  magnetic azimuth with a warning (D-025, D-026). Only on a button press (D-018).
- **The shot has its own azimuth**: choosing a position fills it from the position's direction of
  fire; the user may change it (D-018). With a position chosen and an azimuth set, Coriolis is
  calculated, with no switch of its own (D-024).
- **Editing** an ammunition or a position covers every field, an ammunition's `.drg` included.
  **An uploaded ammunition** whose name is already in the list is kept beside the other; **an
  uploaded reticle** whose name is already there asks: replace, or cancel. **An entry the current
  shot uses cannot be deleted** (D-020) — nor the chosen position. **Clear** in Shot resets the
  current shot (no ammunition, no reticle, the other inputs at their defaults) and so frees its
  entries; the position is let go by choosing none in Position.
- **A file the library refuses is reported and not kept** — never half-stored (D-012).

## 3. Open — to be agreed with the user

- **A zero in other conditions** (another ammunition, atmosphere, wind at zero) — waits until the
  simple shot works; whether it is set up in the app as well as imported is decided then (D-022).
- **Open-Meteo** — the atmosphere's values: temperature, humidity (÷100), the pressure — station
  (`surface_pressure` with the returned elevation) or sea level — to be checked against the
  service when the weather step is designed (the user agreed, 2026-12-27).
- **Coriolis at zero** — whether the zero's calculation gets the latitude and the azimuth too
  (D-024); Claude checks what Ballistic Calculator 2 does when writing §4.
- **Messages** — the sentence for each library error code the app can trigger: drafted by Claude,
  read by the user.

## 4. Inputs, outputs, units

### The shot's inputs (D-027)

| Group | Basic | Advanced |
|---|---|---|
| **What** | the ammunition (from the list); the reticle (from the list; optional — without it, only the table and the chart) | — |
| **Sight** | the sight height (required) | the vertical and horizontal click; the rifling — step and direction (spin drift) |
| **Zero** | the zero distance | the angle at zeroing; the impact offset at zero, vertical and horizontal |
| **Shot** | the maximum distance and the table's step (default 1000 and 100 in the default system's distance unit); the shot angle; the azimuth (from the position, D-018) | the clicks already on the turrets, or the reticle's turret mark; the cant |
| **Wind** | one wind: velocity and direction, Open-Meteo's hint beside it (D-019) | wind zones — a wind from a distance on |

- Advanced values not at their default are shown in one line even with the advanced part closed.
- Choosing a reticle fills the sight height, the clicks, the zero distance and the rifling where
  it carries them, overwriting the fields, and says which changed.
- Not here yet: a zero in other conditions (D-022); the target (D-028).

### Importing `.trajectory` (D-022)

Not before the simple shot works. Read in the app:
- **read**: the ammunition, the sight, the rifling, the zeroing and the shot's parameters;
- **not read**: the results, the atmosphere, the winds, the Coriolis latitude and azimuth (the
  app's weather, wind, position and shot stay), the reticle's drawing;
- the file's **ammunition replaces** a list entry of the same name, or is added; a `GC` one without
  its `.drg` is incomplete, as an upload;
- the reticle is taken **only from the list**, by name; when it is not there, a **warning** — the
  user chooses or uploads one;
- the file's zero adjustment (`zero-drop-adjustment`) is **never used**: the zero is recalculated;
- an unreadable value refuses the whole file.

### The rest

To be written (sources: Ballistic Calculator 2's user guide — `docs/*-tab.md`,
`reading-the-table.md`, `chart-view.md`, `reticle-view.md`).
