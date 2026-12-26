import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CONSTRUCTION_CONTENT } from '../data/divisions.js';
import { useContentStore } from '../context/contentStore.js';
import { useAutoSlide } from '../hooks/useAutoSlide.js';
import { MobileSlideControls } from '../components/ui/MobileSlideControls.jsx';
import { DivisionGallerySection } from '../components/divisions/DivisionGallerySection.jsx';
import { DivisionCtaBand } from '../components/divisions/DivisionCtaBand.jsx';
import {
  HairlineRule,
  MaskedHeadline,
  ParallaxPlate,
} from '../components/ui/MotionPrimitives.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import '../styles/divisions.css';

const ARCH_EASE = [0.22, 1, 0.36, 1];

/**
 * Construction division page: parallax hero, staggered tolerances,
 * animated 5-stage progression, structural matrix, and 3x2 gallery.
 */
export function ConstructionPage() {
  const [activeStage, setActiveStage] = useState(0);
  const { getDivisionFeed } = useContentStore();
  const shouldReduceMotion = useReducedMotion();
  const current = CONSTRUCTION_CONTENT.stages[activeStage];
  const { tabListRef, bindControls } = useAutoSlide({
    count: CONSTRUCTION_CONTENT.stages.length,
    activeIndex: activeStage,
    setActiveIndex: setActiveStage,
  });

  return (
    <div className="korda">
      <section className="div-hero-dark discipline-hero is-dark" aria-label="Construction Division">
        <div className="div-hero-grid">
          <div>
            <MaskedHeadline className="div-hero-h1" style={{ marginTop: 0 }}>
              {CONSTRUCTION_CONTENT.title}
            </MaskedHeadline>
            <motion.p
              className="div-hero-lead"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: ARCH_EASE }}
            >
              {CONSTRUCTION_CONTENT.lead}
            </motion.p>
          </div>

          <ParallaxPlate
            src={CONSTRUCTION_CONTENT.heroImage}
            alt={CONSTRUCTION_CONTENT.heroAlt}
          />
        </div>

        <div className="div-metrics-strip">
          {CONSTRUCTION_CONTENT.metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : 0.18 + idx * 0.06,
                ease: ARCH_EASE,
              }}
            >
              <p className="div-metric-label">{m.label}</p>
              <p className="div-metric-val">{m.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="div-section" aria-label="Construction Sequencing">
        <div className="div-inner">
          <Reveal>
            <div className="div-head" style={{ borderBottom: 0 }}>
              <div>
                <h2 className="div-title">Five-Stage Site Progression.</h2>
              </div>
              <p className="div-subtitle">
                Every structural pour, envelope seal, and MEP rough-in passes documented hold-point inspections before the next trade mobilizes.
              </p>
            </div>
          </Reveal>
          <HairlineRule />

          <div className="div-progress-track" aria-hidden="true">
            <motion.div
              className="div-progress-fill"
              animate={{
                scaleX: (activeStage + 1) / CONSTRUCTION_CONTENT.stages.length,
              }}
              transition={{ duration: 0.38, ease: ARCH_EASE }}
            />
          </div>

          <div className="div-interactive-grid" style={{ marginTop: 24 }} {...bindControls}>
            <div
              ref={tabListRef}
              className="div-selector-list"
              role="tablist"
              aria-label="Construction Stages"
            >
              {CONSTRUCTION_CONTENT.stages.map((stage, idx) => {
                const active = idx === activeStage;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`div-selector-btn ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveStage(idx)}
                    onClick={() => setActiveStage(idx)}
                  >
                    {active && (
                      <motion.span
                        layoutId="con-stage-rail"
                        className="div-selector-rail"
                        transition={{ duration: 0.32, ease: ARCH_EASE }}
                      />
                    )}
                    <span className="div-selector-num">{stage.num}</span>
                    <div>
                      <span className="div-selector-title">{stage.title}</span>
                      {active && (
                        <motion.p
                          className="div-selector-detail"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, ease: ARCH_EASE }}
                        >
                          {stage.summary}
                        </motion.p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="div-detail-card" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.32, ease: ARCH_EASE }}
                >
                  <div className="div-detail-media">
                    <img src={current.image} alt={current.title} loading="lazy" decoding="async" />
                  </div>
                  <div className="div-detail-body">
                    <p className="div-detail-meta">
                      Stage {current.num} &middot; {current.deliverable}
                    </p>
                    <p className="div-detail-summary-mobile">{current.summary}</p>
                    <p className="div-detail-note">
                      <strong>QA Hold Point:</strong> {current.qaGate}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <MobileSlideControls
              count={CONSTRUCTION_CONTENT.stages.length}
              activeIndex={activeStage}
              onSelect={setActiveStage}
              surface="light"
              label="Construction stage slides"
            />
          </div>
        </div>
      </section>

      <section className="div-section is-tinted" aria-label="Structural Systems and Craft">
        <div className="div-inner">
          <Reveal>
            <div className="div-head" style={{ borderBottom: 0 }}>
              <div>
                <h2 className="div-title">Built Precision on Site.</h2>
              </div>
              <p className="div-subtitle">
                Architectural intent survives only when formwork tolerances, waterproofing details, and structural steel joints are engineered together.
              </p>
            </div>
          </Reveal>
          <HairlineRule />

          <div className="div-matrix-grid">
            {CONSTRUCTION_CONTENT.systems.map((sys, idx) => (
              <Reveal key={sys.title} delay={idx * 0.05} className="div-matrix-cell">
                <div className="div-matrix-top">
                  <span className="div-matrix-code">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="div-matrix-tag">CIVIL SPECIFICATION</span>
                </div>
                <h3>{sys.title}</h3>
                <p>{sys.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DivisionGallerySection
        divisionSlug="construction"
        title="Construction & Site Gallery."
        subtitle="Selected RCC framing, steelwork, envelope cladding, and site execution studies."
        items={getDivisionFeed('construction')}
        surface="light"
      />

      <DivisionCtaBand
        title="Plan your turnkey civil build."
        subtitle="Share structural drawings, plot dimensions, or target mobilization dates with our site engineering desk."
      />
    </div>
  );
}
