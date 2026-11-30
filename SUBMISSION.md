# Submission Notes — Watts for Supper: Rugby Match Night

## The 30-Second Explainer

I built a short browser game where you act as the power-grid operator for a small South African Karoo town powered entirely by solar panels, wind turbines, and a giant battery. Your shift runs from 7 a.m. to 10 p.m. During the sunny afternoon, you save extra electricity in the battery so that when everyone turns on their stoves and TVs for the big evening rugby match—just as the sun sets and the wind dies—you can keep the lights on and avoid a blackout.

## One Honest Check

Rather than trusting the AI's numbers blindly, I audited the full 16-hour MW-to-MWh energy balance across `src/data/gameData.ts` and verified `src/engine/gridMath.ts` with a test script:

- Starting at `60 MWh`, the morning rush (`07:00`–`08:00`) drains `45 MWh` (`-25`, `-20`), leaving `15 MWh` before solar ramps up.
- Midday charging (`10:00`–`15:00`) adds `185 MWh` (`+25, +40, +30, +45, +30, +15`), hitting the `200 MWh` battery cap right at `15:00` even with the `12:00` *Passing Cloud Cover* event.
- Evening peak (`17:00`–`21:00`) drains `180 MWh` (`-10, -50, -55, -50, -15`), finishing `22:00` with **`20 MWh` remaining**—confirming the game is tight, realistic, and winnable without hidden dead-ends, while testing `CHARGE`, `SWITCH`, and dry-battery blackout edge cases.

---

## Your AI Journey (Complete before emailing)

- **Three favourite prompts and what each gave you:**
  - 1. *...*
  - 2. *...*
  - 3. *...*
- **One moment the AI surprised or impressed you:**
  - *...*
- **One moment it got something wrong, and how you spotted it:**
  - *...*
- **What you added that the AI could not:**
  - *...*
