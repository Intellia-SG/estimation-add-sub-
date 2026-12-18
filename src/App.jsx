// src/App.jsx
import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import IntroScreen     from './components/IntroScreen.jsx';
import TopNav          from './components/TopNav.jsx';
import FloatingSymbols from './components/FloatingSymbols.jsx';

import WonderPhase   from './features/wonder/WonderPhase.jsx';
import StoryPhase    from './features/story/StoryPhase.jsx';
import SimulatePhase from './features/simulate/SimulatePhase.jsx';
import PlayPhase     from './features/play/PlayPhase.jsx';
import ReflectPhase  from './features/reflect/ReflectPhase.jsx';

import { useAudio } from './core/audio/useAudio.js';
import { resetSession } from './core/questions/questionFactory.js';

const PHASE_ORDER = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.25 } },
  exit:    { opacity: 0, transition: { duration: 0.18 } },
};

export default function App() {
  const [phase, setPhase] = useState('intro');
  const [slideInfo, setSlideInfo] = useState(null);
  const [simCompleted, setSimCompleted] = useState([false, false, false]);
  const [worldProgress, setWorldProgress] = useState({});
  const [xp, setXp] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const { audioEnabled, toggleAudio, playNarration, stop } = useAudio();

  const go = useCallback((targetPhase) => {
    stop();
    if (targetPhase !== 'story') setSlideInfo(null);
    setPhase(targetPhase);
  }, [stop]);

  const advance = useCallback(() => {
    stop();
    const idx = PHASE_ORDER.indexOf(phase);
    if (idx < PHASE_ORDER.length - 1) {
      const next = PHASE_ORDER[idx + 1];
      if (next !== 'story') setSlideInfo(null);
      setPhase(next);
    }
  }, [phase, stop]);

  const goHome = useCallback(() => {
    stop();
    resetSession();
    setSimCompleted([false, false, false]);
    setWorldProgress({});
    setXp(0);
    setBestStreak(0);
    setSlideInfo(null);
    setPhase('intro');
  }, [stop]);

  const restart = useCallback(() => {
    stop();
    resetSession();
    setSimCompleted([false, false, false]);
    setWorldProgress({});
    setXp(0);
    setBestStreak(0);
    setSlideInfo(null);
    setPhase('wonder');
  }, [stop]);

  const handleCompleteStation = useCallback((idx) => {
    setSimCompleted((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  }, []);

  const handleWorldComplete = useCallback((worldId, result) => {
    setWorldProgress((prev) => ({ ...prev, [worldId]: result }));
    if (result?.xp) setXp((x) => x + result.xp);
    if (result?.streak) setBestStreak((b) => Math.max(b, result.streak));
  }, []);

  const hasProgress =
    xp > 0 ||
    simCompleted.some(Boolean) ||
    Object.keys(worldProgress).length > 0;

  const audioProps = { playNarration, stop, audioEnabled };

  return (
    <div className="app-container">
      <FloatingSymbols />

      {phase !== 'intro' && (
        <TopNav
          phase={phase}
          audioEnabled={audioEnabled}
          onToggleAudio={toggleAudio}
          onHome={goHome}
          onGoPhase={go}
          slideInfo={phase === 'story' ? slideInfo : null}
          hasProgress={hasProgress}
        />
      )}

      <main className={`app-main ${phase === 'intro' ? '!pt-0' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full h-full flex-1 min-h-0 flex flex-col relative"
          >
            {phase === 'intro' && <IntroScreen onBegin={() => go('wonder')} />}
            {phase === 'wonder' && <WonderPhase onComplete={advance} {...audioProps} />}
            {phase === 'story' && (
              <StoryPhase
                onComplete={advance}
                onSlideChange={(current, total, section) => setSlideInfo({ current, total, section })}
                {...audioProps}
              />
            )}
            {phase === 'simulate' && (
              <SimulatePhase
                onComplete={advance}
                simCompleted={simCompleted}
                onCompleteStation={handleCompleteStation}
                {...audioProps}
              />
            )}
            {phase === 'play' && (
              <PlayPhase
                onComplete={advance}
                worldProgress={worldProgress}
                onWorldComplete={handleWorldComplete}
                totalXp={xp}
                {...audioProps}
              />
            )}
            {phase === 'reflect' && (
              <ReflectPhase
                onHome={goHome}
                onRestart={restart}
                totalXp={xp}
                bestStreak={bestStreak}
                simCompleted={simCompleted}
                worldProgress={worldProgress}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
