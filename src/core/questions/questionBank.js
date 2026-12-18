// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Topic: Addition & Subtraction — Estimate Before You Solve (Grade 4)
import { BADGES } from '../../config/worlds.config.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// ── Core rounding helper — "round half up", the convention taught in school ──
function roundToNearest(n, place) {
  return Math.round(n / place) * place;
}

// ── Number-pair generator: two numbers + their rounding + estimate + exact ──
function genPair(diff, op) {
  let place, numA, numB;
  if (diff === 1) {
    place = 10;
    numA = randInt(11, 89);
    numB = randInt(11, 89);
  } else if (diff === 2) {
    place = Math.random() < 0.5 ? 10 : 100;
    if (place === 10) { numA = randInt(15, 495); numB = randInt(15, 495); }
    else { numA = randInt(105, 495); numB = randInt(105, 495); }
  } else {
    place = Math.random() < 0.5 ? 100 : 1000;
    if (place === 100) { numA = randInt(105, 4995); numB = randInt(105, 4995); }
    else { numA = randInt(1050, 8995); numB = randInt(1050, 8995); }
  }
  if (op === '-') {
    if (numA < numB) [numA, numB] = [numB, numA];
    if (numA === numB) numA += place;
  }
  const roundedA = roundToNearest(numA, place);
  const roundedB = roundToNearest(numB, place);
  const estimate = op === '+' ? roundedA + roundedB : Math.abs(roundedA - roundedB);
  const exact = op === '+' ? numA + numB : numA - numB;
  return { numA, numB, place, roundedA, roundedB, estimate, exact, op };
}

// ── Extension-size pair generator (bigger numbers, for larger_estimates) ──
function genLargePair(diff, op) {
  let place, numA, numB;
  if (diff === 1) { place = 100; numA = randInt(105, 1995); numB = randInt(105, 1995); }
  else if (diff === 2) {
    place = Math.random() < 0.5 ? 100 : 1000;
    if (place === 100) { numA = randInt(105, 4995); numB = randInt(105, 4995); }
    else { numA = randInt(1050, 9995); numB = randInt(1050, 9995); }
  } else {
    place = 1000;
    numA = randInt(1050, 9950);
    numB = randInt(1050, 9950);
  }
  if (op === '-') {
    if (numA < numB) [numA, numB] = [numB, numA];
    if (numA === numB) numA += place;
  }
  const roundedA = roundToNearest(numA, place);
  const roundedB = roundToNearest(numB, place);
  const estimate = op === '+' ? roundedA + roundedB : Math.abs(roundedA - roundedB);
  const exact = op === '+' ? numA + numB : numA - numB;
  return { numA, numB, place, roundedA, roundedB, estimate, exact, op };
}

// ── Single-number generator (for round-to-nearest / bracket questions) ──
function genSingle(diff) {
  let place, n;
  if (diff === 1) { place = 10; n = randInt(11, 89); }
  else if (diff === 2) {
    place = Math.random() < 0.5 ? 10 : 100;
    n = place === 10 ? randInt(15, 495) : randInt(105, 995);
  } else {
    place = Math.random() < 0.5 ? 100 : 1000;
    n = place === 100 ? randInt(105, 4995) : randInt(1050, 9995);
  }
  const lower = Math.floor(n / place) * place;
  const upper = lower + place;
  const rounded = roundToNearest(n, place);
  return { n, place, lower, upper, rounded };
}

// ── Distractor generators ──────────────────────────────────────────────────

// Generic small-offset distractors (for EXACT answers, which aren't
// necessarily round numbers).
function generateDistractors(correct, min, max) {
  const opts = new Set([correct]);
  const offsets = [1, 2, 3, -1, -2, -3, 5, -5];
  const shuffled = shuffleArray(offsets);
  for (const off of shuffled) {
    if (opts.size >= 4) break;
    const candidate = correct + off;
    if (candidate >= min && candidate <= max) opts.add(candidate);
  }
  while (opts.size < 4) opts.add(randInt(min, Math.max(max, correct + 6)));
  return shuffleArray([...opts]);
}

