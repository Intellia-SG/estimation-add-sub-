// src/features/simulate/SimulatePhase.jsx
// Matches reference zip (data-collection-g8-main) 2-column SimulatePhase layout,
// adapted for Grade 4 Estimation with 3 aligned stations: A, B, and C.
import React, { useState, useEffect } from 'react';
import BakeSaleCounter from './simulations/BakeSaleCounter.jsx';
import FairBoothTracker from './simulations/FairBoothTracker.jsx';
import BookDrivePlanner from './simulations/BookDrivePlanner.jsx';
import { simulationStationNarration } from '../../utils/narration.js';
import { sounds } from '../../utils/audio.js';

const STATIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '🧁',
    name: 'Station A: Bake Sale Counter',
    sub: 'Pick trays from image & estimate sums',
    Comp: BakeSaleCounter,
  },
  {
    id: 1,
    letter: 'B',
    icon: '🎟️',
    name: 'Station B: Fair Booth Leftovers',
    sub: 'Track leftovers & catch math mistakes',
    Comp: FairBoothTracker,
  },
  {
    id: 2,
    letter: 'C',
    icon: '📚',
    name: 'Station C: Book Drive Planner',
    sub: 'Round 3-digit crates & 4-step check',
    Comp: BookDrivePlanner,
  },
];

export default function SimulatePhase({
  onComplete,
  simCompleted = [false, false, false],
  onCompleteStation,
  playNarration,
  stop,
}) {
  const [stationIdx, setStationIdx] = useState(0);
  const currentStation = STATIONS[stationIdx];
  const CurrentComp = currentStation.Comp;
  const completedCount = simCompleted.filter(Boolean).length;

  useEffect(() => {
    const segs = simulationStationNarration(stationIdx);
    if (segs.length) playNarration?.(segs);
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stationIdx]);

  const handleSelectStation = (i) => {
    sounds.click();
    stop?.();
    setStationIdx(i);
  };

  const handleStationFinished = () => {
    onCompleteStation?.(stationIdx);
    if (stationIdx < STATIONS.length - 1) {
      const nextUnfinished = STATIONS.findIndex((s, idx) => idx !== stationIdx && !simCompleted[idx]);
      if (nextUnfinished !== -1) {
        setStationIdx(nextUnfinished);
      }
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      {/* Main Simulation Stations Card */}
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,64px)-14px)] sim-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Cyan Accent Bar */}
        <div className="phase-band phase-band--simulate shrink-0 !mb-1" />

        {/* Card Header Title */}
        <h2 className="font-display font-black text-base sm:text-xl md:text-2xl text-white flex items-center gap-2 mb-2 shrink-0 text-center">
          <span className="text-xl sm:text-2xl">🧪</span>
          <span>Estimation Simulation Lab — 3 Real-World Stations</span>
        </h2>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 w-full items-stretch flex-1 min-h-0 overflow-y-auto md:overflow-hidden">
          {/* Left Column: Station A, B, C Tabs & Play Phase CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 shrink-0 md:overflow-hidden">
            <div className="flex flex-col gap-2">
              {STATIONS.map((st, i) => {
                const isSelected = stationIdx === i;
                const isDone = simCompleted[i];

                return (
                  <button
                    key={st.id}
                    onClick={() => handleSelectStation(i)}
                    className={`p-2.5 sm:p-3 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.35)] scale-[1.01]'
                        : isDone
                        ? 'border-emerald-400/45 bg-emerald-950/25 text-emerald-200 hover:border-emerald-400'
                        : 'border-purple-500/30 bg-[#13082b]/85 text-slate-200 hover:border-cyan-400/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500/30 text-cyan-200' : 'bg-white/10 text-white'
                        }`}
                      >
                        {st.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-black text-sm sm:text-base leading-tight truncate">
                          {st.name}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-slate-300 mt-0.5 truncate">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                    <span className="text-base sm:text-lg shrink-0 ml-1.5">
                      {isDone ? '✅' : '🔓'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Left CTA */}
            <div className="flex flex-col gap-1.5 mt-auto pt-1">
              <button
                onClick={() => {
                  sounds.click();
                  onComplete?.();
                }}
                className="btn-gold font-display font-black text-sm sm:text-base py-2.5 px-5 shadow-[0_0_22px_rgba(250,204,21,0.55)] hover:scale-[1.02] transition w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Play Phase!</span>
                <span>→</span>
              </button>
              <span className="text-xs sm:text-sm text-emerald-300 font-extrabold text-center leading-tight">
                {completedCount === 3
                  ? '✓ All 3 Stations Complete! Ready for 10 Worlds'
                  : `✓ ${completedCount} of 3 Stations Complete · Play Phase Unlocked`}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Station Workspace */}
          <div className="md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 flex flex-col justify-between shadow-inner flex-1 min-h-0 overflow-hidden">
            <div className="flex flex-col flex-1 min-h-0 justify-between overflow-hidden">
              {/* Station Workspace Header */}
              <div className="flex items-center justify-between border-b border-white/15 pb-1.5 mb-2 shrink-0 gap-2">
                <h3 className="font-display font-black text-base sm:text-lg md:text-xl text-cyan-300 flex items-center gap-2 truncate">
                  <span className="text-xl sm:text-2xl">{currentStation.icon}</span>
                  <span className="truncate">{currentStation.name}</span>
                </h3>
                <span className="font-display font-black text-xs sm:text-sm text-slate-200 bg-white/10 px-3 py-0.5 rounded-full border border-white/15 shrink-0">
                  Station {currentStation.letter} · {stationIdx + 1} of 3
                </span>
              </div>

              {/* Interactive Station Component */}
              <div className="flex-1 min-h-0 flex flex-col overflow-y-auto overflow-x-hidden pr-0.5">
                <CurrentComp
                  key={stationIdx}
                  onComplete={handleStationFinished}
                  alreadyDone={simCompleted[stationIdx]}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
