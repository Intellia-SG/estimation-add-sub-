// src/utils/narration.js
//
// Semantic helper functions wrap narration text with an ElevenLabs
// "style" tag. Every string here MUST exactly match the on-screen
// text shown in UI components (1:1 parity) and the `phrases` array
// in scripts/generate_audio.js, so audioMap.js lookups succeed.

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

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's explore addition, subtraction, and estimation!")];
}

// ─── WONDER ──────────────────────────────────────────────────────────────
// Narrates the EXACT question + subtext shown on screen (built from the
// WONDER_QUESTIONS entry itself) so audio/visual text can never drift apart.
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${wonder.question}`),
    think(wonder.subtext),
  ];
}

// ─── STORY — "Zara & Kabir's Bake Sale Estimation" ────────────────────────
export const storyNarrations = {
  estimation: [
    say("Zara baked 48 cupcakes for the school bake sale, and Kabir brought 37 more cookies for the table. Before they count everything exactly, Zara wonders... about how many treats do they have in all?"),
    say("Ollie the owl swooped in with a trick: round each number to the nearest ten before adding! 48 rounds to 50, and 37 rounds to 40. Now the addition is easy. 50 plus 40 equals 90 — that's the estimate!"),
    say("Round the numbers, add or subtract the rounded ones, and you get an estimate — a quick, reasonable answer! Then solve the exact problem and check it's close to your estimate. Round, estimate, solve, check!"),
    celebrate("Zara and Kabir were amazed — estimating first helped them catch mistakes and solve problems faster. Estimation — here we come! Your turn now!"),
  ],
};

// ─── SIMULATE ────────────────────────────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [say("Station one — Round and Estimate! Tap each card to round it to the nearest ten, then add the rounded numbers to find the estimate. Let's go!")],
  [say("Station two — Number Line Estimator! Look at the estimation bond. Find the missing number to complete the fact. Look carefully!")],
  [say("Final station — Estimate Sentence! You will see a rounded equation with one blank. Use the number pad to fill it in. You've got this!")],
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
