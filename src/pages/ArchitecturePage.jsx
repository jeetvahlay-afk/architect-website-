import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ARCHITECTURE_CONTENT } from '../data/divisions.js';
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
 * Architecture & Masterplanning page: masked editorial hero, parallax plate,
 * animated philosophy rules, 5-phase design explorer, and 3x2 gallery.
 */
export function ArchitecturePage() {
  const [activePhase, setActivePhase] = useState(0);
  const { getDivisionFeed } = useContentStore();
  const shouldReduceMotion = useReducedMotion();
  const current = ARCHITECTURE_CONTENT.designPhases[activePhase];
  const { tabListRef, bindControls } = useAutoSlide({
    count: ARCHITECTURE_CONTENT.designPhases.length,
    activeIndex: activePhase,
    setActiveIndex: setActivePhase,
  });

  return (
    <div className="korda">
      <section className="div-hero-light" aria-label="Architecture Division">
        <div className="div-hero-grid">
          <div>
            <MaskedHeadline className="div-hero-h1" style={{ marginTop: 0 }}>
              {ARCHITECTURE_CONTENT.title}
            </MaskedHeadline>
            <motion.p
              className="div-hero-lead"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: ARCH_EASE }}
            >
              {ARCHITECTURE_CONTENT.lead}
            </motion.p>
          </div>

          <ParallaxPlate
            src={ARCHITECTURE_CONTENT.heroImage}
            alt={ARCHITECTURE_CONTENT.heroAlt}
          />
        </div>
      </section>

      <section className="div-section is-dark" aria-label="Architectural Philosophy">
        <div className="div-inner">
          <Reveal>
            <div className="div-head" style={{ borderBottom: 0 }}>
              <div>
                <h2 className="div-title">Climate, Proportion &amp; Structure.</h2>
              </div>
              <p className="div-subtitle">
                Before form is drawn, each commission is studied through solar geometry, prevailing winds, structural rhythm, and human circulation.
              </p>
            </div>
          </Reveal>
          <HairlineRule color="rgba(147, 197, 253, 0.16)" />

          <div className="div-interactive-grid">
            <ParallaxPlate
              src={ARCHITECTURE_CONTENT.philosophyImage}
              alt="Cantilevered limestone and timber residence arranged around courtyard"
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {ARCHITECTURE_CONTENT.philosophy.map((item, idx) => (
                <Reveal key={item.num} delay={idx * 0.06}>
                  <div style={{ paddingBottom: 18 }}>
                    <h3
                      style={{
                        fontSize: 'clamp(19px, 1.6vw, 23px)',
                        fontWeight: 500,
                        color: '#ffffff',
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        marginTop: 6,
                        fontSize: 'var(--body-text-size)',
                        lineHeight: 1.55,
                        color: '#cbd5e1',
                      }}
                    >
                      {item.detail}
                    </p>
                    <HairlineRule
                      color="rgba(147, 197, 253, 0.16)"
                      style={{ marginTop: 18 }}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="div-section is-tinted" aria-label="Concept to Architecture">
        <div className="div-inner">
          <Reveal>
            <div className="div-head" style={{ borderBottom: 0 }}>
              <div>
                <h2 className="div-title">From Brief to Working Drawings.</h2>
              </div>
              <p className="div-subtitle">
                A transparent five-phase architectural workflow bridging initial site analysis, 3D massing, and coordinated GFC documentation.
              </p>
            </div>
          </Reveal>
          <HairlineRule />

          <div className="div-interactive-grid" {...bindControls}>
            <div
              ref={tabListRef}
              className="div-selector-list"
              role="tablist"
              aria-label="Design Phases"
            >
              {ARCHITECTURE_CONTENT.designPhases.map((phase, idx) => {
                const active = idx === activePhase;
                return (
                  <button
                    key={phase.num}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`div-selector-btn ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActivePhase(idx)}
                    onClick={() => setActivePhase(idx)}
                  >
                    {active && (
                      <motion.span
                        layoutId="arc-phase-rail"
                        className="div-selector-rail"
                        transition={{ duration: 0.32, ease: ARCH_EASE }}
                      />
                    )}
                    <span className="div-selector-num">{phase.num}</span>
                    <div>
                      <span className="div-selector-title">{phase.title}</span>
                      {active && (
                        <motion.p
                          className="div-selector-detail"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, ease: ARCH_EASE }}
                        >
                          {phase.summary}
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
                    <p className="div-detail-meta">Phase {current.num} Deliverable</p>
                    <p className="div-detail-summary-mobile">{current.summary}</p>
                    <p className="div-detail-note">{current.output}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <MobileSlideControls
              count={ARCHITECTURE_CONTENT.designPhases.length}
              activeIndex={activePhase}
              onSelect={setActivePhase}
              surface="light"
              label="Architecture phase slides"
            />
          </div>
        </div>
      </section>

      <section className="div-section" aria-label="Architectural Typologies">
        <div className="div-inner">
          <Reveal>
            <div className="div-head" style={{ borderBottom: 0 }}>
              <div>
                <h2 className="div-title">Residential, Commercial &amp; Masterplans.</h2>
              </div>
              <p className="div-subtitle">
                Each typology demands its own spatial hierarchy, structural span logic, and environmental response.
              </p>
            </div>
          </Reveal>
          <HairlineRule />

          <div className="div-matrix-grid">
            {ARCHITECTURE_CONTENT.typologies.map((typ, idx) => (
              <Reveal key={typ.title} delay={idx * 0.05} className="div-matrix-cell">
                <div className="div-matrix-top">
                  <span className="div-matrix-code">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="div-matrix-tag">TYPOLOGY</span>
                </div>
                <h3>{typ.title}</h3>
                <p>{typ.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DivisionGallerySection
        divisionSlug="architecture"
        title="Architecture & Spatial Gallery."
        subtitle="Selected residential villas, commercial landmarks, and masterplanning studies."
        items={getDivisionFeed('architecture')}
        surface="tinted"
      />

      <DivisionCtaBand
        title="Begin a site & feasibility study."
        subtitle="Share your plot location, local bylaws, or program brief to schedule an initial architectural consultation."
      />
    </div>
  );
}
