// src/features/reflect/ReflectPhase.jsx
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressRing from '../../components/ProgressRing.jsx';
import Button from '../../components/Button.jsx';
import { getReflectQuestions } from '../../core/questions/questionFactory.js';
import { sounds } from '../../utils/audio.js';

const TAKEAWAYS = [
  { icon: '🔟', text: 'Round numbers to the nearest ten or hundred before adding or subtracting.' },
  { icon: '➕', text: 'An estimate is a quick, reasonable answer — round first, then compute.' },
  { icon: '✅', text: 'Solve the exact problem too, and check it is close to your estimate.' },
  { icon: '📏', text: 'A number line shows which ten or hundred a number is closest to (5 rounds up!).' },
];

const CONFIDENCE_OPTIONS = [
  { emoji: '🌟', text: "I'm great at estimating!" },
  { emoji: '👍', text: 'I can estimate most sums and differences!' },
  { emoji: '📚', text: "I'm still learning" },
];

function StarRating({ stars }) {
  return (
    <div className="star-rating" style={{ fontSize: '1.4rem', margin: '6px 0' }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
      ))}
    </div>
  );
}

function ReflectQuestion({ question, onAnswer, answered }) {
  const [sel, setSel] = useState(null);
  const pick = (opt) => {
    if (answered || sel !== null) return;
    setSel(opt);
    sounds[opt === question.correctAnswer ? 'correct' : 'wrong']();
    setTimeout(() => onAnswer(opt === question.correctAnswer), 300);
  };
  return (
    <div>
      <p className="question-text" style={{ fontSize: '1.08rem', marginBottom: 14 }}>
        {question.questionText}
      </p>
      <div className="options-grid">
        {question.options.map((opt) => {
          let cls = 'option-btn';
          if (answered || sel !== null) {
            if (opt === question.correctAnswer) cls += ' correct';
            else if (opt === sel) cls += ' wrong';
            else cls += ' disabled';
          }
          return (
            <button key={opt} className={cls} onClick={() => pick(opt)} style={{ textAlign: 'center' }}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ReflectPhase({
  onHome,
  onRestart,
  totalXp = 0,
  bestStreak = 0,
  simCompleted = [false, false, false],
  worldProgress = {},
}) {
  const [screen, setScreen] = useState('quiz'); // 'quiz' | 'confidence' | 'results'
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [confidence, setConfidence] = useState(null);
  const questions = useMemo(() => getReflectQuestions(5), []);
  const total = questions.length;

  const handleAnswer = (ok) => {
    const updated = [...answers, ok];
    setAnswers(updated);
    if (qIndex + 1 >= total) {
      setTimeout(() => setScreen('confidence'), 350);
      return;
    }
    setTimeout(() => setQIndex((i) => i + 1), 500);
  };

  const handleConfidence = (i) => {
    setConfidence(i);
    sounds.badge();
    setTimeout(() => setScreen('results'), 400);
  };

  const correctCount = answers.filter(Boolean).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
  const labsDone = simCompleted.filter(Boolean).length;
  const worldsDone = Object.keys(worldProgress).length;

  if (screen === 'quiz') {
    const q = questions[qIndex];
    if (!q) return null;
    return (
      <div className="reflect-screen" style={{ justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 580 }}>
          <div className="phase-band phase-band--reflect" />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 800 }}>📝 Reflect Quiz</h2>
            <span style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem' }}>
              {qIndex + 1} / {total}
            </span>
          </div>
          <div className="progress-bar-track" style={{ marginBottom: 14 }}>
            <div className="progress-bar-fill" style={{ width: `${(qIndex / total) * 100}%` }} />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={qIndex}
              className="reflect-card glass-card"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22 }}
            >
              <ReflectQuestion question={q} onAnswer={handleAnswer} answered={answers.length > qIndex} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  if (screen === 'confidence') {
    return (
      <div className="reflect-screen" style={{ justifyContent: 'center' }}>
        <div className="reflect-card glass-card" style={{ width: '100%', maxWidth: 520, textAlign: 'center' }}>
          <div className="phase-band phase-band--reflect" />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: 10, fontWeight: 800 }}>
            💭 How do you feel?
          </h2>
          <p style={{ fontWeight: 700, marginBottom: 16 }}>
            How confident do you feel about estimating sums &amp; differences before solving?
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {CONFIDENCE_OPTIONS.map((opt, i) => (
              <button
                key={i}
                className={`option-btn${confidence === i ? ' selected' : ''}`}
                onClick={() => handleConfidence(i)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'flex-start', textAlign: 'left', paddingLeft: 16 }}
              >
                <span style={{ fontSize: '1.5rem' }}>{opt.emoji}</span>
                <span>{opt.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="reflect-screen">
      <div style={{ width: '100%', maxWidth: 580, display: 'flex', flexDirection: 'column', gap: 12, paddingBottom: 18 }}>
        {/* Score */}
        <div className="reflect-card glass-card" style={{ textAlign: 'center' }}>
          <div className="phase-band phase-band--reflect" />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 10, fontWeight: 800 }}>
            🏁 Quiz Complete!
          </h2>
          <ProgressRing value={pct} displayValue={`${correctCount}/${total}`} label="Quiz Score" size={120} />
          <StarRating stars={stars} />
          <p style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.92rem', marginTop: 4 }}>
            {pct >= 80 ? "Outstanding! You're an Estimation Master! 🏆" : pct >= 60 ? 'Well done! Keep practising! 💪' : 'Review the key facts below 📚'}
          </p>

          {/* Session Summary Strip */}
          <div className="grid grid-cols-3 gap-2 mt-3">
            <div className="bg-white/5 border border-white/15 rounded-xl p-2">
              <div className="font-display font-black text-amber-300 text-lg">{totalXp}</div>
              <div className="text-[11px] font-bold text-slate-300">Play XP</div>
            </div>
            <div className="bg-white/5 border border-white/15 rounded-xl p-2">
              <div className="font-display font-black text-cyan-300 text-lg">{labsDone}/3</div>
              <div className="text-[11px] font-bold text-slate-300">Sim Labs</div>
            </div>
            <div className="bg-white/5 border border-white/15 rounded-xl p-2">
              <div className="font-display font-black text-emerald-300 text-lg">{worldsDone} · 🔥{bestStreak}</div>
              <div className="text-[11px] font-bold text-slate-300">Worlds · Streak</div>
            </div>
          </div>
        </div>

        {/* Key takeaways */}
        <div className="reflect-card glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', marginBottom: 10, fontWeight: 800 }}>
            📌 Key Takeaways
          </h3>
          <ul className="takeaways-list">
            {TAKEAWAYS.map((t, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                <span className="takeaway-icon">{t.icon}</span>
                <span>{t.text}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Fact box */}
        <div className="conversion-fact-box">
          <span className="mass-value">Round → Estimate → Solve → Check</span>
          <div style={{ fontSize: '0.85rem', marginTop: 4, color: 'rgba(255,255,255,0.72)' }}>
            Rounding first makes big problems quick to estimate and easy to check
          </div>
        </div>

        {/* Badge */}
        <div className="reflect-badge glass-card">
          <span className="reflect-badge-icon">🏆</span>
          <div>
            <div className="reflect-badge-title">What I Learned Today</div>
            <div className="reflect-badge-sub">Grade 4 Addition &amp; Subtraction Using Estimation</div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Button variant="outline" size="sm" onClick={onRestart}>🔄 Try Again</Button>
          <Button variant="primary" size="sm" onClick={onHome}>🏠 Home</Button>
        </div>
      </div>
    </div>
  );
}
