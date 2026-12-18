// src/components/IntroScreen.jsx
import React from 'react';
import { motion } from 'framer-motion';

const PHASES = [
  { icon: '🔍', label: 'Wonder',   desc: 'Math Mystery',       border: 'border-purple-400/30', bg: 'bg-purple-950/80', text: 'text-purple-200' },
  { icon: '📖', label: 'Story',    desc: 'Sections A, B, C',   border: 'border-amber-400/30',  bg: 'bg-amber-950/80',  text: 'text-amber-200' },
  { icon: '🧪', label: 'Simulate', desc: '3 Labs (A, B, C)',   border: 'border-cyan-400/30',   bg: 'bg-cyan-950/80',   text: 'text-cyan-200' },
  { icon: '🎮', label: 'Play',     desc: '10 Worlds',          border: 'border-emerald-400/30',bg: 'bg-emerald-950/80',text: 'text-emerald-200' },
  { icon: '📝', label: 'Reflect',  desc: 'Quiz & Badge',       border: 'border-indigo-400/30', bg: 'bg-indigo-950/80', text: 'text-indigo-200' },
];

export default function IntroScreen({ onBegin }) {
  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto overflow-x-hidden select-none z-10">
      <div className="relative w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 my-auto justify-between py-2 gap-3">
        {/* Curriculum Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-xs sm:text-sm font-extrabold px-5 py-1 rounded-full shadow-lg tracking-wide shrink-0"
        >
          ✨ Intellia Global · Grade 4 Math · Estimation
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.06, type: 'spring', stiffness: 200, damping: 18 }}
          className="font-display font-black text-3xl sm:text-5xl md:text-6xl text-white text-center leading-tight tracking-tight shrink-0"
        >
          Addition &amp; Subtraction
          <span className="text-amber-300 font-black block drop-shadow-[0_4px_16px_rgba(250,204,21,0.45)] text-xl sm:text-3xl md:text-4xl mt-1">
            Estimate Before You Solve!
          </span>
        </motion.h1>

        {/* Mascot Avatar & Speech Pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          className="flex items-center gap-2.5 shrink-0"
        >
          <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border-2 border-amber-400 text-amber-300 flex items-center justify-center text-xl shadow-[0_0_16px_rgba(250,204,21,0.4)] shrink-0">
            🦉
          </div>
          <div className="bg-white rounded-full px-5 py-1.5 text-[#0c031d] font-display font-extrabold text-xs sm:text-sm md:text-base shadow-xl flex items-center gap-1.5">
            <span>Let's explore addition, subtraction, and estimation!</span>
            <span>🔟</span>
          </div>
        </motion.div>

        {/* Subtitle */}
        <p className="text-slate-200 text-xs sm:text-sm md:text-base max-w-2xl text-center leading-relaxed font-semibold shrink-0">
          Join Zara, Kabir, and Ollie the Owl at the school fair to master rounding to the nearest 10 and 100, fast mental estimates, and checking real-world answers!
        </p>

        {/* 5-Phase Quest Flow Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="w-full max-w-3xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center shrink-0"
        >
          <p className="text-amber-400 text-xs sm:text-sm font-display font-extrabold tracking-wider text-center mb-2.5 uppercase">
            YOUR 5-PHASE ESTIMATION QUEST
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 w-full text-center">
            {PHASES.map((step) => (
              <div
                key={step.label}
                className={`flex flex-col items-center p-2 rounded-2xl bg-white/5 border ${step.border}`}
              >
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border ${step.border} ${step.bg} flex items-center justify-center text-lg shadow-md mb-1`}
                >
                  {step.icon}
                </div>
                <p className="font-display font-extrabold text-white text-xs sm:text-sm">{step.label}</p>
                <p className={`${step.text} text-[11px] font-bold leading-tight mt-0.5`}>{step.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Begin Button */}
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={onBegin}
          className="btn-gold font-display font-black text-base sm:text-xl px-10 sm:px-12 py-3 sm:py-3.5 rounded-full shadow-[0_0_24px_rgba(250,204,21,0.55)] hover:scale-105 transition cursor-pointer shrink-0"
        >
          Begin Quest 🚀
        </motion.button>
      </div>
    </div>
  );
}
