import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EXECUTION_HEADER, EXECUTION_STAGES } from '../../data/executionStages.js';
import { useAutoSlide } from '../../hooks/useAutoSlide.js';
import { MobileSlideControls } from '../ui/MobileSlideControls.jsx';
import { smoothScrollTo } from '../../lib/smoothScroll.js';

const STAGE_EASE = [0.22, 1, 0.36, 1];
const DESKTOP_BREAKPOINT = 960;

/**
 * Scroll-driven 7-stage Design To Execution progression paired with a sticky stage image plate.
 */
export function DesignToExecutionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const total = EXECUTION_STAGES.length;
  const activeStage = EXECUTION_STAGES[activeIndex] || EXECUTION_STAGES[0];
  const { tabListRef, bindControls } = useAutoSlide({
    count: total,
    activeIndex,
    setActiveIndex,
  });

  useEffect(() => {
    if (total <= 1 || shouldReduceMotion) return undefined;

    let rafId = 0;
    let cachedTop = 0;
    let cachedSpan = 1;

    const measureSection = () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;
      cachedTop = sectionEl.offsetTop;
      cachedSpan = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
    };

    const syncFromScroll = () => {
      rafId = 0;
      const sectionEl = sectionRef.current;
      if (!sectionEl || window.innerWidth <= DESKTOP_BREAKPOINT) return;

      const lenis = window.__lenis;
      const scrollY = lenis ? lenis.scroll : window.scrollY;
      const progress = Math.min(1, Math.max(0, (scrollY - cachedTop) / cachedSpan));
      const nextIdx = Math.round(progress * (total - 1));
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const requestSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncFromScroll);
    };

    const onResize = () => {
      measureSection();
      requestSync();
    };

    measureSection();
    syncFromScroll();

    let unbindLenis;
    const attachLenis = () => {
      const lenis = window.__lenis;
      if (lenis && typeof lenis.on === 'function') {
        lenis.on('scroll', requestSync);
        unbindLenis = () => lenis.off('scroll', requestSync);
      }
    };

    attachLenis();
    window.addEventListener('korda-lenis-ready', attachLenis);
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let ro;
    if (typeof ResizeObserver !== 'undefined' && sectionRef.current) {
      ro = new ResizeObserver(onResize);
      ro.observe(sectionRef.current);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      if (unbindLenis) unbindLenis();
      window.removeEventListener('korda-lenis-ready', attachLenis);
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', onResize);
    };
  }, [total, shouldReduceMotion]);

  const handleSelectStage = (idx) => {
    if (window.innerWidth <= DESKTOP_BREAKPOINT || shouldReduceMotion || !sectionRef.current) {
      setActiveIndex(idx);
      return;
    }
    const sectionEl = sectionRef.current;
    const top = sectionEl.offsetTop;
    const span = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
    const targetY = top + (idx / Math.max(1, total - 1)) * span;
    smoothScrollTo(targetY, { duration: 0.7 });
  };

  return (
    <section
      ref={sectionRef}
      id="execution"
      aria-label="Design to Execution Progression"
      className="exec-section exec-section--scroll-track"
    >
      <div className="exec-sticky">
        <div className="exec-inner">
          <div className="exec-head">
            <div>
              <h2 className="exec-title">{EXECUTION_HEADER.title}</h2>
            </div>
          </div>

          <div className="exec-rule" aria-hidden="true" />

          <div className="exec-grid" {...bindControls}>
            <div
              ref={tabListRef}
              className="exec-list"
              role="tablist"
              aria-label="Execution stages"
            >
              {EXECUTION_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectStage(idx)}
                    className={`exec-item ${isActive ? 'is-active' : ''}`}
                  >
                    <div className="exec-item-row">
                      <span className="exec-item-num">{stage.index}</span>
                      <div className="exec-item-body">
                        <div className="exec-item-head">
                          <h3 className="exec-item-title">{stage.title}</h3>
                          <ChevronDown
                            size={16}
                            strokeWidth={2}
                            className={`exec-item-chevron ${isActive ? 'is-open' : ''}`}
                            aria-hidden="true"
                          />
                        </div>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, ease: STAGE_EASE }}
                          >
                            <p className="exec-item-summary">{stage.summary}</p>
                            <div className="exec-item-mobile-media">
                              <img
                                src={stage.image}
                                alt={stage.imageAlt}
                                width={640}
                                height={360}
                                loading="lazy"
                                decoding="async"
                              />
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="exec-plate-col">
              <div className="exec-stage-plate">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.img
                    key={activeStage.index}
                    src={activeStage.image}
                    alt={activeStage.imageAlt}
                    width={960}
                    height={640}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: STAGE_EASE }}
                    loading="lazy"
                    decoding="async"
                    className="exec-stage-img"
                  />
                </AnimatePresence>
              </div>

              <div className="exec-plate-meta">
                <span className="exec-plate-stage">
                  Stage {activeStage.index} / 07 · {activeStage.title}
                </span>
                <span className="exec-plate-artifact">{activeStage.artifact}</span>
              </div>
              <p className="exec-plate-summary-mobile">{activeStage.summary}</p>
              <MobileSlideControls
                count={total}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
                surface="dark"
                label="Execution stage slides"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
