// src/features/simulate/simulations/NumberLineEstimator.jsx
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import EstimationDiagram from '../../../components/EstimationDiagram.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const SLOTS  = ['estimate', 'roundedA', 'roundedB'];
const PLACE  = 10;

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function roundTo(n, place) { return Math.round(n / place) * place; }

function genRound() {
  const roundedA = randInt(2, 9) * PLACE;
  const roundedB = randInt(2, 9) * PLACE;
  const estimate = roundedA + roundedB;
  const missing = SLOTS[Math.floor(Math.random() * SLOTS.length)];
  return { roundedA, roundedB, estimate, missing };
}

function correctFor(s) {
  return s.missing === 'estimate' ? s.estimate : s.missing === 'roundedA' ? s.roundedA : s.roundedB;
}

function genOptions(correct, max) {
  const opts = new Set([correct]);
  for (const off of [PLACE, -PLACE, 2 * PLACE, -2 * PLACE, 3 * PLACE]) {
    if (opts.size >= 4) break;
    const c = correct + off;
    if (c > 0 && c <= max) opts.add(c);
  }
  while (opts.size < 4) opts.add(Math.max(PLACE, randInt(1, max / PLACE) * PLACE));
  return [...opts].sort(() => Math.random() - 0.5);
}

export default function NumberLineEstimator({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    const s       = genRound();
    const correct = correctFor(s);
    setSetup(s);
    setOptions(genOptions(correct, s.missing === 'estimate' ? 200 : 100));
    setSelected(null);
    setConfirmed(false);
  };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const correct   = correctFor(setup);
  const isCorrect = selected === correct;

  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    isCorrect ? (sounds.correct(), setScore(s => s + 1)) : sounds.wrong();
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">Find the missing number in the estimation bond!</p>

      {/* ── Diagram ── */}
      <p style={{ fontSize: '0.9rem', fontWeight: 800, textAlign: 'center', marginBottom: 6, color: 'rgba(255,255,255,0.85)' }}>
        📏 Rounded A + Rounded B = Estimate — find the missing piece!
      </p>
      <EstimationDiagram
        roundedA={setup.roundedA}
        roundedB={setup.roundedB}
        estimate={setup.estimate}
        missing={setup.missing}
        animated
      />

      {/* ── Options ── */}
      <div className="options-grid">
        {options.map(opt => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correct) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) cls += ' selected';
          return (
            <button key={opt} className={cls} onClick={() => !confirmed && setSelected(opt)}>
              {opt}
            </button>
          );
        })}
      </div>

      {/* ── Action — always at bottom ── */}
      <div style={{ marginTop: 12, paddingTop: 8, flexShrink: 0 }}>
        {!confirmed ? (
          <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        ) : (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', textAlign: 'center',
            }}>
              {isCorrect ? '🎉 Correct! Round A + Round B = Estimate!' : `❌ Answer: ${correct}`}
            </div>
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
