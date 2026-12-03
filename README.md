# Watts for Supper: Rugby Match Night

A clean-energy microgrid management game built with React, TypeScript, and Tailwind CSS for the **NOA Graduate Technology Analyst (Software Engineering)** creative challenge.

You play as the grid operator for Springbok Town, a fictional South African town running on 100% clean energy (Solar PV, Wind, and a 200 MWh Battery Bank). Keep the lights on from **07:00 to 22:00**—especially when the big rugby match kicks off at **18:00**, right as the sun sets and the wind drops.

**Live Demo:** https://noa-game.rudolfthan.co.za/

![alt text](image.png)

## How to Play

- Each in-game hour runs for **10 real-world seconds** (use **Pause / Play** or `Space` at any time).
- Watch **Town Demand**, **Solar**, **Wind**, and surprise grid events in the top banner.
- Switch between three dispatch modes (click or press `1`, `2`, `3`):
  1. **CHARGE (`1`)**: Stores surplus clean energy (`solar + wind - demand > 0`) in the battery (capped at `200 MWh`). *Blackout if left on during a deficit.*
  2. **DIRECT (`2`)**: Holds the battery at `0 MW` and runs the town directly on Solar + Wind. *Blackout if renewables fall below demand.*
  3. **SUPPLY (`3`)**: Discharges the battery to cover any renewable deficit. *Blackout if the battery hits `0 MWh` while a deficit remains.*

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173/`).

### Production Build

```bash
npm run build
```

## Grid Math & Code Architecture

Because each turn represents 1 hour, `1 MW` flowing for 1 hour equals `1 MWh` of battery energy:

```text
renewableSupply = solar + wind
netBalance      = renewableSupply - demand
```

The codebase is intentionally modular for an easy walkthrough:

- `src/types.ts` — Core TypeScript interfaces (`GridMode`, `HourlySlot`, `HourEvaluation`).
- `src/data/gameData.ts` — Constants (`60 MWh` start, `200 MWh` max, `10s` per hour) and the 16-hour Springbok schedule with 3 events (*Passing Cloud Cover*, *Springbok Wind Gust*, *Halftime Kettle Rush*).
- `src/engine/gridMath.ts` — Pure functions (`calculateGridBalance`, `evaluateHour`, `getBatteryPercent`, `getVillagePowerStatus`).
- `src/components/` — Focused UI modules: `TopBar.tsx`, `GridDiagram.tsx` (animated SVG schematic), `ControlPanel.tsx`, `MetricBar.tsx`, `StartModal.tsx`, and `EndModal.tsx`.
- `src/App.tsx` — Game loop timer, keyboard shortcuts, and state transitions.





The Story 
Sketch to Live Demo
One Honest Check
My AI Journey
Q&A