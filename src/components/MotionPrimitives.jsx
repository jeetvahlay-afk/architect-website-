import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="rk-scroll-progress fixed top-[67px] left-0 right-0 h-[1.5px] bg-[#8C6B4A] origin-left z-[60] pointer-events-none"
    />
  );
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 24,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.78,
        delay,
        ease: ARCHITECTURAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealLine({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) {
  if (immediate) {
    return (
      <span className="block overflow-hidden pt-[0.04em] -mt-[0.04em] pb-[0.16em] -mb-[0.16em] pr-[0.08em] -mr-[0.08em]">
        <motion.span
          initial={{ y: '108%', opacity: 0.01 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
          className={`block ${className}`}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className="block overflow-hidden pt-[0.04em] -mt-[0.04em] pb-[0.16em] -mb-[0.16em] pr-[0.08em] -mr-[0.08em]"
    >
      <motion.span
        variants={{
          hidden: { y: '105%', opacity: 0.01 },
          visible: { y: '0%', opacity: 1 },
        }}
        transition={{ duration: 0.7, delay, ease: ARCHITECTURAL_EASE }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

export function DraftRule({
  className = '',
  delay = 0,
  tone = 'light',
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.95, delay, ease: ARCHITECTURAL_EASE }}
      aria-hidden="true"
      className={`rk-draft-rule h-px w-full origin-left ${
        tone === 'dark' ? 'bg-[#FAF8F4]/16' : 'bg-[#231F1B]/12'
      } ${className}`}
    />
  );
}

export function CurtainMedia({
  children,
  className = '',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.45 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.95, delay, ease: ARCHITECTURAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.09 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.25, delay, ease: ARCHITECTURAL_EASE }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  className = '',
  offset = 32,
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={containerRef} className={`overflow-hidden relative ${className}`}>
      <motion.div style={{ y }} className="w-full h-[112%] -mt-[6%]">
        {children}
      </motion.div>
    </div>
  );
}

export function KineticMarquee({ items, className = '' }) {
  const loop = [...items, ...items];
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y border-[#231F1B]/12 bg-[#EFEBE3] py-5 select-none ${className}`}
    >
      <div className="rk-marquee-track items-center gap-12 pr-12">
        {loop.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-12 whitespace-nowrap font-mono text-xs tracking-[0.22em] uppercase text-[#524B43]"
          >
            <span>{label}</span>
            <span className="h-[3px] w-3 bg-[#8C6B4A]/65" />
          </span>
        ))}
      </div>
    </div>
  );
}
