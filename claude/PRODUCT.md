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
- **The zero is calculated without Coriolis** — only the angle at zeroing goes into its shot; the
  latitude and the azimuth go into the shot's calculation only (D-024). A zero is shot at 300 m or
  less, where Coriolis is nothing (the user, 2026-12-27); Ballistic Calculator 2 does the same.
- **The zero is calculated in the current conditions**, for now: the current weather (or the
  library's standard atmosphere when there is none), no wind, the shot's ammunition — as Ballistic
  Calculator 2 does when the zero has no conditions of its own (the user, 2026-12-27). A change of
  weather since the rifle was zeroed is therefore not shown.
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

## 5. Messages for the library's errors

Library errors carry a `code` (`CLAUDE.md`). Each code the app can meet gets a sentence for the
user, in the string table (D-006); the library's own message follows it as a smaller **Details**
line, so a report can be traced. An error is an answer, not a crash: the inputs stay as they
are, and no result is shown for them. A file refused is not kept (§2). The table grows as new
cases are found. `{file}`, `{ammunition}`, `{mark}` are filled by the app; `{details}` is the
library's message.

| Code | Where the app meets it | Message |
|---|---|---|
| `INVALID_XML` | uploading an ammunition file | “{file}” is not an ammunition file the calculator can read. |
| `INVALID_XML` | uploading a reticle | “{file}” is not a reticle file the calculator can read. |
| `INVALID_DRG_FILE` | uploading a `.drg` | “{file}” is not a drag table file (.drg) the calculator can read. |
| `INVALID_DRAG_TABLE` | calculating with an uploaded `.drg` | The drag table of “{ammunition}” cannot be used: it needs at least two points, with the Mach numbers rising from row to row. |
| `INVALID_BALLISTIC_COEFFICIENT` | an ammunition, typed or uploaded | The ballistic coefficient cannot be read. Enter a number and its drag table, e.g. 0.325 G7. |
| `UNKNOWN_DRAG_TABLE` | an ammunition, typed or uploaded | Unknown drag table. Use G1, G2, G5, G6, G7, G8, GI, GS, RA4, or GC with a .drg file. |
| `UNUSABLE_BALLISTIC_COEFFICIENT` | an ammunition, typed or uploaded | The ballistic coefficient must be a positive number. |
| `CUSTOM_DRAG_TABLE_REQUIRED` | a `GC` ammunition without its table | “{ammunition}” uses a custom drag table (GC). Upload its .drg file in the ammunition's form. |
| `INVALID_MEASUREMENT`, `UNKNOWN_UNIT` | a saved or imported value (fields are checked as they are typed) | A value cannot be read. |
| `INVALID_ARGUMENT` | inputs the calculation cannot use (a zero step, a form factor without the bullet's diameter) | The calculation cannot use these inputs. |
| `ZERO_RANGE_CANNOT_BE_REACHED` | calculating the zero | The zero cannot be found: the bullet does not reach the zero distance with this sight. Check the zero distance, the sight height and the ammunition. |
| `TRAJECTORY_CANNOT_BE_CALCULATED` | calculating the trajectory | The trajectory cannot be calculated for these inputs. Check the muzzle velocity, the ballistic coefficient and the maximum distance. |
| `UNKNOWN_TURRET_MARK` | the reticle's turret mark | The reticle's turret has no mark “{mark}”. |
| `INVALID_TURRET_SCALE` | the reticle's turret mark | The reticle's turret scale cannot be used. |
| `INVALID_INPUT`, `INVALID_DATA`, `INTERNAL` | never, unless the app has a bug | Something went wrong inside the calculator. This is a bug in the app — please report it with the details below. |

Not met by the app: `NO_SOLUTION` (the point-blank range is not used). The app's own messages —
Open-Meteo unreachable, no location or compass, a `.trajectory` refused, a reticle not in the
list (D-022) — are written with the steps that bring them.