// Round-multiple distractors (for ESTIMATE / ROUNDED answers — every
// option must itself be a clean multiple of `place` so a child can't
// eliminate wrong answers just by spotting an "un-rounded" number).
function generateRoundOptions(correct, place, min = 0, max = 999999) {
  const opts = new Set([correct]);
  const multipliers = shuffleArray([1, -1, 2, -2, 3, -3]);
  for (const m of multipliers) {
    if (opts.size >= 4) break;
    const c = correct + m * place;
    if (c >= min && c <= max) opts.add(c);
  }
  while (opts.size < 4) {
    const c = Math.max(min, correct + (randInt(-4, 4)) * place);
    opts.add(c);
  }
  return shuffleArray([...opts]);
}

// Number-line choice distractors — correct value plus its two bracket
// neighbours plus one further multiple of `place`.
function generateRoundingChoices(rounded, place, lower, upper) {
  const opts = new Set([rounded, lower, upper]);
  const extras = [lower - place, upper + place, lower + place, upper - place];
  for (const c of extras) {
    if (opts.size >= 4) break;
    if (c >= 0) opts.add(c);
  }
  let guard = 0;
  while (opts.size < 4 && guard < 20) { opts.add(Math.max(0, upper + place * (opts.size + guard))); guard++; }
  return shuffleArray([...opts]).slice(0, 4);
}

// Bracket-string distractors for the "which pair of tens/hundreds" match type.
function generateBracketOptions(lower, upper, place) {
  const correct = `${lower}-${upper}`;
  const opts = new Set([correct]);
  const deltas = shuffleArray([place, -place, 2 * place, -2 * place, 3 * place]);
  for (const d of deltas) {
    if (opts.size >= 4) break;
    const lo = lower + d, hi = upper + d;
    if (lo >= 0) opts.add(`${lo}-${hi}`);
  }
  let guard = 1;
  while (opts.size < 4) {
    const lo = Math.max(0, lower + place * guard);
    opts.add(`${lo}-${lo + place}`);
    guard++;
  }
  return shuffleArray([...opts]).slice(0, 4);
}

// Build options for "which number rounds to R" (reverse rounding, excluding R itself).
function buildFindOriginalOptions(R, P) {
  const half = Math.floor(P / 2);
  const valid = [];
  const lo = Math.max(1, R - half);
  const hi = R + half - 1;
  // Sample up to 60 candidates so P=1000 is instant
  for (let i = 0; i < 60; i++) {
    const n = randInt(lo, hi);
    if (n !== R && roundToNearest(n, P) === R) {
      valid.push(n);
    }
  }
  const correct = valid.length ? pick(valid) : R + Math.max(1, Math.floor(P / 10));
  const invalidSet = new Set();
  let tries = 0;
  while (invalidSet.size < 3 && tries < 80) {
    tries++;
    const delta = pick([-1, 1]) * randInt(half, P + half);
    const n = Math.max(1, R + delta);
    if (roundToNearest(n, P) !== R && n !== correct) {
      invalidSet.add(n);
    }
  }
  while (invalidSet.size < 3) {
    invalidSet.add(R + P * (invalidSet.size + 1));
  }
  return { correct, options: shuffleArray([correct, ...invalidSet]) };
}

// ── Word-problem flavour text ──────────────────────────────────────────────
const names = ['Zara', 'Kabir', 'Maya', 'Noah', 'Priya', 'Leo', 'Aisha', 'Sam', 'Ivy', 'Omar'];
const femaleNames = ['Zara', 'Maya', 'Priya', 'Aisha', 'Ivy'];
function pronoun(name) { return femaleNames.includes(name) ? 'she' : 'he'; }

