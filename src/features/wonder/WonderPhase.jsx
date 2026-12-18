// src/features/wonder/WonderPhase.jsx
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { WONDER_QUESTIONS } from './wonder.constants.js';
import { wonderHookNarration } from '../../utils/narration.js';
import { sounds } from '../../utils/audio.js';

const REACTIONS = [
  { emoji: '🤔', label: 'I Wonder!' },
  { emoji: '💡', label: 'I Think I Know!' },
  { emoji: '😮', label: 'Cool Trick!' },
];

export default function WonderPhase({ onComplete, playNarration }) {
  const [reactionPick, setReactionPick] = useState(null);
  const wonder = useMemo(
    () => WONDER_QUESTIONS[Math.floor(Math.random() * WONDER_QUESTIONS.length)],
    []
  );
  const narrationFiredRef = useRef(false);

  useEffect(() => {
    if (!narrationFiredRef.current) {
      narrationFiredRef.current = true;
      const segments = wonderHookNarration(wonder);
      if (segments.length > 0) playNarration?.(segments);
    }
  }, [wonder, playNarration]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full">
      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-4 sm:py-5 px-4 sm:px-7 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,64px)-16px)] overflow-y-auto overflow-x-hidden justify-between gap-3">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder shrink-0" />

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xl sm:text-2xl">🔍</span>
          <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder &amp; Curiosity
          </span>
        </div>

        {/* Mystery Question Box */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          className="w-full bg-[#1e143c]/95 border border-purple-400/35 rounded-2xl p-4 sm:p-5 flex flex-col items-center shadow-xl gap-2.5"
        >
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 border-2 border-purple-400/50 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(192,132,252,0.4)]">
            {wonder.emoji}
          </div>

          <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-white leading-snug max-w-2xl">
            {wonder.question}
          </h2>

          <p className="text-amber-300 font-bold text-sm sm:text-base max-w-xl">
            {wonder.subtext}
          </p>

          {/* Reaction Picker */}
          <div className="flex flex-wrap gap-2.5 justify-center mt-1">
            {REACTIONS.map((r) => {
              const active = reactionPick === r.label;
              return (
                <button
                  key={r.label}
                  onClick={() => {
                    sounds.click();
                    setReactionPick(r.label);
                  }}
                  className={`px-3.5 py-2 rounded-xl border-2 flex items-center gap-2 cursor-pointer transition-all font-display font-bold text-xs sm:text-sm ${
                    active
                      ? 'border-amber-400 bg-amber-400/20 text-amber-200 scale-105 shadow-[0_0_14px_rgba(250,204,21,0.35)]'
                      : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <span className="text-lg">{r.emoji}</span>
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-3 bg-[#14082c]/95 border border-purple-500/40 rounded-2xl px-4 py-2.5 shrink-0 max-w-xl shadow-md">
          <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/50 flex items-center justify-center text-xl shrink-0">
            🦉
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            Ollie says: "Before counting every single item, rounding gives us a fast, smart estimate!"
          </p>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => {
            sounds.click();
            onComplete();
          }}
          className="btn-gold text-sm sm:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(250,204,21,0.5)] hover:scale-105 transition shrink-0"
        >
          <span>Discover the Story (A, B, C)</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
