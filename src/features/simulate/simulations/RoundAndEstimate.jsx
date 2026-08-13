// src/features/simulate/simulations/RoundAndEstimate.jsx
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const PLACE = 10;

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function roundTo(n, place) { return Math.round(n / place) * place; }

function genRound() {
  const numA = randInt(23, 88);
  const numB = randInt(23, 88);
  const roundedA = roundTo(numA, PLACE);
  const roundedB = roundTo(numB, PLACE);
  return { numA, numB, roundedA, roundedB, estimate: roundedA + roundedB };
}

function genOptions(estimate) {
  const opts = new Set([estimate]);
  for (const off of [PLACE, -PLACE, 2 * PLACE, -2 * PLACE, 3 * PLACE]) {
    if (opts.size >= 4) break;
    const c = estimate + off;
    if (c > 0) opts.add(c);
  }
  while (opts.size < 4) opts.add(Math.max(PLACE, estimate + randInt(4, 8) * PLACE));
  return [...opts].sort(() => Math.random() - 0.5);
}

export default function RoundAndEstimate({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [revealed, setRevealed]   = useState(0);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    const s = genRound();
    setSetup(s); setRevealed(0); setSelected(null); setConfirmed(false);
    setOptions(genOptions(s.estimate));
  };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const bothRevealed = revealed >= 2;
  const isCorrect = selected === setup.estimate;

  const tapCard = (i) => {
    if (i === revealed) { sounds.click(); setRevealed(r => r + 1); }
  };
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

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">
        {bothRevealed ? 'Add the rounded numbers — what is the estimate?' : `Tap each card to round it to the nearest ${PLACE}!`}
      </p>

      <p style={{ fontSize: '0.9rem', fontWeight: 800, textAlign: 'center', marginBottom: 6, color: 'rgba(255,255,255,0.85)' }}>
        🔢 Tap each number card to round it to the nearest 10, then add!
      </p>

      <div className="basket-row">
        {[setup.numA, setup.numB].map((num, i) => (
          <div key={i} className={`basket-item${i < revealed ? ' filled' : ''}`} onClick={() => tapCard(i)}>
            <div className="basket-icon" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              {num}
            </div>
            <div className="basket-count">{i < revealed ? `→ ${i === 0 ? setup.roundedA : setup.roundedB}` : 'tap to round'}</div>
          </div>
        ))}
      </div>

      {bothRevealed && (
        <>
          <div className="running-sentence">{setup.roundedA} + {setup.roundedB} = ?</div>

          <div className="options-grid">
            {options.map(opt => {
              let cls = 'option-btn';
              if (confirmed) {
                if (opt === setup.estimate) cls += ' correct';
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
        </>
      )}

      <div style={{ marginTop: 12, paddingTop: 8, flexShrink: 0 }}>
        {bothRevealed && !confirmed && (
          <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        )}
        {confirmed && (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', textAlign: 'center',
            }}>
              {isCorrect ? '🎉 Correct! Rounding first makes estimating fast!' : `❌ Answer: ${setup.estimate}`}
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
