// src/features/play/TimedChallenge.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import Button from '../../components/Button.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';

const TIME_LIMIT = 60;

export default function TimedChallenge({ questions, worldAccent, onComplete }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [finished, setFinished] = useState(false);
  const [popups, setPopups] = useState([]);
  const timerRef = useRef(null);
  const advanceRef = useRef(null);
  const reportedRef = useRef(false);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      clearInterval(timerRef.current);
      clearTimeout(advanceRef.current);
    };
  }, []);

  useEffect(() => {
    if ((finished || index >= questions.length) && !reportedRef.current) {
      reportedRef.current = true;
      clearInterval(timerRef.current);
      onComplete?.({ xp, correct, total: questions.length, timed: true });
    }
  }, [finished, index, questions.length, xp, correct, onComplete]);

  const question = questions[index];
  if (!question) return null;

  const hasSelection = selected !== null && selected !== undefined;
  const timerColor = timeLeft <= 10 ? 'var(--red)' : timeLeft <= 20 ? 'var(--gold)' : 'var(--green)';
  const timerPct = (timeLeft / TIME_LIMIT) * 100;

  const handleConfirm = () => {
    if (!hasSelection || confirmed || finished) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    if (isCorrect) {
      sounds.correct();
      const gained = XP_REWARDS.CORRECT + 5;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '40%' }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1200);
    } else {
      sounds.wrong();
    }
    advanceRef.current = setTimeout(() => {
      setIndex((i) => i + 1);
      setSelected(null);
      setConfirmed(false);
    }, 1000);
  };

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 900, display: 'flex', flexDirection: 'column', gap: 10, flex: 1, minHeight: 0, overflow: 'hidden' }}>
      <div className="hud" style={{ flexShrink: 0 }}>
        <div className="hud-item" style={{ color: timerColor, fontWeight: 800 }}>
          ⏱️ {timeLeft}s
        </div>
        <div className="hud-item">⭐ {xp} XP</div>
        <div className="hud-item">📝 {index + 1} / {questions.length}</div>
      </div>

      <div className="progress-bar-track" style={{ flexShrink: 0 }}>
        <div
          className="progress-bar-fill"
          style={{
            width: `${timerPct}%`,
            background: `linear-gradient(90deg, ${timerColor}, ${timerColor}aa)`,
            transition: 'width 1s linear',
          }}
        />
      </div>

      <div className="play-question-area">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.2 }}
          >
            <QuestionCard
              question={question}
              selected={selected}
              confirmed={confirmed}
              onSelect={setSelected}
              showHint={false}
              worldAccent={worldAccent}
              actionSlot={
                !confirmed && (
                  <Button variant="primary" size="lg" onClick={handleConfirm} disabled={!hasSelection || finished}>
                    Answer! ⚡
                  </Button>
                )
              }
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <XPPopup popups={popups} />
    </div>
  );
}
