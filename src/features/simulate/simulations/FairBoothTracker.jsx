// src/features/simulate/simulations/FairBoothTracker.jsx
// Station B: Real-world School Fair Booth Leftover Tracker
import React, { useState, useMemo } from 'react';
import { sounds } from '../../../utils/audio.js';

const BOOTH_ITEMS = [
  { id: 'tickets',   name: 'Raffle Tickets', emoji: '🎟️', start: 83, sold: 29, exactLeft: 54, wrongGuess: 112, wrongWhy: 'Added 83 + 29 instead of subtracting!' },
  { id: 'lemonade',  name: 'Lemonade Cups',  emoji: '🍋', start: 64, sold: 18, exactLeft: 46, wrongGuess: 82,  wrongWhy: 'Added 64 + 18 instead of subtracting!' },
  { id: 'balloons',  name: 'Party Balloons', emoji: '🎈', start: 92, sold: 37, exactLeft: 55, wrongGuess: 75,  wrongWhy: 'Subtracted tens wrong!' },
  { id: 'bookmarks', name: 'Star Bookmarks', emoji: '🔖', start: 54, sold: 26, exactLeft: 28, wrongGuess: 80,  wrongWhy: 'Added 54 + 26 instead of subtracting!' },
];

function roundTen(n) {
  return Math.round(n / 10) * 10;
}

