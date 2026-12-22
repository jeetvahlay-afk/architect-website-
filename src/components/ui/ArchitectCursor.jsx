import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';

const CURSOR_EASE = [0.16, 1, 0.3, 1];

const DARK_SURFACE_SELECTOR =
  '.hero, .projects, .exec-section, .about, .contact, .discipline-card, .cad-compare-overlay.is-blueprint, .is-dark';

function canEnableDesktopCursor() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function resolveCursorContext(target) {
  if (!target || typeof target.closest !== 'function') {
    return { mode: 'default', label: '', darkSurface: false };
  }

  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return { mode: 'hidden', label: '', darkSurface: false };
  }

  const darkSurface = Boolean(target.closest(DARK_SURFACE_SELECTOR));

  const explicit = target.closest('[data-cursor]');
  if (explicit?.dataset.cursor) {
    return { mode: 'badge', label: explicit.dataset.cursor, darkSurface };
  }

  if (target.closest('canvas')) {
    return { mode: 'badge', label: 'INSPECT', darkSurface };
  }

  const projectLink = target.closest('a[href^="/projects/"]');
  if (projectLink && projectLink.querySelector('img')) {
    return { mode: 'badge', label: 'STUDY', darkSurface };
  }

  if (target.closest('a, button, [role="button"], [role="tab"], [role="slider"], .service-head')) {
    return { mode: 'interactive', label: '', darkSurface };
  }

  return { mode: 'default', label: '', darkSurface };
}

/**
 * Spring-damped CAD caliper reticle cursor with rotating diamond-to-bracket morph,
 * click shockwave pulse, and contextual action pill in FK Architects cobalt palette.
 */
