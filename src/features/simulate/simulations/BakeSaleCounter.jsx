// src/features/simulate/simulations/BakeSaleCounter.jsx
// Station A: Real-world School Bake Sale Counter
import React, { useState, useMemo } from 'react';
import { sounds } from '../../../utils/audio.js';

const TRAYS = [
  { id: 'cupcakes', name: 'Cupcakes', emoji: '🧁', count: 48 },
  { id: 'cookies',  name: 'Cookies',  emoji: '🍪', count: 37 },
  { id: 'muffins',  name: 'Muffins',  emoji: '🫐', count: 62 },
  { id: 'brownies', name: 'Brownies', emoji: '🍫', count: 24 },
];

function roundTen(n) {
  return Math.round(n / 10) * 10;
}

function makeSumOptions(est) {
  const candidates = new Set([est]);
  for (const delta of [10, -10, 20, -20, 30]) {
    if (candidates.size >= 4) break;
    if (est + delta > 0) candidates.add(est + delta);
  }
  return [...candidates].sort((a, b) => a - b);
}

export default function BakeSaleCounter({ onComplete, alreadyDone = false }) {
  const [selectedIds, setSelectedIds] = useState(['cupcakes', 'cookies']);
  const [roundedChoices, setRoundedChoices] = useState({});
  const [roundErrorId, setRoundErrorId] = useState(null);
  const [estPick, setEstPick] = useState(null);

  const trayA = TRAYS.find((t) => t.id === selectedIds[0]) || TRAYS[0];
  const trayB = TRAYS.find((t) => t.id === selectedIds[1]) || TRAYS[1];
  const activePair = [trayA, trayB];

  const rA = roundTen(trayA.count);
  const rB = roundTen(trayB.count);
  const estimate = rA + rB;
  const exact = trayA.count + trayB.count;

  const bothRounded = roundedChoices[trayA.id] === rA && roundedChoices[trayB.id] === rB;
  const options = useMemo(() => makeSumOptions(estimate), [estimate]);

  const handleToggleTray = (id) => {
    sounds.click();
    if (selectedIds.includes(id)) return;
    setSelectedIds([selectedIds[1], id]);
    setRoundedChoices({});
    setRoundErrorId(null);
    setEstPick(null);
  };

  const handlePickRound = (tray, choice) => {
    const correct = roundTen(tray.count);
    if (choice === correct) {
      sounds.correct();
      setRoundErrorId(null);
      setRoundedChoices((prev) => ({ ...prev, [tray.id]: choice }));
    } else {
      sounds.wrong();
      setRoundErrorId(tray.id);
    }
  };

  const handlePickEstimate = (opt) => {
    setEstPick(opt);
    if (opt === estimate) {
      sounds.correct();
    } else {
      sounds.wrong();
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Scenario Strip */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2 shrink-0 flex-wrap">
        <span className="text-sm sm:text-base font-bold text-cyan-200">
          👆 Click any <strong className="text-amber-300">2 treat trays</strong> on the counter image!
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {alreadyDone && (
            <span className="text-xs font-black text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/40">
              ✓ Saved
            </span>
          )}
          <span className="text-sm font-mono font-black text-amber-300 bg-amber-400/15 px-3 py-0.5 rounded-full border border-amber-400/40">
            {trayA.emoji} {trayA.count} + {trayB.emoji} {trayB.count}
          </span>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        {/* Left: Interactive 2x2 Bake Sale Image Selector */}
        <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2 flex flex-col items-center justify-center min-h-0">
          <div className="relative w-full max-w-[265px] aspect-square rounded-xl overflow-hidden border-2 border-amber-400/40 shadow-lg">
            <img
              src="/assets/sim/sim_bake_sale.jpg"
              alt="Bake sale counter with cupcakes, cookies, muffins, and brownies"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
              {TRAYS.map((tray) => {
                const isSelected = selectedIds.includes(tray.id);
                return (
                  <button
                    key={tray.id}
                    onClick={() => handleToggleTray(tray.id)}
                    className={`relative flex flex-col justify-between p-1.5 transition-all cursor-pointer border ${
                      isSelected
                        ? 'border-2 border-amber-300 bg-amber-400/15 shadow-[inset_0_0_16px_rgba(250,204,21,0.45)]'
                        : 'border-white/10 bg-black/15 hover:bg-black/5'
                    }`}
                  >
                    <span
                      className={`self-start px-2 py-0.5 rounded-md text-xs font-display font-black leading-tight shadow ${
                        isSelected
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-[#120728]/90 text-white border border-white/25'
                      }`}
                    >
                      {tray.emoji} {tray.name}
                    </span>
                    <span
                      className={`self-end px-2.5 py-0.5 rounded-full text-sm font-mono font-black leading-tight shadow ${
                        isSelected
                          ? 'bg-emerald-400 text-slate-950'
                          : 'bg-[#120728]/90 text-amber-300 border border-amber-400/40'
                      }`}
                    >
                      {tray.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 font-bold mt-1.5 text-center">
            Picked: <span className="text-amber-300">{trayA.name} ({trayA.count})</span> &amp;{' '}
            <span className="text-cyan-300">{trayB.name} ({trayB.count})</span>
          </p>
        </div>

        {/* Right: Step 1 & Step 2 */}
        <div className="md:col-span-7 flex flex-col justify-between gap-2 min-h-0">
          {/* Step 1: Round both selected items */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-sm text-amber-300 uppercase tracking-wide">
                Step 1: Round Each Tray to Nearest 10
              </span>
              {bothRounded && (
                <span className="text-xs font-black text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full">
                  ✓ Both Rounded!
                </span>
              )}
            </div>

            {activePair.map((tray) => {
              const lo = Math.floor(tray.count / 10) * 10;
              const hi = lo + 10;
              const correct = roundTen(tray.count);
              const isSolved = roundedChoices[tray.id] === correct;
              const pct = ((tray.count - lo) / 10) * 100;
              const distLo = tray.count - lo;
              const distHi = hi - tray.count;

              return (
                <div key={tray.id} className="bg-[#0b041c] border border-white/15 rounded-xl p-2 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm font-bold gap-2">
                    <span>
                      {tray.emoji} {tray.name}:{' '}
                      <strong className="text-amber-300 font-mono text-base">{tray.count}</strong>
                    </span>
                    <div className="flex items-center gap-2">
                      {[lo, hi].map((ten) => {
                        const chosen = isSolved && ten === correct;
                        return (
                          <button
                            key={ten}
                            onClick={() => handlePickRound(tray, ten)}
                            disabled={isSolved}
                            className={`px-3 py-1 rounded-lg font-mono font-black text-sm border transition cursor-pointer ${
                              chosen
                                ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow'
                                : 'bg-white/10 hover:bg-amber-400/20 text-white border-white/25'
                            }`}
                          >
                            {ten} {chosen ? '✓' : ''}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mini Number Line Bar */}
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-200">
                    <span>{lo}</span>
                    <div className="relative flex-1 h-2.5 bg-white/10 rounded-full">
                      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/40" />
                      <div
                        style={{ left: `calc(${pct}% - 6px)` }}
                        className={`absolute -top-0.5 w-3.5 h-3.5 rounded-full border border-white shadow ${
                          isSolved ? 'bg-emerald-400' : 'bg-amber-400'
                        }`}
                      />
                    </div>
                    <span>{hi}</span>
                  </div>

                  {roundErrorId === tray.id && !isSolved && (
                    <p className="text-xs sm:text-sm text-rose-300 font-bold">
                      Hint: {tray.count} is only {Math.min(distLo, distHi)} steps from {correct}!
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Step 2: Estimate the Sum */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-2 flex-1 justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-black text-sm text-amber-300 uppercase tracking-wide">
                Step 2: Add Rounded Tens
              </span>
              <span className="font-mono font-black text-base text-cyan-300">
                {bothRounded ? `${rA} + ${rB} = ?` : 'Round both trays above'}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {options.map((opt) => {
                const isPicked = estPick === opt;
                const isRight = opt === estimate;
                return (
                  <button
                    key={opt}
                    disabled={!bothRounded}
                    onClick={() => handlePickEstimate(opt)}
                    className={`py-2 rounded-xl font-mono font-black text-base border-2 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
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

            {estPick === estimate ? (
              <div className="bg-emerald-950/90 border border-emerald-400/70 rounded-xl px-3 py-2 flex items-center justify-between gap-2 fade-in-up">
                <span className="text-xs sm:text-sm font-bold text-emerald-200">
                  ✓ Estimate: <strong className="text-amber-300">{estimate}</strong> · Exact:{' '}
                  <strong className="text-white">{exact}</strong> ({Math.abs(exact - estimate)} apart!)
                </span>
                <button
                  onClick={() => {
                    sounds.correct();
                    onComplete?.();
                  }}
                  className="btn-gold font-display font-black text-xs sm:text-sm py-1.5 px-4 rounded-full shrink-0 cursor-pointer"
                >
                  Complete Station A ✓
                </button>
              </div>
            ) : estPick !== null ? (
              <p className="text-sm text-rose-300 font-bold text-center">
                Not quite! Add {rA} + {rB} carefully.
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-slate-300 font-semibold text-center">
                Round both trays above, then tap the estimated total!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
