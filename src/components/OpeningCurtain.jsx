import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig.js';

const CURTAIN_EASE = [0.16, 1, 0.3, 1];

export function OpeningCurtain({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState(() => (shouldReduceMotion ? 'done' : 'counting'));

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete?.();
      return;
    }

    let frameId = 0;
    const duration = 1250;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Fast start, deliberate easing toward 100%
      const eased = 1 - Math.pow(1 - progress, 2.4);
      const value = Math.round(eased * 100);
      setPercent(value);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setPhase('ready');
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [shouldReduceMotion, onComplete]);

  useEffect(() => {
    if (phase === 'ready') {
      const holdTimer = window.setTimeout(() => setPhase('lifting'), 180);
      return () => window.clearTimeout(holdTimer);
    }
    if (phase === 'lifting') {
      const doneTimer = window.setTimeout(() => {
        setPhase('done');
        onComplete?.();
      }, 760);
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase, onComplete]);

  if (phase === 'done' || shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: '0%' }}
      animate={{ y: phase === 'lifting' ? '-100%' : '0%' }}
      transition={{ duration: 0.72, ease: CURTAIN_EASE }}
      onClick={() => {
        setPhase('lifting');
      }}
      className="fixed inset-0 z-[130] bg-[#080809] text-[#F0EDE6] flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-7 sm:py-9 select-none cursor-pointer"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em]">
        <div className="flex items-center gap-2.5 text-[#F0EDE6]/85">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8A274]" />
          <span>{SITE_CONFIG.brandName} // Studio</span>
        </div>
        <span className="hidden sm:inline text-[#968F85]">
          Architecture · Construction · Interiors
        </span>
      </div>

      {/* Centered Brand & Discipline Lockup */}
      <div className="flex flex-col items-center text-center space-y-4">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: CURTAIN_EASE }}
          className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-normal tracking-[0.18em] uppercase text-[#F0EDE6]"
        >
          {SITE_CONFIG.brandName}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#C8A274]"
        >
          Architecture / Construction / Interiors
        </motion.p>
        <div className="w-40 sm:w-52 h-[2px] bg-[#F0EDE6]/15 overflow-hidden mt-2">
          <div
            className="h-full bg-[#F0EDE6] transition-[width] duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em]">
        <span className="text-[#968F85]">
          {percent >= 100 ? 'Ready' : 'Loading Sequence'}
        </span>
        <span className="text-xl sm:text-2xl font-light text-[#F0EDE6] tabular-nums tracking-normal">
          {percent}%
        </span>
      </div>
    </motion.div>
  );
}
