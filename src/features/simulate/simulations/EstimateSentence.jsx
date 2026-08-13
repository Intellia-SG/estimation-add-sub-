// src/features/simulate/simulations/EstimateSentence.jsx
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import NumberPad from '../../../components/NumberPad.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const PLACE  = 10;
const SLOTS  = ['estimate', 'roundedA', 'roundedB'];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function genRound() {
  const op = Math.random() > 0.5 ? '+' : '-';
  let roundedA = randInt(2, 9) * PLACE;
  let roundedB = randInt(2, 9) * PLACE;
  if (op === '-' && roundedA < roundedB) [roundedA, roundedB] = [roundedB, roundedA];
  const estimate = op === '+' ? roundedA + roundedB : roundedA - roundedB;
  const missing = SLOTS[Math.floor(Math.random() * SLOTS.length)];
  const answer = missing === 'estimate' ? estimate : missing === 'roundedA' ? roundedA : roundedB;
  return { op, roundedA, roundedB, estimate, missing, answer };
}

function Slot({ isBlank, value, display }) {
  return isBlank
    ? <span className="ns-blank">{value || '?'}</span>
    : <span className="ns-num">{display}</span>;
}

export default function EstimateSentence({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [value, setValue]         = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => { setSetup(genRound()); setValue(''); setConfirmed(false); };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const isCorrect = Number(value) === setup.answer;

  const handleSubmit = () => {
    if (!value || confirmed) return;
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

      <p className="sim-instruction">Fill in the blank!</p>

      {/* ── Equation ── */}
      <div className="number-sentence">
        <Slot isBlank={setup.missing === 'roundedA'} value={value} display={setup.roundedA} />
        <span className="ns-op">{setup.op}</span>
        <Slot isBlank={setup.missing === 'roundedB'} value={value} display={setup.roundedB} />
        <span className="ns-op">=</span>
        <Slot isBlank={setup.missing === 'estimate'} value={value} display={setup.estimate} />
      </div>

      {/* ── Live feedback label ── */}
      {!confirmed && value.length > 0 && (
        <p style={{
          fontSize: '0.95rem', fontWeight: 800, textAlign: 'center',
          transition: 'color 0.2s',
          color: Number(value) === setup.answer ? 'var(--gold)' : 'rgba(255,82,82,0.9)',
          margin: '4px 0'
        }}>
          {Number(value) === setup.answer ? '✓ Correct!' : '✗ Not quite…'}
        </p>
      )}

      {/* ── Number pad (hidden after confirm) ── */}
      {!confirmed && <NumberPad value={value} onChange={setValue} onSubmit={handleSubmit} />}

      {/* ── Action — always at bottom ── */}
      <div style={{ marginTop: 12, paddingTop: 8, flexShrink: 0 }}>
        {!confirmed ? (
          <Button variant="primary" size="sm" onClick={handleSubmit} disabled={!value} style={{ width: '100%' }}>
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
              {isCorrect ? '🎉 Correct! You found the missing number!' : `❌ Answer: ${setup.answer}`}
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
