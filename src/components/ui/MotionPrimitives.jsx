import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const ARCH_EASE = [0.22, 1, 0.36, 1];

/**
 * Masked typographic slide-up reveal for section and hero headings.
 */
export function MaskedHeadline({
  as = 'h1',
  children,
  className = '',
  style,
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = motion[as] || motion.h1;

  return (
    <div style={{ overflow: 'hidden' }}>
      <Tag
        className={className}
        style={style}
        initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: ARCH_EASE }}
      >
        {children}
      </Tag>
    </div>
  );
}

/**
 * Scroll-scrubbed architectural image plate with subtle scale and vertical parallax.
 */
export function ParallaxPlate({ src, alt, className = 'div-hero-plate' }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1.08, 1]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['-3.5%', '3.5%']
  );

  return (
    <div ref={ref} className={className}>
      <motion.img
        src={src}
        alt={alt}
        style={{ scale, y, willChange: 'transform' }}
      />
    </div>
  );
}

/**
 * Architectural hairline rule drawing from left to right when entering viewport.
 */
export function HairlineRule({ color = 'var(--k-line-light)', style }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduceMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, ease: ARCH_EASE }}
      style={{
        width: '100%',
        height: 1,
        background: color,
        transformOrigin: 'left center',
        ...style,
      }}
    />
  );
}
