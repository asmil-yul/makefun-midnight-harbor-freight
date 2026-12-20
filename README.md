# makefun-midnight-harbor-freight

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/asmil-yul/makefun-midnight-harbor-freight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/asmil-yul/makefun-midnight-harbor-freight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

## Midnight Harbor Freight — Seaplane Contracts over the Neon Docks

An original, complete desktop browser flight game in a single self-contained
HTML file. You fly night freight contracts in a seaplane over a neon harbor:
thread glowing checkpoint rings between dock cranes, drop parachute cargo
crates onto ship decks, ride the gusts, then land on the lit pier runway —
or splash down on the harbor and take off again.

No network, no external assets, no build step. Canvas 2D with a custom 3D
projection over a procedural harbor (water, docks, warehouses, a lit city
skyline, container ships, cranes, islands and a rotating lighthouse beam),
plus original WebAudio engine and chime sounds.

## Depth

- **3 seaplanes** with different speed / turn / hull / fuel / spare-crate
  stats and liveries: Puddle Jumper (nimble), Harbor Gull (balanced),
  Iron Pelican (heavy lifter).
- **6 contracts (sorties)** with rising ring counts (4–10), cargo drops
  (1–4), wind strength (0.15–1.35), time targets and pay:
  First Tide Run, Lantern Lane, Crane Alley Dash, Foghorn Circuit,
  Neon Regatta Rush, The Midnight Manifest.
- **Cargo-drop system**: limited crates, parachute physics, bullseye /
  delivered / missed scoring against the glowing deck circles.
- **Combo multiplier up to x8** from dead-centre rings, bullseye drops,
  crane near-misses and barrel rolls; a **reputation meter** that decays —
  keep the dock crews impressed.
- **Wind gusts**, stall warning, **hull damage** from crane clips and hard
  impacts, **fuel** drain with throttle and boost, water landings.
- **Medals** (gold / silver / bronze) from score, time and hull, and a
  **career log** of finished contracts saved in `localStorage`.
- Title screen with seaplane + contract select, pause, win (medal) and
  crash screens, chase and cockpit cameras with lit gauges, harbor chart
  minimap, compass tape and big ALTITUDE / SPEED / HEADING instruments.

## Controls

| Input | Action |
|---|---|
| ↑ / ↓ or W / S | Pitch |
| ← / → or A / D | Bank and turn |
| Shift / Ctrl | Throttle up / down |
| Space | Boost (burns extra fuel) |
| X or B | Drop cargo crate |
| Q / E | Barrel roll left / right |
| C | Chase / cockpit camera |
| Mouse drag | Steer |
| Mouse wheel | Throttle |
| P or Esc | Pause |
| R | Restart contract |
| M | Mute |
| 1 / 2 / 3, arrows, Enter | Seaplane, contract, start (title screen) |

## How to play

Pick a seaplane and a contract, then follow the gold pillar: thread each
ring, and when the objective is a drop zone, press X over the ship so the
crate parachutes onto the deck circles. Tricks, near misses and bullseyes
raise your combo and reputation. Watch fuel, hull and the stall warning.
After the last objective, land gently and aligned on the lit pier runway.
Landing early (or splashing down on the water) lets you throttle up and
take off again.

## Run

Open `index.html` (or `game/index.html` — they are identical) in a desktop
browser, or serve locally:

```sh
SERVE=1 node main.ts   # http://127.0.0.1:8142/
```

Screenshot/demo states: append `#title`, `#flight`, `#cockpit`, `#drop`
or `#win` to the URL to render that state immediately.

## Tests

```sh
node tests/check.mjs
```

Static checks: required files exist, root and game pages are identical, no
external references, demo states and HUD labels present, 3 seaplanes and
6 contracts in code, screenshots within caps.

## License

MIT — see `LICENSE`. All code, art (drawn in canvas) and audio
(synthesised with WebAudio) are original.