const contexts = [
  { noun: 'stickers', emoji: '✨' },
  { noun: 'marbles', emoji: '🔵' },
  { noun: 'baseball cards', emoji: '⚾' },
  { noun: 'raffle tickets', emoji: '🎟️' },
  { noun: 'jellybeans', emoji: '🍬' },
  { noun: 'seashells', emoji: '🐚' },
  { noun: 'trophy points', emoji: '🏆' },
];

// ═══════════════════════════════════════════════════════════════════
// Q1: Estimation bond diagram — find the missing part or estimate
// ═══════════════════════════════════════════════════════════════════
function genQ1(id, diff) {
  const p = genPair(diff, '+');
  const missing = pick(['estimate', 'roundedA', 'roundedB']);
  const correct = p[missing];
  const bound = correct < 200 ? 300 : correct < 2000 ? correct * 2 : correct * 1.5;
  return {
    id, type: 'round_bond_diagram', world: 0, difficulty: diff,
    numA: p.numA, numB: p.numB, place: p.place,
    roundedA: p.roundedA, roundedB: p.roundedB, estimate: p.estimate,
    missingSlot: missing,
    questionText: `Round ${p.numA} and ${p.numB} to the nearest ${p.place}. Find the missing number in the estimation bond!`,
    visual: 'diagram',
    hint1: `${p.numA} rounds to ${p.roundedA}. ${p.numB} rounds to ${p.roundedB}.`,
    hint2: missing === 'estimate'
      ? `Add the rounded numbers: ${p.roundedA} + ${p.roundedB}.`
      : `Use the estimate (${p.estimate}) and the other rounded part to find this one.`,
    explanation: `${p.numA} → ${p.roundedA}, and ${p.numB} → ${p.roundedB}. ${p.roundedA} + ${p.roundedB} = ${p.estimate}.`,
    options: generateRoundOptions(correct, p.place, 0, Math.ceil(bound)),
    correctAnswer: correct,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q2: Estimate sentence — fill in the blank (rounded numbers)
// ═══════════════════════════════════════════════════════════════════
function genQ2(id, diff) {
  const op = Math.random() > 0.5 ? '+' : '-';
  const p = genPair(diff, op);
  const missing = pick(['estimate', 'roundedA', 'roundedB']);
  const correct = p[missing];
  const bound = correct < 200 ? 300 : correct < 2000 ? correct * 2 : correct * 1.5;
  let questionText;
  if (missing === 'estimate') questionText = `${p.roundedA} ${p.op} ${p.roundedB} = ___`;
  else if (missing === 'roundedA') questionText = `___ ${p.op} ${p.roundedB} = ${p.estimate}`;
  else questionText = `${p.roundedA} ${p.op} ___ = ${p.estimate}`;
  return {
    id, type: 'estimate_sentence_blank', world: 0, difficulty: diff,
    numA: p.numA, numB: p.numB, place: p.place, op: p.op,
    roundedA: p.roundedA, roundedB: p.roundedB, estimate: p.estimate,
    missingSlot: missing,
    questionText,
    visual: 'sentence',
    hint1: `Think about what rounded number completes the equation.`,
    hint2: `Try counting by ${p.place}s until the equation balances.`,
    explanation: `${p.roundedA} ${p.op} ${p.roundedB} = ${p.estimate}.`,
    options: generateRoundOptions(correct, p.place, 0, Math.ceil(bound)),
    correctAnswer: correct,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q3: Round to the nearest ten/hundred/thousand — number line
// ═══════════════════════════════════════════════════════════════════
function genQ3(id, diff) {
  const s = genSingle(diff);
  return {
    id, type: 'round_number_line', world: 0, difficulty: diff,
    lineValue: s.n, lineLower: s.lower, lineUpper: s.upper, place: s.place,
    missingSlot: 'none',
    questionText: `Round ${s.n} to the nearest ${s.place}.`,
    visual: 'numberline',
    hint1: `${s.n} is between ${s.lower} and ${s.upper}.`,
    hint2: `Which is ${s.n} closer to — ${s.lower} or ${s.upper}?`,
    explanation: `${s.n} is closer to ${s.rounded}, so it rounds to ${s.rounded}.`,
    options: generateRoundingChoices(s.rounded, s.place, s.lower, s.upper),
    correctAnswer: s.rounded,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q4: Word problem — estimate before solving
// ═══════════════════════════════════════════════════════════════════
function genQ4(id, diff) {
  const op = Math.random() > 0.5 ? '+' : '-';
  const p = genPair(diff, op);
  const name = pick(names);
  const c = pick(contexts);
  const bound = p.estimate < 200 ? 300 : p.estimate < 2000 ? p.estimate * 2 : p.estimate * 1.5;
  const questionText = op === '+'
    ? `${name} has ${p.numA} ${c.noun}. ${pronoun(name) === 'she' ? 'She' : 'He'} gets ${p.numB} more. About how many ${c.noun} does ${name} have in all?`
    : `${name} has ${p.numA} ${c.noun}. ${pronoun(name) === 'she' ? 'She' : 'He'} gives away ${p.numB} of them. About how many ${c.noun} does ${name} have left?`;
  return {
    id, type: 'word_problem_estimate', world: 0, difficulty: diff,
    numA: p.numA, numB: p.numB, place: p.place, op: p.op,
    roundedA: p.roundedA, roundedB: p.roundedB, estimate: p.estimate,
    missingSlot: 'estimate', itemEmoji: c.emoji, characterName: name, objectName: c.noun,
    questionText,
    visual: 'none',
    hint1: `Round ${p.numA} and ${p.numB} to the nearest ${p.place} first.`,
    hint2: `${p.roundedA} ${p.op} ${p.roundedB} = ?`,
    explanation: `${p.numA} rounds to ${p.roundedA}, and ${p.numB} rounds to ${p.roundedB}. ${p.roundedA} ${p.op} ${p.roundedB} = ${p.estimate}. So ${name} has about ${p.estimate} ${c.noun}.`,
    options: generateRoundOptions(p.estimate, p.place, 0, Math.ceil(bound)),
    correctAnswer: p.estimate,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q5: Estimate then exact — solve for real after estimating
// ═══════════════════════════════════════════════════════════════════
function genQ5(id, diff) {
  const op = Math.random() > 0.5 ? '+' : '-';
  const p = genPair(diff, op);
  const bound = p.exact < 200 ? 300 : p.exact < 2000 ? p.exact * 2 : p.exact * 1.5;
  return {
    id, type: 'estimate_then_exact', world: 0, difficulty: diff,
    numA: p.numA, numB: p.numB, place: p.place, op: p.op,
    roundedA: p.roundedA, roundedB: p.roundedB, estimate: p.estimate, exact: p.exact,
    missingSlot: 'exact',
    questionText: `First you estimate: ${p.roundedA} ${p.op} ${p.roundedB} ≈ ${p.estimate}. Now solve exactly: ${p.numA} ${p.op} ${p.numB} = ___`,
    visual: 'sentence',
    hint1: `Your estimate was about ${p.estimate} — the exact answer should be close to that.`,
    hint2: `${p.op === '+' ? 'Add' : 'Subtract'} carefully: ${p.numA} ${p.op} ${p.numB}.`,
    explanation: `${p.numA} ${p.op} ${p.numB} = ${p.exact}. That's close to your estimate of ${p.estimate} — a good check!`,
    options: generateDistractors(p.exact, 0, Math.ceil(bound)),
    correctAnswer: p.exact,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q6: True / False — is the estimate reasonable?
// ═══════════════════════════════════════════════════════════════════
function genQ6(id, diff) {
  const op = Math.random() > 0.5 ? '+' : '-';
  const p = genPair(diff, op);
  const isTrue = Math.random() > 0.5;
  const step = p.place * (Math.random() > 0.5 ? 2 : 3);
  let shown = p.estimate;
  if (!isTrue) {
    const down = p.estimate - step;
    shown = down >= 0 && Math.random() > 0.5 ? down : p.estimate + step;
    if (shown === p.estimate) shown = p.estimate + step;
  }
  return {
    id, type: 'true_false_estimate', world: 0, difficulty: diff,
    numA: p.numA, numB: p.numB, place: p.place, op: p.op,
    roundedA: p.roundedA, roundedB: p.roundedB, estimate: p.estimate, shownEstimate: shown,
    missingSlot: 'none',
    questionText: `Is this a reasonable estimate? ${p.numA} ${p.op} ${p.numB} ≈ ${shown}`,
    visual: 'sentence',
    hint1: `Round ${p.numA} → ${p.roundedA} and ${p.numB} → ${p.roundedB}.`,
    hint2: `${p.roundedA} ${p.op} ${p.roundedB} = ${p.estimate}.`,
    explanation: `${p.roundedA} ${p.op} ${p.roundedB} = ${p.estimate}, so the estimate shown is ${isTrue ? 'reasonable ✓' : `not reasonable ✗ (it should be about ${p.estimate})`}.`,
    options: ['True', 'False'],
    correctAnswer: isTrue ? 'True' : 'False',
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q7: Bracket match — which pair of tens/hundreds does it fall between?
// ═══════════════════════════════════════════════════════════════════
function genQ7(id, diff) {
  const s = genSingle(diff);
  return {
    id, type: 'bracket_match', world: 0, difficulty: diff,
    lineValue: s.n, lineLower: s.lower, lineUpper: s.upper, place: s.place,
    missingSlot: 'none',
    questionText: `Which pair of numbers does ${s.n} fall between?`,
    visual: 'numberline_options',
    hint1: `${s.n} is close to which multiples of ${s.place}?`,
    hint2: `Try the two multiples of ${s.place} nearest to ${s.n}.`,
    explanation: `${s.n} sits between ${s.lower} and ${s.upper}, so that's the correct pair.`,
    options: generateBracketOptions(s.lower, s.upper, s.place),
    correctAnswer: `${s.lower}-${s.upper}`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q8: Find the original number (reverse rounding)
// ═══════════════════════════════════════════════════════════════════
function genQ8(id, diff) {
  const s = genSingle(diff);
  const R = s.rounded;
  const P = s.place;
  const { correct, options } = buildFindOriginalOptions(R, P);
  return {
    id, type: 'find_original_number', world: 0, difficulty: diff,
    place: P, roundedTarget: R,
    missingSlot: 'none',
    questionText: `Which number rounds to ${R} when rounded to the nearest ${P}?`,
    visual: 'sentence',
    hint1: `Think of numbers close to ${R}.`,
    hint2: `The number must be closer to ${R} than to the next multiple of ${P}.`,
    explanation: `${correct} rounds to ${R} because it is closer to ${R} than to any other multiple of ${P}.`,
    options,
    correctAnswer: correct,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q9: Larger estimates (extension — bigger numbers)
// ═══════════════════════════════════════════════════════════════════
function genQ9(id, diff) {
  const op = Math.random() > 0.5 ? '+' : '-';
  const p = genLargePair(diff, op);
  const bound = p.estimate < 2000 ? p.estimate * 2 : p.estimate * 1.4;
  return {
    id, type: 'larger_estimates', world: 0, difficulty: diff,
    numA: p.numA, numB: p.numB, place: p.place, op: p.op,
    roundedA: p.roundedA, roundedB: p.roundedB, estimate: p.estimate,
    missingSlot: 'estimate',
    questionText: `Estimate: ${p.numA} ${p.op} ${p.numB} ≈ ___ (round to the nearest ${p.place})`,
    visual: 'sentence',
    hint1: `Break it down: round each number to the nearest ${p.place} first.`,
    hint2: `${p.numA} → ${p.roundedA}, ${p.numB} → ${p.roundedB}.`,
    explanation: `${p.roundedA} ${p.op} ${p.roundedB} = ${p.estimate}.`,
    options: generateRoundOptions(p.estimate, p.place, 0, Math.ceil(bound)),
    correctAnswer: p.estimate,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q10: Find the missing rounded addend
// ═══════════════════════════════════════════════════════════════════
function genQ10(id, diff) {
  const p = genPair(diff, '+');
  const knownIsA = Math.random() > 0.5;
  const correct = knownIsA ? p.roundedB : p.roundedA;
  const known = knownIsA ? p.roundedA : p.roundedB;
  const bound = correct < 200 ? 300 : correct < 2000 ? correct * 2 : correct * 1.5;
  return {
    id, type: 'find_missing_addend', world: 0, difficulty: diff,
    numA: p.numA, numB: p.numB, place: p.place,
    roundedA: p.roundedA, roundedB: p.roundedB, estimate: p.estimate,
    missingSlot: knownIsA ? 'roundedB' : 'roundedA',
    questionText: knownIsA
      ? `${p.roundedA} + ___ ≈ ${p.estimate} (rounded to the nearest ${p.place}). What is the missing rounded number?`
      : `___ + ${p.roundedB} ≈ ${p.estimate} (rounded to the nearest ${p.place}). What is the missing rounded number?`,
    visual: 'sentence',
    hint1: `${p.estimate} − ${known} = ?`,
    hint2: `Try counting up by ${p.place}s from ${known} to ${p.estimate}.`,
    explanation: `${p.roundedA} + ${p.roundedB} = ${p.estimate}, so the missing rounded number is ${correct}.`,
    options: generateRoundOptions(correct, p.place, 0, Math.ceil(bound)),
    correctAnswer: correct,
  };
}

const DISTRIBUTION = [
  ['round_bond_diagram',      genQ1,  [5, 3, 2]],
  ['estimate_sentence_blank', genQ2,  [4, 4, 2]],
  ['round_number_line',       genQ3,  [5, 3, 2]],
  ['word_problem_estimate',   genQ4,  [3, 4, 3]],
  ['estimate_then_exact',     genQ5,  [4, 3, 3]],
  ['true_false_estimate',     genQ6,  [5, 3, 2]],
  ['bracket_match',           genQ7,  [4, 4, 2]],
  ['find_original_number',    genQ8,  [3, 4, 3]],
  ['larger_estimates',        genQ9,  [3, 4, 3]],
  ['find_missing_addend',     genQ10, [3, 4, 3]],
];

export function generateSessionQuestions() {
  let all = [];
  let counter = 1;
  for (const [type, genFn, [e, m, h]] of DISTRIBUTION) {
    for (let i = 0; i < e; i++) all.push(genFn(`${type}_${counter++}`, 1));
    for (let i = 0; i < m; i++) all.push(genFn(`${type}_${counter++}`, 2));
    for (let i = 0; i < h; i++) all.push(genFn(`${type}_${counter++}`, 3));
  }
  all = shuffleArray(all);
  all.forEach((q, idx) => { q.world = Math.floor(idx / 10); });
  return all;
}

export const BADGE_TESTS = {
  first_estimate:    (s) => s.totalScore > 0,
  hot_streak:        (s) => s.maxStreak >= 5,
  estimation_star:   (s) => s.simulateDone,
  estimation_master: (s) => s.totalQuestions > 0 && s.totalScore / s.totalQuestions >= 0.8,
  perfect_rounder:   (s) => s.worldResults.some(w => w && w.correct === w.total),
  boss_slayer:       (s) => s.bossWon,
  full_journey:      (s) => s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter(b => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // direct phase/world switching is allowed throughout
}
