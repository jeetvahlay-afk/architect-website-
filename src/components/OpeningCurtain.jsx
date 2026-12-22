import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig.js';

const CURTAIN_EASE = [0.16, 1, 0.3, 1];

const CALIBRATION_STAGES = [
  { threshold: 0, code: '01', label: 'Structure' },
  { threshold: 34, code: '02', label: 'Spatial Form' },
  { threshold: 68, code: '03', label: 'Materiality' },
];

export function OpeningCurtain({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState(() => (shouldReduceMotion ? 'done' : 'counting'));

  useEffect(() => {
    if (shouldReduceMotion) {
      onCompleteRef.current?.();
      return;
    }

    let frameId = 0;
    const duration = 1450;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 2.35);
      const value = Math.round(eased * 100);
      setPercent(value);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setPhase((prev) => (prev === 'counting' ? 'ready' : prev));
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (phase === 'ready') {
      const holdTimer = window.setTimeout(() => setPhase('lifting'), 220);
      return () => window.clearTimeout(holdTimer);
    }
    if (phase === 'lifting') {
      const doneTimer = window.setTimeout(() => {
        setPhase('done');
        onCompleteRef.current?.();
      }, 780);
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        setPhase('lifting');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  if (phase === 'done' || shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: '0%' }}
      animate={{ y: phase === 'lifting' ? '-100%' : '0%' }}
      transition={{ duration: 0.74, ease: CURTAIN_EASE }}
      onClick={() => setPhase('lifting')}
      className="fixed inset-0 z-[130] bg-[#0B0B0C] text-[#F0EDE6] flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-7 sm:py-9 select-none cursor-pointer overflow-hidden"
    >
      {/* Subtle architectural drafting axis grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(240,237,230,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,237,230,0.035) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      {/* Top Metadata Datum Bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em]">
        <div className="flex items-center gap-2.5 text-[#F0EDE6]/88">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8A274]" />
          <span>{SITE_CONFIG.brandName} // Studio Monograph</span>
        </div>
        <span className="hidden sm:inline text-[#968F85]">
          Architecture · Construction · Interiors
        </span>
      </div>

      {/* Center Distinct RK Architect Elevation Sketch + Wordmark */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-6 my-auto">
        {/* Minimal Cantilever Elevation Linework Sketch */}
        <svg
          viewBox="0 0 260 56"
          className="w-48 sm:w-64 h-auto overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {/* Baseline Datum */}
          <line
            x1="10"
            y1="48"
            x2="250"
            y2="48"
            stroke="rgba(240,237,230,0.2)"
            strokeWidth="1"
          />
          {/* Cantilever structural frame drawing dynamically with progress */}
          <motion.path
            d="M 42 48 L 42 18 L 218 18 L 218 27 L 136 27 L 136 48 M 78 27 L 78 48"
            stroke="#C8A274"
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.25, ease: CURTAIN_EASE }}
          />
          <circle cx="42" cy="48" r="2.2" fill="#F0EDE6" />
          <circle cx="218" cy="18" r="2.2" fill="#C8A274" />
        </svg>

        <div className="space-y-3">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: CURTAIN_EASE }}
            className="font-display text-4xl sm:text-6xl lg:text-[4.6rem] font-normal tracking-[0.18em] uppercase text-[#F0EDE6]"
          >
            {SITE_CONFIG.brandName}
          </motion.p>

          {/* Progressive Three-Discipline Calibration Strip */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em]">
            {CALIBRATION_STAGES.map((stage) => {
              const active = percent >= stage.threshold;
              return (
                <span
                  key={stage.code}
                  className={`transition-colors duration-300 ${
                    active ? 'text-[#C8A274]' : 'text-[#F0EDE6]/25'
                  }`}
                >
                  {stage.code} · {stage.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="w-44 sm:w-60 h-[1.5px] bg-[#F0EDE6]/14 overflow-hidden">
          <div
            className="h-full bg-[#C8A274] transition-[width] duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Bottom Calibration & Skip Hint */}
      <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em]">
        <span className="text-[#968F85]">
          {percent >= 100 ? 'Datum Calibrated' : 'Calibrating Sequence'}
        </span>
        <span className="hidden md:inline text-[#F0EDE6]/35 text-[9.5px] tracking-[0.2em]">
          Click anywhere to enter
        </span>
        <span className="text-xl sm:text-2xl font-light text-[#F0EDE6] tabular-nums tracking-normal">
          {String(percent).padStart(2, '0')}%
        </span>
      </div>

      {/* Subtle Brushed Bronze Bottom Trailing Datum */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[1px] bg-[#C8A274]/55"
      />
    </motion.div>
  );
}
