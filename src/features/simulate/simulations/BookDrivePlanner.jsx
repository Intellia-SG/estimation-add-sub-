// src/features/simulate/simulations/BookDrivePlanner.jsx
// Station C: Real-world Grade 4 Book Drive Planner
import React, { useState, useMemo } from 'react';
import { sounds } from '../../../utils/audio.js';

const CRATES = [
  { id: 'storybooks', name: 'Storybooks', emoji: '📘', count: 384 },
  { id: 'adventure',  name: 'Adventure',  emoji: '📗', count: 219 },
  { id: 'science',    name: 'Science',    emoji: '📙', count: 472 },
  { id: 'art',        name: 'Art Books',  emoji: '📓', count: 186 },
];

function roundHundred(n) {
  return Math.round(n / 100) * 100;
}

export default function BookDrivePlanner({ onComplete, alreadyDone = false }) {
  const [selectedIds, setSelectedIds] = useState(['storybooks', 'adventure']);
  const [op, setOp] = useState('+');
  const [roundedMap, setRoundedMap] = useState({});
  const [roundTip, setRoundTip] = useState('');
  const [estPick, setEstPick] = useState(null);
  const [auditPick, setAuditPick] = useState(null);

  const rawA = CRATES.find((c) => c.id === selectedIds[0]) || CRATES[0];
  const rawB = CRATES.find((c) => c.id === selectedIds[1]) || CRATES[1];
  const [crateA, crateB] = op === '-' && rawA.count < rawB.count ? [rawB, rawA] : [rawA, rawB];

  const rA = roundHundred(crateA.count);
  const rB = roundHundred(crateB.count);
  const estimate = op === '+' ? rA + rB : rA - rB;
  const exact = op === '+' ? crateA.count + crateB.count : crateA.count - crateB.count;
  const bothRounded = roundedMap[crateA.id] === rA && roundedMap[crateB.id] === rB;

  const estOptions = useMemo(() => {
    const set = new Set([estimate]);
    for (const d of [100, -100, 200, 300]) {
      if (set.size >= 4) break;
      if (estimate + d >= 0) set.add(estimate + d);
    }
    return [...set].sort((a, b) => a - b);
  }, [estimate]);

  const checkOptions = useMemo(() => {
    const wrongHigh = exact + 110;
    const rawWrongOp = op === '+' ? Math.abs(crateA.count - crateB.count) : crateA.count + crateB.count;
    const wrongOp = rawWrongOp !== exact && rawWrongOp !== wrongHigh ? rawWrongOp : Math.max(10, exact - 95);
    const list = [
      { value: exact, isRight: true },
      { value: wrongHigh, isRight: false },
      { value: wrongOp, isRight: false },
    ];
    const shift = exact % 3;
    return [...list.slice(shift), ...list.slice(0, shift)];
  }, [exact, op, crateA.count, crateB.count]);

  const resetProgress = () => {
    setRoundedMap({});
    setRoundTip('');
    setEstPick(null);
    setAuditPick(null);
  };

  const handleToggleCrate = (id) => {
    sounds.click();
    if (selectedIds.includes(id)) return;
    setSelectedIds([selectedIds[1], id]);
    resetProgress();
  };

  const handleOpChange = (nextOp) => {
    sounds.click();
    setOp(nextOp);
    resetProgress();
  };

  const handlePickHundred = (crate, choice) => {
    const correct = roundHundred(crate.count);
    const tensDigit = Math.floor((crate.count % 100) / 10);
    if (choice === correct) {
      sounds.correct();
      setRoundTip('');
      setRoundedMap((prev) => ({ ...prev, [crate.id]: choice }));
    } else {
      sounds.wrong();
      setRoundTip(
        `Tens digit of ${crate.count} is ${tensDigit}: ${
          tensDigit >= 5 ? `${tensDigit} ≥ 5 → round UP to ${correct}!` : `${tensDigit} < 5 → round DOWN to ${correct}!`
        }`
      );
    }
  };

  const handlePickEstimate = (opt) => {
    setEstPick(opt);
    if (opt === estimate) sounds.correct();
    else sounds.wrong();
  };

  const handlePickAudit = (item) => {
    setAuditPick(item.value);
    if (item.isRight) sounds.correct();
    else sounds.wrong();
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Scenario & Mode Toggle */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2 shrink-0 flex-wrap">
        <span className="text-sm sm:text-base font-bold text-cyan-200">
          👆 Pick <strong className="text-amber-300">2 book crates</strong> on the image!
        </span>
        <div className="flex items-center gap-2">
          {alreadyDone && (
            <span className="text-xs font-black text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/40">
              ✓ Saved
            </span>
          )}
          <div className="flex items-center gap-1.5 bg-[#0b041c] p-0.5 rounded-xl border border-white/15">
            <button
              onClick={() => handleOpChange('+')}
              className={`px-3 py-1 rounded-lg text-xs sm:text-sm font-display font-black cursor-pointer transition ${
                op === '+' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              ➕ Total (+)
            </button>
            <button
              onClick={() => handleOpChange('-')}
              className={`px-3 py-1 rounded-lg text-xs sm:text-sm font-display font-black cursor-pointer transition ${
                op === '-' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              ➖ Compare (−)
            </button>
          </div>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        {/* Left: 2x2 Book Drive Image Selector */}
        <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2 flex flex-col items-center justify-center min-h-0">
          <div className="relative w-full max-w-[265px] aspect-square rounded-xl overflow-hidden border-2 border-amber-400/40 shadow-lg">
            <img
              src="/assets/sim/sim_book_drive.jpg"
              alt="Library book drive table with 4 wooden crates of books"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
              {CRATES.map((crate) => {
                const isSelected = selectedIds.includes(crate.id);
                return (
                  <button
                    key={crate.id}
                    onClick={() => handleToggleCrate(crate.id)}
                    className={`relative flex flex-col justify-between p-1.5 transition-all cursor-pointer border ${
                      isSelected
                        ? 'border-2 border-amber-300 bg-amber-400/15 shadow-[inset_0_0_16px_rgba(250,204,21,0.45)]'
                        : 'border-white/10 bg-black/15 hover:bg-black/5'
                    }`}
                  >
                    <span
                      className={`self-start px-2 py-0.5 rounded-md text-xs font-display font-black leading-tight shadow ${
                        isSelected ? 'bg-amber-400 text-slate-950' : 'bg-[#120728]/90 text-white border border-white/25'
                      }`}
                    >
                      {crate.emoji} {crate.name}
                    </span>
                    <span
                      className={`self-end px-2.5 py-0.5 rounded-full text-sm font-mono font-black leading-tight shadow ${
                        isSelected ? 'bg-emerald-400 text-slate-950' : 'bg-[#120728]/90 text-amber-300 border border-amber-400/40'
                      }`}
                    >
                      {crate.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 font-bold mt-1.5 text-center">
            Mission: <span className="text-amber-300">{crateA.count}</span> {op}{' '}
            <span className="text-cyan-300">{crateB.count}</span> books
          </p>
        </div>

        {/* Right: 4-Step Nearest-100 Workbench */}
        <div className="md:col-span-7 flex flex-col justify-between gap-2 min-h-0">
          {/* Step 1: Tens-Digit Inspector */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-black text-sm text-amber-300 uppercase tracking-wide">
                Step 1: Check Tens Digit &amp; Round to Nearest 100
              </span>
              {bothRounded && <span className="text-xs font-black text-emerald-300">✓ Rounded!</span>}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[crateA, crateB].map((crate) => {
                const lo = Math.floor(crate.count / 100) * 100;
                const hi = lo + 100;
                const correct = roundHundred(crate.count);
                const solved = roundedMap[crate.id] === correct;
                const digits = String(crate.count).split('');

                return (
                  <div key={crate.id} className="bg-[#0b041c] border border-white/15 rounded-xl p-2 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs sm:text-sm font-bold text-slate-200 truncate">{crate.emoji} {crate.name}</span>
                      <div className="flex items-center gap-0.5 font-mono font-black text-sm shrink-0">
                        <span className="bg-white/10 px-1.5 py-0.5 rounded">{digits[0]}</span>
                        <span className="bg-amber-400/25 text-amber-300 border border-amber-400/60 px-1.5 py-0.5 rounded">
                          {digits[1]}
                        </span>
                        <span className="bg-white/10 px-1.5 py-0.5 rounded">{digits[2]}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {[lo, hi].map((hund) => (
                        <button
                          key={hund}
                          disabled={solved}
                          onClick={() => handlePickHundred(crate, hund)}
                          className={`py-1 rounded-lg font-mono font-black text-sm border transition cursor-pointer ${
                            solved && hund === correct
                              ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                              : 'bg-white/10 hover:bg-amber-400/20 text-white border-white/20'
                          }`}
                        >
                          {hund} {solved && hund === correct ? '✓' : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            {roundTip && <p className="text-xs sm:text-sm text-rose-300 font-bold text-center">{roundTip}</p>}
          </div>

          {/* Step 2: Estimate */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-black text-sm text-amber-300 uppercase tracking-wide">
                Step 2: Estimate ({bothRounded ? `${rA} ${op} ${rB}` : 'Round both crates'})
              </span>
              <span className="text-xs sm:text-sm text-slate-300 font-bold">Nearest 100</span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {estOptions.map((opt) => {
                const picked = estPick === opt;
                const right = opt === estimate;
                return (
                  <button
                    key={opt}
                    disabled={!bothRounded}
                    onClick={() => handlePickEstimate(opt)}
                    className={`py-1.5 rounded-xl font-mono font-black text-base border-2 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      picked && right
                        ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                        : picked && !right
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

          {/* Step 3: Solve & Check Audit */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <span className="font-display font-black text-sm text-amber-300 uppercase tracking-wide">
              Step 3: Exact Answer Check ({crateA.count} {op} {crateB.count})
            </span>

            <div className="grid grid-cols-3 gap-2">
              {checkOptions.map((c) => {
                const picked = auditPick === c.value;
                return (
                  <button
                    key={c.value}
                    disabled={estPick !== estimate}
                    onClick={() => handlePickAudit(c)}
                    className={`py-1.5 px-2 rounded-xl border-2 font-mono font-black text-base transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      picked && c.isRight
                        ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                        : picked && !c.isRight
                        ? 'bg-rose-950/90 border-rose-400 text-rose-200'
                        : 'bg-white/5 hover:bg-white/15 border-white/20 text-white'
                    }`}
                  >
                    {c.value}
                  </button>
                );
              })}
            </div>

            {auditPick !== null && auditPick !== exact && (
              <p className="text-xs sm:text-sm text-rose-300 font-bold text-center">
                ⚠️ {auditPick} is {Math.abs(auditPick - estimate)} away from {estimate}! Try checking {crateA.count} {op} {crateB.count}.
              </p>
            )}

            {auditPick === exact && (
              <div className="bg-emerald-950/90 border border-emerald-400/70 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 fade-in-up">
                <span className="text-xs sm:text-sm font-black text-emerald-300">
                  ✓ {exact} is only {Math.abs(exact - estimate)} away from {estimate}!
                </span>
                <button
                  onClick={() => {
                    sounds.correct();
                    onComplete?.();
                  }}
                  className="btn-gold font-display font-black text-xs sm:text-sm py-1.5 px-4 rounded-full shrink-0 cursor-pointer"
                >
                  Complete Station C ✓
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
