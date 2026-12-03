# Watts for Supper: Rugby Match Night — 10-Slide Speaker Script

**Format:** 10 Minimalist Slides + Live Demo + 3-File Code Walkthrough  
**Presentation Principle:** Every slide carries only a visual anchor or 2–5 word cue so the panel listens to *you* instead of reading paragraphs (with Slide 3 holding the exact 30-second explainer).  
**Target Time:** 10–11 minutes (leaving 3–5 minutes for Q&A)

---

## Slide 1 — Watts for Supper (0.5 min)
**On Slide:** `Watts for Supper` · `Rugby Match Night · Springbok Town` · `NOA Graduate Technology Analyst · Software Engineering`  
**Say:**
> "Hi everyone. Today I'm walking you through *Watts for Supper*—a clean-energy grid control game I built for the Software Engineering challenge."

---

## Slide 2 — Saturday, 18:00. (1 min)
**On Slide:** `Sun sets.` · `Wind dies.` · `Rugby kicks off.` · `Can Springbok Town stay lit?`  
**Say:**
> "Picture a Saturday evening in South Africa. It's 18:00, the big rugby match is about to kick off, and everyone switches on stoves and TVs—at the exact moment the sun sets and the wind drops. Most people never think about what happens behind the wall socket in that moment. That's the story behind this game, and it's the exact balancing act NOA's tech team solves."

---

## Slide 3 — The 30-Second Explainer (0.5 min)
**On Slide (Exact Verbatim Quote — 85 words):**
> "I built a short browser game where you act as the power-grid operator for Springbok Town, a small South African town powered entirely by solar panels, wind turbines, and a giant battery. Your shift runs from 7 a.m. to 10 p.m. During the sunny afternoon, you save extra electricity in the battery so that when everyone turns on their stoves and TVs for the big evening rugby match—just as the sun sets and the wind dies—you can keep the lights on and avoid a blackout."

**Say:**
> "That's the whole idea in plain English—zero jargon, anyone can grasp the stakes in 30 seconds."

---

## Slide 4 — Three Sources. One Town. (0.5 min)
**On Slide:** `Solar PV · 75 MW peak` · `Wind Farm · 25 MW peak` · `Battery Bank · 200 MWh`  
**Say:**
> "Springbok Town runs 100% on three clean assets: solar peaking at 75 MW midday, wind peaking at 25 MW, and a 200 MWh battery bank. Your job is coordinating all three."

---

## Slide 5 — From iPad Sketch to SCADA UI (0.5 min)
**On Slide:** Hand-drawn iPad wireframe sketch  
**Say:**
> "Before generating any code, I sketched the dashboard layout on my iPad—solar and wind on the left, battery in the centre, Springbok Town on the right, controls on the far right, and four metric cards at the bottom—and chose a dark SCADA control-room look."

---

## Slide 6 — The Game UI: Springbok Town (0.5 min)
**On Slide:** Full game dashboard screenshot  
**Say:**
> "And this is how that sketch came to life in React and SVG—so before I start the clock, you can see the whole control room at a glance."

---

## Slide 7 — Live Demo: Springbok Town (2.5 min)
**On Slide:** `1 · CHARGE` · `2 · DIRECT` · `3 · SUPPLY` · `07:00 → 22:00 · 10s / hour`  
**Say (while playing live at `http://localhost:5173/`):**
> "Let's run a live shift. At 07:00 Morning Rush, demand is 50 MW and renewables only give 25 MW, so I press `3` (`SUPPLY`)—orange energy flows from the battery to keep the town lit. By 10:00, midday solar surges past demand, so I press `1` (`CHARGE`) to bank every spare megawatt-hour before kickoff. If you forget and leave `CHARGE` or `DIRECT` on during a deficit, the grid goes offline immediately."

---

## Slide 8 — Real Grids Aren't Predictable (1 min)
**On Slide:** `12:00 · Cloud Cover (-20 MW Solar)` · `17:00 · Springbok Wind Gust (+15 MW Wind)` · `20:00 · Halftime Kettle Rush (+10 MW Demand)`  
**Say:**
> "Just like a real grid, the shift throws three curveballs at you—passing clouds at noon, a helpful sunset wind gust at five, and the classic halftime kettle spike at eight."

---

## Slide 9 — One Honest Check (1.5 min)
**On Slide:** `1 MW × 1 hr = 1 MWh` · `60 → 15 → 200 → 20 MWh` · `Verified by script`  
**Say:**
> "To follow the 'keep it real enough' rule, I didn't trust the AI's numbers on faith—I audited all 16 hours and wrote a verification script. Starting at 60 MWh, morning rush drops you to 15 MWh. Midday banks 185 MWh to hit the 200 MWh cap at 15:00, and the windless rugby night burns 180 MWh—leaving 20 MWh at 22:00. Tight, realistic, and provably winnable."

---

## Slide 10 — Built to Explain in 10 Minutes (1.5 min)
**On Slide:** `gameData.ts · Schedule & Events` · `gridMath.ts · Pure Math` · `App.tsx · Loop & SVG Grid`  
**Say (open these 3 files in VS Code):**
> "I kept the code lean and modular—just React, TypeScript, and Tailwind. `gameData.ts` holds the 16-hour schedule, `gridMath.ts` holds pure side-effect-free math functions so we can test them without the UI, and `App.tsx` runs the 50ms tick loop driving the animated SVG schematic."

---

## Slide 11 — AI as a Creative Partner (1 min)
**On Slide:** `Build · React + SVG` · `Check · 16h Script` · `Design · iPad Sketch → SCADA UI` · `Present · Story & Deck` · `3 Key Prompts: Clean Architecture · Less "AI" UI · Brief & Spoiler Audit`  
**Say:**
> "I used AI in four distinct ways: building the React/SVG app, checking the 16-hour math via script, turning my iPad sketch into a SCADA UI, and structuring this deck."

---

## Slide 12 — Partner, Not Autopilot (1 min)
**On Slide:** `Cut spoiler dispatch hints` · `Drew UI on iPad & chose SCADA style` · `Kept copy respectful & fictional` · `Springbok Town · 100% Clean Energy`  
**Say:**
> "Where AI gave me speed, my own judgement made it good. I sketched the dashboard on my iPad first and chose the SCADA control-room look, cut the spoiler hints that gave away the right button, kept the copy respectful and fictional in Springbok Town, and verified the physics myself. Thank you—happy to take questions!"

---

## Likely Interview Q&A Prep

1. **"What would you add if you had another week?"**
   - *"I'd plug in real South African solar/wind irradiance profiles, add wholesale electricity pricing / trading decisions (matching what NOA does when matching clean generation with commercial customers), and include a 1x/2x speed toggle plus a post-shift replay chart."*
2. **"Walk me through what happens in code when an hour finishes."**
   - *"In `src/App.tsx`, a `useEffect` watches `elapsedMs`. Once it hits `10_000 ms`, it calls `evaluateHour(mode, batteryMWh, currentSlot)` in `src/engine/gridMath.ts`. That pure function checks `netBalance = solar + wind - demand` against the selected mode (`CHARGE`, `DIRECT`, `SUPPLY`), returns the next battery MWh or a `blackoutReason`, and updates React state accordingly."*
3. **"Why separate `gridMath.ts` from React components?"**
   - *"Because grid rules shouldn't be tangled into UI state. Keeping `evaluateHour` pure meant I could run an automated Node check across all 16 hours and edge cases in one second without touching the browser."*
