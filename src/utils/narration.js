// src/utils/narration.js
// Semantic narration helpers aligned with Wonder, Story (A, B, C),
// Simulate (Stations A, B, C), and Play phases.

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export {
  VOICE_SETTINGS,
  VOICE_ID,
  VOICE_MODEL,
} from '../config/audio.config.js';

export function introNarration() {
  return [cheer("Let's explore addition, subtraction, and estimation!")];
}

export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${wonder.question}`),
    think(wonder.subtext),
  ];
}

// ─── STORY — 3 Sections (A, B, C) ────────────────────────────────────────
export const storyNarrations = {
  estimation: [
    say("Zara baked 48 cupcakes for the school bake sale, and Kabir brought 37 more cookies for the table. Before they count everything exactly, Zara wonders... about how many treats do they have in all?"),
    say("Ollie the owl swooped in with a trick: round each number to the nearest ten before subtracting! 83 rounds to 80, and 29 rounds to 30. 80 minus 30 equals 50!"),
    celebrate("Round the numbers, add or subtract the rounded ones, and you get an estimate — a quick, reasonable answer! Then solve the exact problem and check it's close to your estimate. Round, estimate, solve, check!"),
  ],
};

// ─── SIMULATE — 3 Stations (A, B, C) ─────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [say("Station A — Bake Sale Counter! Click two treat trays on the bake sale image, round each to the nearest ten, and estimate the total!")],
  [say("Station B — Fair Booth Leftovers! Select an item from the booth shelf, round the start and sold amounts, and spot any math mistake!")],
  [say("Station C — Book Drive Planner! Pick two book crates, round to the nearest hundred, and check which exact answer makes sense!")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

// ─── PLAY ─────────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! You've got it!"),
  cheer("Brilliant! Keep going!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember to round first, then add or subtract."),
  think("Almost! Check your rounding and try again."),
];

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Estimation Master trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Golden Estimation Trophy is yours!")];
}