export function ArchitectCursor() {
  const [enabled, setEnabled] = useState(() => canEnableDesktopCursor());
  const [hasMoved, setHasMoved] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [pulses, setPulses] = useState([]);
  const [ctx, setCtx] = useState({ mode: 'default', label: '', darkSurface: false });
  const pulseIdRef = useRef(0);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const dotX = useSpring(rawX, { stiffness: 1200, damping: 48, mass: 0.1 });
  const dotY = useSpring(rawY, { stiffness: 1200, damping: 48, mass: 0.1 });
  const reticleX = useSpring(rawX, { stiffness: 460, damping: 34, mass: 0.34 });
  const reticleY = useSpring(rawY, { stiffness: 460, damping: 34, mass: 0.34 });
  const tagX = useSpring(rawX, { stiffness: 320, damping: 30, mass: 0.42 });
  const tagY = useSpring(rawY, { stiffness: 320, damping: 30, mass: 0.42 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    finePointer.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);

    return () => {
      finePointer.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setHasMoved(true);

      const next = resolveCursorContext(event.target);
      setCtx((prev) =>
        prev.mode === next.mode &&
        prev.label === next.label &&
        prev.darkSurface === next.darkSurface
          ? prev
          : next
      );
    };

    const handleDown = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      setIsPressed(true);
      const id = ++pulseIdRef.current;
      setPulses((prev) => [...prev.slice(-3), { id, x: event.clientX, y: event.clientY }]);
    };

    const handleUp = () => setIsPressed(false);
    const handleLeave = () => {
      setHasMoved(false);
      setIsPressed(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isVisible = hasMoved && ctx.mode !== 'hidden';
  const isDarkTone = ctx.darkSurface;
  const isInteractive = ctx.mode === 'interactive';
  const isBadge = ctx.mode === 'badge' && Boolean(ctx.label) && !isPressed;
  const isFocused = isInteractive || isBadge;

  const reticleSize = isPressed ? 22 : isBadge ? 48 : isInteractive ? 42 : 26;
  const accentColor = isDarkTone ? '#93c5fd' : '#000392';
  const passiveRingColor = isDarkTone
    ? 'rgba(255, 255, 255, 0.42)'
    : 'rgba(3, 6, 56, 0.28)';
  const activeRingColor = isDarkTone
    ? 'rgba(147, 197, 253, 0.90)'
    : 'rgba(0, 3, 146, 0.85)';

  return (
    <>
      {/* 1. Zero-latency Precision CAD Center Crosshair Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        initial={false}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPressed ? 1.7 : isFocused ? 0.55 : 1,
        }}
        transition={{ duration: 0.14, ease: CURSOR_EASE }}
        className="fixed top-0 left-0 z-[10002] pointer-events-none"
      >
        <div
          className="w-1.5 h-1.5 rounded-full transition-colors duration-150"
          style={{
            backgroundColor: isFocused || isPressed ? accentColor : passiveRingColor,
          }}
        />
      </motion.div>

      {/* 2. Morphing CAD Reticle & Corner Framing Brackets */}
      <motion.div
        aria-hidden="true"
        style={{
          x: reticleX,
          y: reticleY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        initial={false}
        animate={{
          opacity: isVisible ? 1 : 0,
          width: reticleSize,
          height: reticleSize,
          rotate: isFocused ? 0 : 45,
          scale: isPressed ? 0.82 : 1,
        }}
        transition={{
          width: { type: 'spring', stiffness: 420, damping: 28 },
          height: { type: 'spring', stiffness: 420, damping: 28 },
          rotate: { duration: 0.34, ease: CURSOR_EASE },
          opacity: { duration: 0.16, ease: CURSOR_EASE },
          scale: { duration: 0.14, ease: CURSOR_EASE },
        }}
        className="fixed top-0 left-0 z-[10000] pointer-events-none"
      >
        <div
          className={`w-full h-full transition-all duration-200 relative ${
            isFocused ? 'rounded-sm' : 'rounded-full'
          }`}
          style={{
            border: isFocused
              ? `1px solid ${activeRingColor}`
              : `1px solid ${passiveRingColor}`,
            backgroundColor: isPressed
              ? isDarkTone
                ? 'rgba(147, 197, 253, 0.20)'
                : 'rgba(0, 3, 146, 0.14)'
              : isFocused
                ? isDarkTone
                  ? 'rgba(147, 197, 253, 0.10)'
                  : 'rgba(0, 3, 146, 0.06)'
                : 'transparent',
          }}
        >
          <span
            className="absolute -top-[2px] -left-[2px] w-2 h-2 border-t-[1.5px] border-l-[1.5px] transition-opacity duration-200"
            style={{ borderColor: accentColor, opacity: isFocused ? 1 : 0 }}
          />
          <span
            className="absolute -top-[2px] -right-[2px] w-2 h-2 border-t-[1.5px] border-r-[1.5px] transition-opacity duration-200"
            style={{ borderColor: accentColor, opacity: isFocused ? 1 : 0 }}
          />
          <span
            className="absolute -bottom-[2px] -left-[2px] w-2 h-2 border-b-[1.5px] border-l-[1.5px] transition-opacity duration-200"
            style={{ borderColor: accentColor, opacity: isFocused ? 1 : 0 }}
          />
          <span
            className="absolute -bottom-[2px] -right-[2px] w-2 h-2 border-b-[1.5px] border-r-[1.5px] transition-opacity duration-200"
            style={{ borderColor: accentColor, opacity: isFocused ? 1 : 0 }}
          />

          <span
            className="absolute -top-1 left-1/2 -translate-x-1/2 w-px h-1.5 transition-opacity duration-200"
            style={{ backgroundColor: accentColor, opacity: isFocused ? 0.9 : 0.35 }}
          />
          <span
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-px h-1.5 transition-opacity duration-200"
            style={{ backgroundColor: accentColor, opacity: isFocused ? 0.9 : 0.35 }}
          />
          <span
            className="absolute top-1/2 -left-1 -translate-y-1/2 h-px w-1.5 transition-opacity duration-200"
            style={{ backgroundColor: accentColor, opacity: isFocused ? 0.9 : 0.35 }}
          />
          <span
            className="absolute top-1/2 -right-1 -translate-y-1/2 h-px w-1.5 transition-opacity duration-200"
            style={{ backgroundColor: accentColor, opacity: isFocused ? 0.9 : 0.35 }}
          />
        </div>
      </motion.div>

      {/* 3. Tactile Click Caliper Shockwave Pulse */}
      <AnimatePresence>
        {pulses.map((pulse) => (
          <motion.div
            key={pulse.id}
            aria-hidden="true"
            initial={{
              x: pulse.x,
              y: pulse.y,
              translateX: '-50%',
              translateY: '-50%',
              width: 12,
              height: 12,
              opacity: 0.72,
              scale: 0.8,
            }}
            animate={{
              opacity: 0,
              scale: 3.4,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.44, ease: CURSOR_EASE }}
            onAnimationComplete={() =>
              setPulses((prev) => prev.filter((item) => item.id !== pulse.id))
            }
            className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border"
            style={{ borderColor: accentColor }}
          />
        ))}
      </AnimatePresence>

      {/* 4. Monospace Contextual Action Pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: tagX,
          y: tagY,
          translateX: '22px',
          translateY: '22px',
        }}
        className="fixed top-0 left-0 z-[10001] pointer-events-none"
      >
        <motion.div
          initial={false}
          animate={{
            opacity: isVisible && isBadge ? 1 : 0,
            scale: isVisible && isBadge ? 1 : 0.9,
            y: isVisible && isBadge ? 0 : 4,
          }}
          transition={{ duration: 0.18, ease: CURSOR_EASE }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 border shadow-md backdrop-blur-sm transition-colors duration-150 ${
            isDarkTone
              ? 'bg-[#020545]/92 text-[#ffffff] border-[#93c5fd]/70'
              : 'bg-[#030638]/94 text-[#ffffff] border-[#000392]/65'
          }`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: accentColor }}
          />
          <span className="font-mono text-[10px] font-medium tracking-[0.16em] uppercase leading-none whitespace-nowrap">
            {ctx.label}
          </span>
        </motion.div>
      </motion.div>
    </>
  );
}