export default function FairBoothTracker({ onComplete, alreadyDone = false }) {
  const [itemId, setItemId] = useState('tickets');
  const [roundedStart, setRoundedStart] = useState(null);
  const [roundedSold, setRoundedSold] = useState(null);
  const [roundHint, setRoundHint] = useState('');
  const [estPick, setEstPick] = useState(null);
  const [auditPick, setAuditPick] = useState(null);

  const item = BOOTH_ITEMS.find((b) => b.id === itemId) || BOOTH_ITEMS[0];
  const rStart = roundTen(item.start);
  const rSold = roundTen(item.sold);
  const estimate = rStart - rSold;
  const bothRounded = roundedStart === rStart && roundedSold === rSold;

  const estOptions = useMemo(() => {
    const set = new Set([estimate, rStart + rSold]);
    for (const d of [10, -10, 20]) {
      if (set.size >= 4) break;
      if (estimate + d > 0) set.add(estimate + d);
    }
    return [...set].sort((a, b) => a - b);
  }, [estimate, rStart, rSold]);

  const auditChoices = useMemo(() => {
    const pair = [
      { value: item.exactLeft, isRight: true },
      { value: item.wrongGuess, isRight: false },
    ];
    return item.id.length % 2 === 0 ? pair : [pair[1], pair[0]];
  }, [item]);

  const handleSelectItem = (id) => {
    sounds.click();
    setItemId(id);
    setRoundedStart(null);
    setRoundedSold(null);
    setRoundHint('');
    setEstPick(null);
    setAuditPick(null);
  };

  const pickStart = (val) => {
    if (val === rStart) {
      sounds.correct();
      setRoundedStart(val);
      setRoundHint('');
    } else {
      sounds.wrong();
      setRoundHint(`${item.start} is closer to ${rStart}!`);
    }
  };

  const pickSold = (val) => {
    if (val === rSold) {
      sounds.correct();
      setRoundedSold(val);
      setRoundHint('');
    } else {
      sounds.wrong();
      setRoundHint(`${item.sold} is closer to ${rSold}!`);
    }
  };

  const pickEstimate = (val) => {
    setEstPick(val);
    if (val === estimate) sounds.correct();
    else sounds.wrong();
  };

  const pickAudit = (choice) => {
    setAuditPick(choice.value);
    if (choice.isRight) sounds.correct();
    else sounds.wrong();
  };

  const soldPct = Math.round((item.sold / item.start) * 100);

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Scenario Banner */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2 shrink-0 flex-wrap">
        <span className="text-sm sm:text-base font-bold text-cyan-200">
          👆 Pick a <strong className="text-amber-300">booth item</strong> from the shelf image!
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {alreadyDone && (
            <span className="text-xs font-black text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/40">
              ✓ Saved
            </span>
          )}
          <span className="text-sm font-mono font-black text-amber-300 bg-amber-400/15 px-3 py-0.5 rounded-full border border-amber-400/40">
            {item.emoji} {item.start} − {item.sold}
          </span>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        {/* Left: 2x2 Fair Booth Image Selector */}
        <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2 flex flex-col items-center justify-center min-h-0">
          <div className="relative w-full max-w-[265px] aspect-square rounded-xl overflow-hidden border-2 border-cyan-400/40 shadow-lg">
            <img
              src="/assets/sim/sim_fair_booth.jpg"
              alt="School fair shelf with raffle tickets, lemonade, balloons, and bookmarks"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
              {BOOTH_ITEMS.map((b) => {
                const active = b.id === itemId;
                return (
                  <button
                    key={b.id}
                    onClick={() => handleSelectItem(b.id)}
                    className={`relative flex flex-col justify-between p-1.5 transition-all cursor-pointer border ${
                      active
                        ? 'border-2 border-cyan-300 bg-cyan-400/15 shadow-[inset_0_0_16px_rgba(56,189,248,0.45)]'
                        : 'border-white/10 bg-black/15 hover:bg-black/5'
                    }`}
                  >
                    <span
                      className={`self-start px-2 py-0.5 rounded-md text-xs font-display font-black leading-tight shadow ${
                        active ? 'bg-cyan-400 text-slate-950' : 'bg-[#120728]/90 text-white border border-white/25'
                      }`}
                    >
                      {b.emoji} {b.name}
                    </span>
                    <span
                      className={`self-end px-2 py-0.5 rounded-full text-xs font-mono font-black leading-tight shadow ${
                        active ? 'bg-amber-400 text-slate-950' : 'bg-[#120728]/90 text-amber-300 border border-amber-400/40'
                      }`}
                    >
                      {b.start} − {b.sold}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full max-w-[265px] mt-1.5">
            <div className="flex justify-between text-xs font-bold text-slate-200 mb-0.5">
              <span>Used: {item.sold}</span>
              <span>Started: {item.start}</span>
            </div>
            <div className="w-full h-2.5 bg-emerald-500/35 rounded-full overflow-hidden border border-white/15">
              <div style={{ width: `${soldPct}%` }} className="h-full bg-rose-400 rounded-l-full" />
            </div>
          </div>
        </div>

        {/* Right: 3-Step Subtraction Estimation & Mistake Audit */}
        <div className="md:col-span-7 flex flex-col justify-between gap-2 min-h-0">
          {/* Step 1: Round Start & Sold */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-black text-sm text-amber-300 uppercase tracking-wide">
                Step 1: Round Both to Nearest 10
              </span>
              {roundHint && <span className="text-xs sm:text-sm font-bold text-rose-300">{roundHint}</span>}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Started', val: item.start, correct: rStart, picked: roundedStart, onPick: pickStart },
                { label: 'Used',    val: item.sold,  correct: rSold,  picked: roundedSold,  onPick: pickSold },
              ].map((row) => {
                const lo = Math.floor(row.val / 10) * 10;
                const hi = lo + 10;
                const ok = row.picked === row.correct;
                return (
                  <div key={row.label} className="bg-[#0b041c] border border-white/15 rounded-xl p-2 flex flex-col gap-1.5">
                    <span className="text-xs sm:text-sm text-slate-200 font-bold">
                      {row.label}: <strong className="text-amber-300 font-mono text-base">{row.val}</strong>
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[lo, hi].map((ten) => (
                        <button
                          key={ten}
                          disabled={ok}
                          onClick={() => row.onPick(ten)}
                          className={`py-1 rounded-lg font-mono font-black text-sm border transition cursor-pointer ${
                            ok && ten === row.correct
                              ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                              : 'bg-white/10 hover:bg-amber-400/20 text-white border-white/20'
                          }`}
                        >
                          {ten} {ok && ten === row.correct ? '✓' : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Subtract Rounded Numbers */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-black text-sm text-amber-300 uppercase tracking-wide">
                Step 2: Estimate Leftovers
              </span>
              <span className="font-mono font-black text-base text-cyan-300">
                {bothRounded ? `${rStart} − ${rSold} = ?` : 'Round both numbers first'}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {estOptions.map((opt) => {
                const isPicked = estPick === opt;
                const isRight = opt === estimate;
                return (
                  <button
                    key={opt}
                    disabled={!bothRounded}
                    onClick={() => pickEstimate(opt)}
                    className={`py-1.5 rounded-xl font-mono font-black text-base border-2 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      isPicked && isRight
                        ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                        : isPicked && !isRight
                        ? 'bg-rose-500/25 border-rose-400 text-rose-200'
                        : 'bg-white/5 hover:bg-white/15 border-white/20 text-white'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Reasonableness Check */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <span className="font-display font-black text-sm text-amber-300 uppercase tracking-wide">
              Step 3: Pick Reasonable Exact Answer (Estimate ≈ {estPick === estimate ? estimate : '?'})
            </span>

            <div className="grid grid-cols-2 gap-2">
              {auditChoices.map((c) => {
                const isPicked = auditPick === c.value;
                return (
                  <button
                    key={c.value}
                    disabled={estPick !== estimate}
                    onClick={() => pickAudit(c)}
                    className={`py-2 px-3 rounded-xl border-2 text-left transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-between ${
                      isPicked && c.isRight
                        ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                        : isPicked && !c.isRight
                        ? 'bg-rose-950/90 border-rose-400 text-rose-200'
                        : 'bg-white/5 hover:bg-white/10 border-white/20 text-white'
                    }`}
                  >
                    <span className="font-mono font-black text-base">{c.value} left</span>
                    <span className="text-xs font-bold text-slate-300">
                      {isPicked ? (c.isRight ? '✓ Reasonable!' : '✗ Too far!') : 'Check'}
                    </span>
                  </button>
                );
              })}
            </div>

            {auditPick === item.wrongGuess && (
              <p className="text-xs sm:text-sm text-rose-300 font-bold text-center">
                ⚠️ {item.wrongGuess} is too far from {estimate} ({item.wrongWhy})
              </p>
            )}

            {auditPick === item.exactLeft && (
              <div className="bg-emerald-950/90 border border-emerald-400/70 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 fade-in-up">
                <span className="text-xs sm:text-sm font-black text-emerald-300">
                  ✓ {item.exactLeft} is close to {estimate} — Mistake caught!
                </span>
                <button
                  onClick={() => {
                    sounds.correct();
                    onComplete?.();
                  }}
                  className="btn-gold font-display font-black text-xs sm:text-sm py-1.5 px-4 rounded-full shrink-0 cursor-pointer"
                >
                  Complete Station B ✓
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
