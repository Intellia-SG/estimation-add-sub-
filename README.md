# Addition & Subtraction — Estimate Before You Solve

Interactive Grade 4 Math module teaching students to **round numbers and
estimate before solving addition and subtraction problems**, then check
their exact answer against the estimate.

Built with the same architecture, styling, and 5-phase learning flow as the
Grade 2 "Multiplication Using Equal Groups" module: **Wonder → Story →
Simulate → Play → Reflect**.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
```

## What's inside

- **Wonder** — 5 curiosity-hook questions about estimation.
- **Story** — "Zara & Kabir's Bake Sale Estimation", a 4-slide story
  introducing Round → Estimate → Solve → Check, narrated by Ollie the owl.
- **Simulate** — 3 hands-on stations:
  1. **Round & Estimate** — tap cards to round two numbers, then pick the estimate.
  2. **Number Line Estimator** — find the missing number in an estimation bond.
  3. **Estimate Sentence** — fill in the blank of a rounded equation with the number pad.
- **Play** — 100 procedurally-generated questions (10 types × 10 difficulty
  tiers) spread across 10 themed worlds, each with 4 modes (Guided,
  Independent, Timed, Boss Battle).
- **Reflect** — recap quiz, key takeaways, and a confidence check-in.

## Story artwork

Slide images live in `src/assets/story/1.png` … `4.png` and are currently
**placeholders** — replace them with your own generated artwork at the
same file names.

**Recommended size: 1600 × 420 px, landscape** (this is the exact spec the
reference module itself documents in the same folder). The container
displays images with `object-fit: cover`, so anything close to this
~3.8:1 landscape ratio will crop cleanly; keep the main subject centered.

Suggested scenes (see `src/assets/story/README.md` for details):
1. Zara & Kabir setting up the bake sale table
2. Ollie the owl showing the "round first" trick
3. The Round → Estimate → Solve → Check secret revealed
4. Zara & Kabir celebrating, ready to practice

If an image file is missing, the app gracefully shows an "Image coming
soon" placeholder instead of crashing.

## Audio narration

No pre-generated audio is bundled with this module (`src/utils/audioMap.js`
is empty). Narration calls simply no-op silently until you generate audio.

To generate narration audio:
1. Add `VITE_ELEVENLABS_API_KEY=...` to a `.env.local` file.
2. Run `npm run generate-audio`.
3. Run `npm run clean-audio` any time to remove orphaned audio files.

## Large-text / accessibility notes

Font sizes and tap targets are intentionally larger in the **Simulate**
and **Play** (games) phases for readability and easier navigation on
touch devices. The Story, Wonder, Reflect, and Intro screens keep the
reference module's original type scale. This is implemented via a single
`.game-scale` marker class (see the "LARGE-FONT / EASY-NAVIGATION
OVERRIDES" section at the bottom of `src/styles/globals.css`) — adjust the
sizes there if you want to tune it further.

## Architecture

Same structure as the reference module:

```
src/
  config/          — characters, worlds/badges/modes, audio settings
  core/
    questions/      — procedural question bank + session/scoring helpers
    audio/          — narration hook
    hooks/          — keyboard & viewport helpers
  components/       — shared UI (buttons, diagrams, HUD, number pad, ...)
  features/
    wonder/  story/  simulate/  play/  reflect/
  styles/          — design tokens + global CSS (theme-able)
```
