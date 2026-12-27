# Interface — sketches v1

*Snapshot: 2026-12-27.*

**What the interface is**: the screens, both layouts, the visual language. What the app does is
`PRODUCT.md`; why, `DECISIONS.md` (referred to here, not restated).

- Sketch canvas (clickable, Play): https://claude.ai/artifact/MRtdBGuC7fNQzQTWijecT3 — private,
  access is granted via Share.
- Canvas sources: `sketches/` (`canvas.json` — the layout of the canvas, `*.dc.html` — the
  screens). A change made on the canvas is copied back here.
- The numbers in the sketches are samples, not calculated; the reticle is a stand-in Mil-Dot, not
  a user's uploaded one.

---

## 1. Adopted

| Adopted | Where |
|---|---|
| One app, two layouts: phone portrait 390×844, full screen 1440×900 | D-005 |
| English interface, strings from a table | D-006 |
| The main screen: Data, Position, Weather, Shot; then the results | D-016 |
| Settings: the default system and angular units; a unit switch on every measurement field | D-021 |
| The shot's basic and advanced inputs; advanced values not at default always shown in one line; a chosen reticle overwrites the fields it knows and says which | D-027 |
| The sight picture: the far BDC only, from 100 yd (100 m); no target for now | D-028 |
| The result first, one view at a time; the table fits the width; adjustments in angular units, a header tap switches to linear; no chart on the phone; no quick fields for now | D-029 |

---

## 2. Screens

### 2.1 Phone (portrait, 390×844)

| # | Screen | File | Contents |
|---|---|---|---|
| 1 | Result | `Main.dc.html` | The app opens here. Top bar: **Setup** (to screen 2), the app's name, the menu (Data, Settings). Under it a one-line summary of what is set — ammunition, zero, wind, position; a tap opens Setup (a reminder, not a field). Then the view bar: ◀ the view's name ▶ with a dot per view; a horizontal swipe does the same. Two views: **Table** — range, drop, windage, the table scrolls vertically, never sideways; **Reticle** — the reticle across the width with the far BDC labels |
| 1a | Result: the table's units | `Main.dc.html` | Drop and windage are adjustments in the angular unit of Settings, with their side — `U 1.35`, `R 0.74`, what to dial or hold; a tap on a column's header (marked ⇄) switches that column to linear (in, cm) and back |
| 2 | Setup | `Main.dc.html` | Cards of the current state, each opening its editor: **Position** (name, coordinates, altitude, direction of fire, Coriolis on or off), **Weather** (values, where from and how old, when it clears; Open-Meteo's wind as a hint), **Shot** (ammunition, reticle, sight, zero, range and step, angle, azimuth, wind; the advanced line when any is set). **Result** returns to screen 1 |
| 3 | Shot | `Shot.dc.html` | Ammunition and reticle (chosen from Data's lists). Grouped basic fields — sight and zero, shot, wind — each a value with its unit switch. Under the wind, Open-Meteo's wind with **Use**; under the azimuth, the position it came from and **Compass** (true north, the declination shown). **Advanced**, closed, its header listing what is set (`cant 2° · V-clicks +4`); open, those rows are tinted; **+ Wind zone**. **Clear shot** at the bottom (D-020) |

### 2.2 Full screen (1440×900)

| # | Screen | File | Contents |
|---|---|---|---|
| 1 | Setup and result | `Desk.dc.html` | Top bar: the app's name, **Data**, **Settings**. Left, 340 px: the Position, Weather and Shot cards (the shot's fields in two columns, the advanced line, **Edit shot**, **Clear**). Right: one result view at a time, by tabs **Table · Trajectory · Reticle**, arrows and the ← → keys |
| 1a | Table | `Desk.dc.html` | Eight columns: range; drop, angular and linear; windage, angular and linear; velocity; energy; time |
| 1b | Trajectory | `Desk.dc.html` | Left a panel: **Plot** — drop, windage, velocity, Mach, energy; **Units** — angular or linear, for drop and windage; **Drop measured** — over the line of sight, or over the muzzle level with the line of sight drawn dashed (linear drop). The chart marks each row's point; hover or tap shows that row |
| 1c | Reticle | `Desk.dc.html` | The reticle large, a short note on the BDC labels beside it |

---

## 3. Visual language

- **Look**: a range card — high contrast on a light ground, readable outdoors; numbers in tabular
  figures; no decoration.
- **Colours**: ground `#F6F6F3`, surfaces `#FFFFFF` with `#D6D6D0` borders, ink `#16181D`,
  secondary text `#3F444E`; bars `#16181D`. One accent, burnt orange `#B0400B` — the units that
  switch, the current view, the chart's line, the Result button. Advanced values set: `#FCEBDD`
  with `#7A2C06` text. A hint from outside (Open-Meteo): `#E7EEF7` with `#1F3B5C`. Destructive
  (Clear): `#8A1F11` text. Every text colour passes 4.5:1 on its ground.
- **Type**: Inter; table rows 17 px on the phone, 16 px on the full screen; labels 13–15 px;
  section captions 12 px capitals.
- **Touch**: targets at least 44 px; table rows 44 px.
- **Icons**: inline stroke SVG; no emoji.

---

## 4. Not sketched yet

- Position — choose one or none; its editor (coordinates, altitude, direction of fire,
  declination; the phone's buttons for them).
- Weather — its editor; fetch from Open-Meteo, by hand, the 12-hour clearing.
- Data — the three lists; the ammunition's form with its `.drg`; uploads, refusals, duplicates.
- Settings; the menu.
- Messages: the library's errors (`PRODUCT.md` §5), the warnings (incomplete ammunition, magnetic
  azimuth, a reticle not in the list).
- The full screen's editors (Shot, Position, Weather): a dialog over the result, or the left
  column turning into the form.
