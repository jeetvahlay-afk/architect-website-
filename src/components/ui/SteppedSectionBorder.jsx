import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const PILLARS = [
  { id: 1, heightPct: '24%', range: [0, 0.7] },
  { id: 2, heightPct: '48%', range: [0.1, 0.8] },
  { id: 3, heightPct: '74%', range: [0.2, 0.9] },
  { id: 4, heightPct: '100%', range: [0.3, 1] },
];

function PillarStep({ pillar, scrollYProgress, shouldReduceMotion, fill }) {
  const scaleY = useTransform(scrollYProgress, pillar.range, [0, 1]);

  return (
    <motion.div
      className="stepped-border-pillar"
      style={{
        height: pillar.heightPct,
        backgroundColor: fill,
        transformOrigin: 'bottom center',
        scaleY: shouldReduceMotion ? 1 : scaleY,
      }}
    />
  );
}

/**
 * 4-step ascending architectural staircase divider whose pillars rise on scroll.
 */
export function SteppedSectionBorder({
  fill = 'var(--k-black)',
  background = 'transparent',
  flip = false,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 94%', 'start 52%'],
  });

  return (
    <div
      ref={ref}
      className={`stepped-border${flip ? ' is-flipped' : ''}`}
      style={{ background }}
      aria-hidden="true"
    >
      <div className="stepped-border-grid">
        {PILLARS.map((pillar) => (
          <PillarStep
            key={pillar.id}
            pillar={pillar}
            scrollYProgress={scrollYProgress}
            shouldReduceMotion={Boolean(shouldReduceMotion)}
            fill={fill}
          />
        ))}
      </div>
      <div className="stepped-border-seam" style={{ backgroundColor: fill }} />
    </div>
  );
}
