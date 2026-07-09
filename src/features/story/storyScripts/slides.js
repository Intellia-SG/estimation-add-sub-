// src/features/story/storyScripts/slides.js
//
// All 4 story slides for "Zara & Kabir's Bake Sale Estimation".
// Slide images are imported from src/assets/story/ by StoryPhase.jsx;
// see src/assets/story/README.md for the artwork spec.

export const STORY_SLIDES = [
  {
    title: "Zara & Kabir's Bake Sale 🧁",
    text: "Zara baked 48 cupcakes for the school bake sale, and Kabir brought 37 more cookies for the table. Before they count everything exactly, Zara wonders... about how many treats do they have in all?",
    highlight: "🤔  About how many treats in all?",
    answer: null,
    narrationIdx: 0,
    img: '/assets/story/1.png'
  },
  {
    title: "Round First! 🔵",
    text: "Ollie the owl swooped in with a trick: round each number to the nearest ten before adding! 48 rounds to 50, and 37 rounds to 40. Now the addition is easy.",
    highlight: "➕  50 + 40 = 90 (that's the estimate!)",
    answer: null,
    narrationIdx: 1,
    img: '/assets/story/2.png'
  },
  {
    title: "The Estimation Secret 🧩",
    text: "\"Round the numbers, add or subtract the rounded ones, and you get an estimate — a quick, reasonable answer!\" said Ollie. \"Then solve the exact problem and check it's close to your estimate.\"",
    highlight: "🧩  Round → Estimate → Solve → Check!",
    answer: "Remember: round each number first, then add or subtract the rounded numbers!",
    narrationIdx: 2,
    img: '/assets/story/3.png'
  },
  {
    title: "Let's Estimate Together! 🚀",
    text: "Zara and Kabir were amazed — estimating first helped them catch mistakes and solve problems faster. \"Can we practice more?\" they asked.",
    highlight: "🚀  Estimation — here we come!",
    answer: null,
    narrationIdx: 3,
    img: '/assets/story/4.png'
  },
];
