import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../../data/siteConfig.js';
import { OPENING_CALIBRATION_STAGES } from '../../data/homeData.js';
import { useTheme } from '../../context/ThemeContext.jsx';
import { DARK_PALETTE } from '../../theme/darkPalette.js';

const SHUTTER_EASE = [0.16, 1, 0.3, 1];

export function OpeningCurtain({ onRevealStart, onComplete }) {
  const { theme } = useTheme();
  const isDarkTheme = theme === 'dark';
  const accentStroke = isDarkTheme ? DARK_PALETTE.accent : '#C8A274';
  const shouldReduceMotion = useReducedMotion();
  const onRevealStartRef = useRef(onRevealStart);
  onRevealStartRef.current = onRevealStart;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const revealFiredRef = useRef(false);

  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState(() => (shouldReduceMotion ? 'done' : 'counting'));

  useEffect(() => {
    if (shouldReduceMotion) {
      onRevealStartRef.current?.();
      onCompleteRef.current?.();
      return;
    }

    let frameId = 0;
    const duration = 1550;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Expo-out deceleration so final digits lock crisply
      const eased = 1 - Math.pow(1 - progress, 2.75);
      setPercent(Math.round(eased * 100));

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
      const holdTimer = window.setTimeout(() => setPhase('lifting'), 190);
      return () => window.clearTimeout(holdTimer);
    }
    if (phase === 'lifting') {
      if (!revealFiredRef.current) {
        revealFiredRef.current = true;
        onRevealStartRef.current?.();
      }
      const doneTimer = window.setTimeout(() => {
        setPhase('done');
        onCompleteRef.current?.();
      }, 940);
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

  const isParting = phase === 'lifting';

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase('lifting')}
      className="fixed inset-0 z-[130] select-none cursor-pointer overflow-hidden pointer-events-auto"
    >
      {/* Top Split Architectural Shutter Blade */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isParting ? '-100%' : '0%' }}
        transition={{ duration: 0.9, ease: SHUTTER_EASE }}
        className={`absolute inset-x-0 top-0 h-1/2 overflow-hidden ${
          isDarkTheme
            ? 'bg-[var(--dk-canvas)] border-b border-[var(--dk-border-strong)]'
            : 'bg-[#09090B] border-b border-[#C8A274]/40'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(240,237,230,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,237,230,0.04) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />
        {/* Vertical Axis Guidelines */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.1, ease: SHUTTER_EASE }}
          className="hidden sm:block absolute left-[18%] top-0 bottom-0 w-px bg-[#F0EDE6]/10 origin-top"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.1, delay: 0.1, ease: SHUTTER_EASE }}
          className="hidden sm:block absolute right-[18%] top-0 bottom-0 w-px bg-[#F0EDE6]/10 origin-top"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-7 sm:pt-9 flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em]">
          <div className="flex items-center gap-2.5 text-[#F0EDE6]/90">
            <span className={`w-1.5 h-1.5 rounded-full ${isDarkTheme ? 'bg-[var(--dk-accent)]' : 'bg-[#C8A274]'}`} />
            <span>{SITE_CONFIG.brandName} // Studio</span>
          </div>
          <span className="hidden sm:inline text-[#968F85]">
            Architecture · Engineering · Construction
          </span>
        </div>
      </motion.div>

      {/* Bottom Split Architectural Shutter Blade */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isParting ? '100%' : '0%' }}
        transition={{ duration: 0.9, ease: SHUTTER_EASE }}
        className={`absolute inset-x-0 bottom-0 h-1/2 overflow-hidden flex flex-col justify-end ${
          isDarkTheme
            ? 'bg-[var(--dk-canvas)] border-t border-[var(--dk-border-strong)]'
            : 'bg-[#09090B] border-t border-[#C8A274]/40'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(240,237,230,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,237,230,0.04) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.1, ease: SHUTTER_EASE }}
          className="hidden sm:block absolute left-[18%] top-0 bottom-0 w-px bg-[#F0EDE6]/10 origin-bottom"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.1, delay: 0.1, ease: SHUTTER_EASE }}
          className="hidden sm:block absolute right-[18%] top-0 bottom-0 w-px bg-[#F0EDE6]/10 origin-bottom"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-7 sm:pb-9 flex items-center justify-between gap-4 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em]">
          <span className="text-[#968F85]">
            {percent >= 100 ? 'Aperture Ready' : 'Drafting Sequence'}
          </span>
          <span className="hidden md:inline text-[#F0EDE6]/38 text-[9.5px] tracking-[0.22em]">
            Click anywhere to enter
          </span>
          <span className="text-xl sm:text-2xl font-light text-[#F0EDE6] tabular-nums tracking-normal">
            {String(percent).padStart(2, '0')}%
          </span>
        </div>
      </motion.div>

      {/* Center Focal Assembly (Splits/Dissolves Cleanly as Blades Part) */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={
          isParting
            ? { opacity: 0, scale: 1.06, filter: 'blur(6px)' }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.48, ease: SHUTTER_EASE }}
        className="relative z-20 h-full w-full flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        {/* Expanding Center Horizon Split Seam */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isParting ? 1 : Math.max(0.14, percent / 100) }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent ${
            isDarkTheme ? 'via-[var(--dk-accent-70)]' : 'via-[#C8A274]/65'
          } to-transparent origin-center`}
        />

        {/* Multi-Pass Orthographic Cantilevered Pavilion Linework SVG */}
        <svg
          viewBox="0 0 320 74"
          className="w-56 sm:w-72 h-auto overflow-visible mb-4"
          fill="none"
        >
          <motion.line
            x1="12"
            y1="62"
            x2="308"
            y2="62"
            stroke="rgba(240,237,230,0.22)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: SHUTTER_EASE }}
          />
          {/* Main Cantilever Shell */}
          <motion.path
            d="M 52 62 L 52 20 L 268 20 L 268 32 L 164 32 L 164 62 M 96 32 L 96 62"
            stroke={accentStroke}
            strokeWidth="1.25"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.35, ease: SHUTTER_EASE }}
          />
          {/* Secondary Mullion Elevation Ticks */}
          <motion.path
            d="M 118 32 L 118 62 M 140 32 L 140 62 M 228 20 L 228 32"
            stroke="rgba(240,237,230,0.45)"
            strokeWidth="0.9"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.15, delay: 0.2, ease: SHUTTER_EASE }}
          />
          <motion.circle
            cx="52"
            cy="62"
            r="2.4"
            fill="#F0EDE6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          />
          <motion.circle
            cx="268"
            cy="20"
            r="2.6"
            fill={accentStroke}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.85 }}
          />
        </svg>

        {/* Optical Focus-Lock Brand Wordmark */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.32em', filter: 'blur(6px)' }}
          animate={{ opacity: 1, letterSpacing: '0.2em', filter: 'blur(0px)' }}
          transition={{ duration: 0.95, ease: SHUTTER_EASE }}
          className="font-display text-4xl sm:text-6xl lg:text-[4.8rem] font-normal uppercase text-[#F0EDE6]"
        >
          {SITE_CONFIG.brandName}
        </motion.p>

        {/* Sequential Discipline Calibration Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] mt-3">
          {OPENING_CALIBRATION_STAGES.map((stage) => {
            const active = percent >= stage.threshold;
            return (
              <span
                key={stage.code}
                className={`transition-colors duration-300 ${
                  active
                    ? isDarkTheme
                      ? 'text-[var(--dk-accent)]'
                      : 'text-[#C8A274]'
                    : 'text-[#F0EDE6]/25'
                }`}
              >
                {stage.code} · {stage.label}
              </span>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
