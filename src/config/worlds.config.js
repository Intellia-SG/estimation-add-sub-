// src/config/worlds.config.js
export const WORLDS = [
  { id: 0, name: 'Candy Land',     emoji: '🍬', accent: '#ff7043',
    description: 'Round candy counts and estimate the total',
    boss: { name: 'Sugar Boss',    emoji: '🍭', reward: 'Candy Estimator Badge 🍬' } },
  { id: 1, name: 'Jungle Trek',    emoji: '🌴', accent: '#4caf50',
    description: 'Estimate animal counts before the exact tally',
    boss: { name: 'Vine Boss',     emoji: '🐍', reward: 'Jungle Rounder Badge 🌴' } },
  { id: 2, name: 'Ocean Deep',     emoji: '🌊', accent: '#0ea5e9',
    description: 'Round fish counts and estimate what remains',
    boss: { name: 'Tide Boss',     emoji: '🐙', reward: 'Ocean Estimator Badge 🌊' } },
  { id: 3, name: 'Sky Islands',    emoji: '☁️', accent: '#ffd54f',
    description: 'Estimate cloud-hopper totals before landing',
    boss: { name: 'Storm Boss',    emoji: '⛈️', reward: 'Sky Rounder Badge ☁️' } },
  { id: 4, name: 'Volcano Peak',   emoji: '🌋', accent: '#ef5350',
    description: 'Round lava-rock counts in hot estimation challenges',
    boss: { name: 'Magma Boss',    emoji: '🔥', reward: 'Volcano Estimator Badge 🌋' } },
  { id: 5, name: 'Space Station',  emoji: '🚀', accent: '#9c27b0',
    description: 'Estimate star counts before the mission log',
    boss: { name: 'Comet Boss',    emoji: '☄️', reward: 'Space Estimator Badge 🚀' } },
  { id: 6, name: 'Dragon Cave',    emoji: '🐉', accent: '#ff5722',
    description: 'Round gem hoards and estimate the treasure',
    boss: { name: 'Ember Boss',    emoji: '🐲', reward: 'Dragon Rounder Badge 🐉' } },
  { id: 7, name: 'Crystal Tower',  emoji: '💎', accent: '#3f51b5',
    description: 'Estimate crystal stacks before the exact count',
    boss: { name: 'Prism Boss',    emoji: '🔮', reward: 'Crystal Estimator Badge 💎' } },
  { id: 8, name: 'Rainbow Bridge', emoji: '🌈', accent: '#e91e63',
    description: 'Round colour counts across the bridge',
    boss: { name: 'Rainbow Boss',  emoji: '🦄', reward: 'Rainbow Rounder Badge 🌈' } },
  { id: 9, name: 'Number Palace',  emoji: '🏰', accent: '#00bcd4',
    description: 'Master every estimation and rounding fact',
    boss: { name: 'Number Boss',   emoji: '👑', reward: 'Palace Estimator Badge 🏰' } },
];

// ── Play modes (within each world) ──
export const PLAY_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges ──
export const BADGES = [
  { id: 'first_estimate',        name: 'First Estimate',        icon: '🏅', desc: 'First correct answer' },
  { id: 'hot_streak',            name: 'Hot Streak',            icon: '🔥', desc: '5 consecutive correct' },
  { id: 'estimation_star',       name: 'Estimation Star',       icon: '🥈', desc: 'Completed Simulate' },
  { id: 'estimation_master',     name: 'Estimation Master',     icon: '🥇', desc: '80%+ correct overall' },
  { id: 'perfect_rounder',       name: 'Perfect Rounder',       icon: '💎', desc: 'A perfect world score' },
  { id: 'boss_slayer',           name: 'Boss Slayer',           icon: '👑', desc: 'Defeated a boss battle' },
  { id: 'full_journey',          name: 'Full Journey',          icon: '🌟', desc: 'Completed every phase' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};
