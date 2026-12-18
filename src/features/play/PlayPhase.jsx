// src/features/play/PlayPhase.jsx
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GuidedPractice      from './GuidedPractice.jsx';
import IndependentPractice from './IndependentPractice.jsx';
import TimedChallenge      from './TimedChallenge.jsx';
import BossBattle          from './BossBattle.jsx';
import Button              from '../../components/Button.jsx';
import { WORLDS, PLAY_MODES, XP_REWARDS } from '../../config/worlds.config.js';
import { generateModeQuestions } from '../../core/questions/questionFactory.js';
import { calcStars } from '../../core/questions/questionBank.js';
import { sounds } from '../../utils/audio.js';

function StarRow({ stars }) {
  return (
    <div className="star-rating" style={{ fontSize: '1.15rem', margin: 0 }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
      ))}
    </div>
  );
}

// ── World selector ────────────────────────────────────────────────────────
function WorldSelector({ onSelect, worldProgress, totalXp, onGoReflect }) {
  const totalStars = WORLDS.reduce((acc, w) => {
    const p = worldProgress[w.id];
    return acc + (p && p.correct !== undefined ? calcStars(p.correct, p.total || 1) : 0);
  }, 0);

  return (
    <div className="play-screen">
      <div className="w-full max-w-[980px] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div>
          <h2 className="font-display font-black text-xl sm:text-2xl text-white flex items-center gap-2">
            <span>🌍</span>
            <span>Choose Your World</span>
          </h2>
          <p className="text-xs sm:text-sm text-emerald-300 font-bold">
            10 Grade 4 Estimation Worlds · Earn stars across 4 play modes!
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3.5 py-1.5 text-sm sm:text-base font-display font-black text-amber-300">
            ⭐ {totalStars} / 30
          </div>
          <div className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3.5 py-1.5 text-sm sm:text-base font-display font-black text-purple-200">
            ✨ {totalXp} XP
          </div>
          <button
            onClick={() => { sounds.click(); onGoReflect?.(); }}
            className="btn-gold text-sm sm:text-base py-1.5 px-5 rounded-full cursor-pointer"
          >
            Reflect 📝
          </button>
        </div>
      </div>

      <div className="world-grid">
        {WORLDS.map((world) => {
          const prog = worldProgress[world.id] ?? {};
          const stars = prog.correct !== undefined ? calcStars(prog.correct ?? 0, prog.total ?? 1) : 0;
          return (
            <motion.div
              key={world.id}
              className="world-card glass-card"
              whileHover={{ y: -3, boxShadow: `0 8px 24px ${world.accent}44` }}
              onClick={() => { sounds.click(); onSelect(world); }}
              style={{ borderColor: `${world.accent}55`, cursor: 'pointer' }}
            >
              <div className="world-emoji">{world.emoji}</div>
              <div className="world-name" style={{ color: world.accent }}>{world.name}</div>
              <div className="world-desc">{world.description}</div>
              {prog.correct !== undefined && <StarRow stars={stars} />}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ── Mode selector ─────────────────────────────────────────────────────────
function ModeSelector({ world, onSelect, onBack }) {
  return (
    <div className="play-screen">
      <div className="w-full max-w-[580px] flex items-center justify-between shrink-0">
        <button
          onClick={() => { sounds.click(); onBack(); }}
          className="bg-white/10 hover:bg-white/20 border border-white/15 rounded-full px-4 py-1.5 text-xs sm:text-sm font-display font-bold text-white cursor-pointer"
        >
          ← All Worlds
        </button>
        <h2 className="font-display font-black text-lg sm:text-2xl text-white flex items-center gap-2">
          <span>{world.emoji}</span>
          <span style={{ color: world.accent }}>{world.name}</span>
        </h2>
        <span className="w-20 hidden sm:inline" />
      </div>

      <div className="mode-grid">
        {PLAY_MODES.map((mode) => (
          <motion.div
            key={mode.id}
            className="mode-card glass-card"
            whileHover={{ y: -2 }}
            onClick={() => { sounds.click(); onSelect(mode); }}
            style={{ cursor: 'pointer' }}
          >
            <div className="mode-icon">{mode.icon}</div>
            <div className="mode-name">{mode.name}</div>
            <div className="mode-desc">{mode.desc}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── World complete ────────────────────────────────────────────────────────
function WorldComplete({ world, result, onPlayAgain, onChooseWorld, onReflect }) {
  const stars = calcStars(result.correct, result.total);
  return (
    <div className="play-screen">
      <motion.div
        className="glass-card"
        style={{ maxWidth: 440, width: '100%', padding: '24px 28px', textAlign: 'center' }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div style={{ fontSize: '2.8rem', marginBottom: 6 }}>{world.emoji}</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', color: 'var(--gold)', marginBottom: 6, fontWeight: 800 }}>
          {world.name} Complete!
        </h2>
        <StarRow stars={stars} />
        <p style={{ margin: '10px 0', fontSize: '1rem', fontWeight: 700 }}>
          {result.correct} / {result.total} correct · {result.xp} XP
        </p>
        {result.boss && !result.lost && (
          <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', marginBottom: 4 }}>
            👑 Boss Defeated! +{XP_REWARDS.BOSS_WIN} XP
          </p>
        )}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 16 }}>
          <Button variant="outline" size="sm" onClick={onPlayAgain}>🔄 Again</Button>
          <Button variant="outline" size="sm" onClick={onChooseWorld}>🌍 Worlds</Button>
          <Button variant="primary" size="sm" onClick={onReflect}>📝 Reflect</Button>
        </div>
      </motion.div>
    </div>
  );
}

// ── Main PlayPhase ────────────────────────────────────────────────────────
export default function PlayPhase({
  onComplete,
  playNarration,
  worldProgress: extProgress,
  onWorldComplete,
  totalXp = 0,
}) {
  const [screen, setScreen] = useState('worlds');
  const [selectedWorld, setSelectedWorld] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [localProgress, setLocalProgress] = useState({});
  const [lastResult, setLastResult] = useState(null);

  const worldProgress = extProgress ?? localProgress;

  const handleWorldSelect = (w) => {
    setSelectedWorld(w);
    setScreen('modes');
  };

  const handleModeSelect = (m) => {
    setSelectedMode(m);
    setQuestions(generateModeQuestions(selectedWorld.id, m.questionCount, { excludeHard: m.id === 'guided' }));
    setScreen('playing');
  };

  const handleGameComplete = useCallback((result) => {
    setLastResult(result);
    setLocalProgress((prev) => ({ ...prev, [selectedWorld.id]: result }));
    onWorldComplete?.(selectedWorld.id, result);
    setScreen('worldComplete');
  }, [selectedWorld, onWorldComplete]);

  const renderGame = () => {
    const props = { questions, worldAccent: selectedWorld?.accent, onComplete: handleGameComplete, playNarration };
    switch (selectedMode?.id) {
      case 'guided':      return <GuidedPractice      {...props} />;
      case 'independent': return <IndependentPractice {...props} />;
      case 'timed':       return <TimedChallenge      {...props} />;
      case 'boss':        return <BossBattle          {...props} world={selectedWorld} />;
      default: return null;
    }
  };

  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col relative overflow-hidden">
      <AnimatePresence mode="wait">
        {screen === 'worlds' && (
          <motion.div
            key="worlds"
            className="w-full h-full flex-1 min-h-0 flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <WorldSelector
              onSelect={handleWorldSelect}
              worldProgress={worldProgress}
              totalXp={totalXp}
              onGoReflect={onComplete}
            />
          </motion.div>
        )}

        {screen === 'modes' && selectedWorld && (
          <motion.div
            key="modes"
            className="w-full h-full flex-1 min-h-0 flex flex-col"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <ModeSelector world={selectedWorld} onSelect={handleModeSelect} onBack={() => setScreen('worlds')} />
          </motion.div>
        )}

        {screen === 'playing' && (
          <motion.div
            key="playing"
            className="w-full h-full flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center justify-between gap-2 mb-2 w-full max-w-[900px] shrink-0 font-display font-bold text-sm sm:text-base text-slate-300">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { sounds.click(); setScreen('modes'); }}
                  className="bg-white/10 hover:bg-white/20 px-3.5 py-1 rounded-full text-white cursor-pointer"
                >
                  ← {selectedWorld?.emoji} {selectedWorld?.name}
                </button>
                <span>·</span>
                <span style={{ color: selectedWorld?.accent }}>{selectedMode?.icon} {selectedMode?.name}</span>
              </div>
            </div>
            {renderGame()}
          </motion.div>
        )}

        {screen === 'worldComplete' && lastResult && selectedWorld && (
          <motion.div
            key="complete"
            className="w-full h-full flex-1 min-h-0 flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <WorldComplete
              world={selectedWorld}
              result={lastResult}
              onPlayAgain={() => handleModeSelect(selectedMode)}
              onChooseWorld={() => setScreen('worlds')}
              onReflect={onComplete}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
