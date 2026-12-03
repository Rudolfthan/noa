# Submission Notes — Watts for Supper: Rugby Match Night

## The 30-Second Explainer

I built a short browser game where you act as the power-grid operator for Springbok Town, a small South African town powered entirely by solar panels, wind turbines, and a giant battery. Your shift runs from 7 a.m. to 10 p.m. During the sunny afternoon, you save extra electricity in the battery so that when everyone turns on their stoves and TVs for the big evening rugby match—just as the sun sets and the wind dies—you can keep the lights on and avoid a blackout.

## One Honest Check

Rather than trusting the AI's numbers blindly, I audited the full 16-hour MW-to-MWh energy balance across `src/data/gameData.ts` and verified `src/engine/gridMath.ts` with a test script:

- Starting at `60 MWh`, the morning rush (`07:00`–`08:00`) drains `45 MWh` (`-25`, `-20`), leaving `15 MWh` before solar ramps up.
- Midday charging (`10:00`–`15:00`) adds `185 MWh` (`+25, +40, +30, +45, +30, +15`), hitting the `200 MWh` battery cap right at `15:00` even with the `12:00` *Passing Cloud Cover* event.
- Evening peak (`17:00`–`21:00`) drains `180 MWh` (`-10, -50, -55, -50, -15`), finishing `22:00` with **`20 MWh` remaining**—confirming the game is tight, realistic, and winnable without hidden dead-ends, while testing `CHARGE`, `DIRECT`, and dry-battery blackout edge cases.

---

## Your AI Journey

- **Three favourite prompts and what each gave me:**
  - **1.** *Detailed architecture + clean-math spec prompt* → gave me a clean, modular React + TypeScript + Tailwind game with separated data (`gameData.ts`) and pure logic (`gridMath.ts`).
  - **2.** *"How can we make this look less AI generated site?"* → transformed generic Tailwind slate cards into a cohesive dark charcoal SCADA console (`#0D0F12` / `#15181E`), `IBM Plex` typography, and two restrained accents (`#00C2A8` teal and `#F59E0B` amber).
  - **3.** *"Anything to make the game very simple? or anything to add or remove according to the document?"* → spotted that the UI was giving away the right button (`"Safe to CHARGE"`) and helped strip out spoilers so players actually make the decisions.
- **One moment the AI surprised or impressed me:**
  - Generating the custom animated SVG microgrid in `GridDiagram.tsx` cleanly in one pass—with turbine spin speed scaling dynamically to wind MW, a proportional 3×3 battery bank, lit town windows, and directional dashed power lines—without bloated chart/animation dependencies.
- **One moment it got something wrong, and how you spotted it:**
  - Version 1 included spoiler dispatch hints (`"Safe to CHARGE"` / `"Requires SUPPLY"`), looked like generic Tailwind card soup, and used `"Stage 6"` blackout wording. I spotted these by playtesting the UI and checking against the NOA brief's *"keep it respectful"* and real-world judgement rules, then had them removed and redesigned.
- **What I added that the AI could not:**
  - I hand-drew the initial dashboard wireframe on my iPad first, chose the clean-tech SCADA UI aesthetic, created the South African **Springbok Town** Rugby Match Night concept, removed spoiler dispatch hints, and audited the 16-hour MW/MWh energy balance end-to-end.
