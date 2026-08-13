// src/features/wonder/WonderPhase.jsx
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import Button from '../../components/Button.jsx';
import { WONDER_QUESTIONS } from './wonder.constants.js';
import { wonderHookNarration } from '../../utils/narration.js';

const REACTIONS = [
  { emoji: '🤔', label: 'I Wonder!' },
  { emoji: '💡', label: 'I Think I Know!' },
  { emoji: '😮', label: 'Wow!' },
];

export default function WonderPhase({ onComplete, playNarration }) {
  const [step, setStep] = useState(0); // 0=orb, 1=mascot, 2=card, 3=btn
  const [reactionPick, setReactionPick] = useState(null);
  const wonder = useMemo(
    () => WONDER_QUESTIONS[Math.floor(Math.random() * WONDER_QUESTIONS.length)],
    []
  );
  const narrationFiredRef = useRef(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 800),
      setTimeout(() => setStep(3), 1400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (step >= 2 && !narrationFiredRef.current) {
      narrationFiredRef.current = true;
      const segments = wonderHookNarration(wonder);
      if (segments.length > 0) playNarration?.(segments);
    }
  }, [step, wonder, playNarration]);

  return (
    <div className="wonder-screen">
      {/* Pulsing orb */}
      <motion.div
        className="wonder-orb"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14 }}
      >
        ?
      </motion.div>

      {/* Mascot */}
      {step >= 1 && (
        <motion.div
          className="mascot-container"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.span
            className="mascot"
            role="img"
            aria-label="Ollie"
            animate={{ rotate: [-6, 6, -6] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            🦉
          </motion.span>
          <div className="speech-bubble">Hmm, I wonder… what do you think? 🤔</div>
        </motion.div>
      )}

      {/* Question card */}
      {step >= 2 && (
        <motion.div
          className="wonder-card glass-card"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <div className="wonder-emoji" role="img" aria-hidden="true">{wonder.emoji}</div>
          <p className="wonder-question">{wonder.question}</p>
          <p className="wonder-subtext">{wonder.subtext}</p>

          {/* Emoji reaction row */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', margin: '14px 0 6px' }}>
            {REACTIONS.map((r) => (
              <motion.div
                key={r.label}
                animate={reactionPick === r.label ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.3 }}
                onClick={() => setReactionPick(r.label)}
                style={{
                  cursor: 'pointer',
                  textAlign: 'center',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255,255,255,0.06)',
                  opacity: reactionPick && reactionPick !== r.label ? 0.5 : 1,
                  outline: reactionPick === r.label ? '3px solid var(--gold)' : 'none',
                  transition: 'opacity 0.2s, outline 0.2s',
                }}
              >
                <span style={{ fontSize: '1.7rem', display: 'block' }}>{r.emoji}</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{r.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* CTA button */}
      {step >= 3 && (
        <motion.div
          className="btn-glow-pulse"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Button variant="primary" size="lg" onClick={onComplete}>
            Let's Discover! ✨
          </Button>
        </motion.div>
      )}
    </div>
  );
}
