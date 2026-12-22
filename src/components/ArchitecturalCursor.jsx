import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const CURSOR_EASE = [0.16, 1, 0.3, 1];

function resolveCursorContext(target) {
  if (!target || typeof target.closest !== 'function') {
    return { mode: 'default', label: '', darkSurface: false };
  }

  // Suppress custom cursor overlay over form typing controls
  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return { mode: 'hidden', label: '', darkSurface: false };
  }

  const darkSurface = Boolean(
    target.closest(
      '[data-cinema-hero], [data-header-tone="dark"], [class*="bg-[#0"], [class*="bg-[#1"]',
    ),
  );

  // Explicit data-cursor attribute wins (e.g., BlueprintSlider "DRAG")
  const explicit = target.closest('[data-cursor]');
  if (explicit?.dataset.cursor) {
    return { mode: 'badge', label: explicit.dataset.cursor, darkSurface };
  }

  // 3D Three.js WebGL viewports
  if (target.closest('canvas')) {
    return { mode: 'badge', label: 'ORBIT', darkSurface };
  }

  // Photographic project case-study plates (only when wrapping an image, not inline text links)
  const projectLink = target.closest('a[href^="/projects/"]');
  if (projectLink && projectLink.querySelector('img')) {
    return { mode: 'badge', label: 'STUDY', darkSurface };
  }

  // Lightbox expand triggers
  const expandButton = target.closest('button[aria-label*="Inspect"], button[aria-label*="fullscreen"]');
  if (expandButton) {
    return { mode: 'badge', label: 'INSPECT', darkSurface };
  }

  // General clickable controls (links, buttons, tabs, sliders)
  if (target.closest('a, button, [role="button"], [role="tab"], [role="slider"]')) {
    return { mode: 'interactive', label: '', darkSurface };
  }

  return { mode: 'default', label: '', darkSurface };
}

export function ArchitecturalCursor() {
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ctx, setCtx] = useState({ mode: 'default', label: '', darkSurface: false });

  // Exact pointer coordinates centered for the hairline drafting reticle
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const reticleX = useSpring(rawX, { stiffness: 680, damping: 42, mass: 0.28 });
  const reticleY = useSpring(rawY, { stiffness: 680, damping: 42, mass: 0.28 });

  // Slight lag on contextual monospace coordinate pill
  const tagX = useSpring(rawX, { stiffness: 460, damping: 36, mass: 0.36 });
  const tagY = useSpring(rawY, { stiffness: 460, damping: 36, mass: 0.36 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    sync();
    finePointer.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);

    return () => {
      finePointer.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') {
        return;
      }
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setHasMoved(true);

      const next = resolveCursorContext(event.target);
      setCtx((prev) =>
        prev.mode === next.mode &&
        prev.label === next.label &&
        prev.darkSurface === next.darkSurface
          ? prev
          : next,
      );
    };

    const handleDown = () => setIsPressed(true);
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

  if (!enabled) {
    return null;
  }

  const isVisible = hasMoved && ctx.mode !== 'hidden';
  const isDarkTone = theme === 'dark' || ctx.darkSurface;
  const isInteractive = ctx.mode === 'interactive';
  const isBadge = ctx.mode === 'badge' && Boolean(ctx.label) && !isPressed;

  const reticleSize = isPressed ? 18 : isInteractive || isBadge ? 38 : 22;
  const ringBorderColor = isDarkTone
    ? isInteractive || isBadge
      ? 'rgba(200, 162, 116, 0.78)'
      : 'rgba(240, 237, 230, 0.36)'
    : isInteractive || isBadge
      ? 'rgba(140, 107, 74, 0.85)'
      : 'rgba(35, 31, 27, 0.32)';

  const tickColor = isDarkTone ? '#C8A274' : '#8C6B4A';

  return (
    <>
      {/* Precision Drafting Reticle Ring centered cleanly around the native pointer */}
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
          scale: isPressed ? 0.88 : 1,
        }}
        transition={{
          width: { duration: 0.22, ease: CURSOR_EASE },
          height: { duration: 0.22, ease: CURSOR_EASE },
          opacity: { duration: 0.16, ease: CURSOR_EASE },
          scale: { duration: 0.14, ease: CURSOR_EASE },
        }}
        className="fixed top-0 left-0 z-[140] pointer-events-none rounded-full"
      >
        <div
          className="w-full h-full rounded-full transition-colors duration-200 relative flex items-center justify-center"
          style={{
            border: `1px solid ${ringBorderColor}`,
            backgroundColor: isPressed
              ? isDarkTone
                ? 'rgba(200, 162, 116, 0.14)'
                : 'rgba(140, 107, 74, 0.12)'
              : 'transparent',
          }}
        >
          {/* Architectural top/bottom axis hairline ticks on hover focus */}
          {(isInteractive || isBadge) && (
            <>
              <span
                className="absolute -top-1 left-1/2 -translate-x-1/2 w-px h-1.5"
                style={{ backgroundColor: tickColor }}
              />
              <span
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-px h-1.5"
                style={{ backgroundColor: tickColor }}
              />
            </>
          )}
        </div>
      </motion.div>

      {/* Monospace Contextual Action Tag (DRAG / ORBIT / STUDY / INSPECT) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: tagX,
          y: tagY,
          translateX: '18px',
          translateY: '18px',
        }}
        initial={false}
        animate={{
          opacity: isVisible && isBadge ? 1 : 0,
          scale: isVisible && isBadge ? 1 : 0.92,
        }}
        transition={{ duration: 0.16, ease: CURSOR_EASE }}
        className="fixed top-0 left-0 z-[141] pointer-events-none"
      >
        <div
          className={`px-2.5 py-1 border shadow-sm transition-colors duration-150 ${
            isDarkTone
              ? 'bg-[#161618]/92 text-[#F0EDE6] border-[#C8A274]/55'
              : 'bg-[#231F1B]/95 text-[#FAF8F4] border-[#8C6B4A]/45'
          }`}
        >
          <span className="font-mono text-[10px] font-medium tracking-[0.16em] uppercase leading-none whitespace-nowrap">
            {ctx.label}
          </span>
        </div>
      </motion.div>
    </>
  );
}

export function MagneticAction({
  children,
  className = '',
  strength = 0.22,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 280, damping: 22 });
  const smoothY = useSpring(y, { stiffness: 280, damping: 22 });

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse' || !ref.current) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-9, Math.min(9, offsetX)));
    y.set(Math.max(-7, Math.min(7, offsetY)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: smoothX, y: smoothY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
