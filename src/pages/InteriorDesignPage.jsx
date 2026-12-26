import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { INTERIOR_CONTENT } from '../data/divisions.js';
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
 * Interior Design division page: parallax twilight hero, tactile material
 * switcher with AnimatePresence dissolves, environments matrix, and 3x2 gallery.
 */
export function InteriorDesignPage() {
  const [activeMat, setActiveMat] = useState(0);
  const { getDivisionFeed } = useContentStore();
  const shouldReduceMotion = useReducedMotion();
  const current = INTERIOR_CONTENT.materials[activeMat];
  const { tabListRef, bindControls } = useAutoSlide({
    count: INTERIOR_CONTENT.materials.length,
    activeIndex: activeMat,
    setActiveIndex: setActiveMat,
  });

  return (
    <div className="korda">
      <section className="div-hero-dark discipline-hero is-dark" aria-label="Interior Design Division">
        <div className="div-hero-grid">
          <div>
            <MaskedHeadline className="div-hero-h1" style={{ marginTop: 0 }}>
              {INTERIOR_CONTENT.title}
            </MaskedHeadline>
            <motion.p
              className="div-hero-lead"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: ARCH_EASE }}
            >
              {INTERIOR_CONTENT.lead}
            </motion.p>
          </div>

          <ParallaxPlate
            src={INTERIOR_CONTENT.heroImage}
            alt={INTERIOR_CONTENT.heroAlt}
          />
        </div>
      </section>

      <section className="div-section" aria-label="Material and Texture Library">
        <div className="div-inner">
          <Reveal>
            <div className="div-head" style={{ borderBottom: 0 }}>
              <div>
                <h2 className="div-title">Honest Surfaces Built to Age.</h2>
              </div>
              <p className="div-subtitle">
                Every interior palette pairs natural stone, oil-rubbed timber, mineral plaster, and patinated metal calibrated for daylight and evening warmth.
              </p>
            </div>
          </Reveal>
          <HairlineRule />

          <div className="div-interactive-grid" {...bindControls}>
            <div
              ref={tabListRef}
              className="div-selector-list"
              role="tablist"
              aria-label="Interior Materials"
            >
              {INTERIOR_CONTENT.materials.map((mat, idx) => {
                const active = idx === activeMat;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`div-selector-btn ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveMat(idx)}
                    onClick={() => setActiveMat(idx)}
                  >
                    {active && (
                      <motion.span
                        layoutId="int-mat-rail"
                        className="div-selector-rail"
                        transition={{ duration: 0.32, ease: ARCH_EASE }}
                      />
                    )}
                    <span className="div-selector-num">0{idx + 1}</span>
                    <div>
                      <span className="div-selector-title">{mat.name}</span>
                      {active && (
                        <motion.p
                          className="div-selector-detail"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, ease: ARCH_EASE }}
                        >
                          {mat.finish} &mdash; {mat.application}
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
                  key={current.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35, ease: ARCH_EASE }}
                >
                  <div className="div-detail-media">
                    <img src={current.image} alt={current.name} loading="lazy" decoding="async" />
                  </div>
                  <div className="div-detail-body">
                    <p className="div-detail-meta">
                      {current.category} &middot; {current.finish}
                    </p>
                    <p className="div-detail-summary-mobile">{current.application}</p>
                    <p className="div-detail-note">
                      <strong>Lighting Pairing:</strong> {current.lighting}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <MobileSlideControls
              count={INTERIOR_CONTENT.materials.length}
              activeIndex={activeMat}
              onSelect={setActiveMat}
              surface="light"
              label="Interior material slides"
            />
          </div>
        </div>
      </section>

      <section className="div-section is-tinted" aria-label="Interior Environments">
        <div className="div-inner">
          <Reveal>
            <div className="div-head" style={{ borderBottom: 0 }}>
              <div>
                <h2 className="div-title">Joinery, Daylight &amp; Atmosphere.</h2>
              </div>
              <p className="div-subtitle">
                From acoustic timber ceilings to monolithic stone kitchens, every interior element is detailed as part of the architecture itself.
              </p>
            </div>
          </Reveal>
          <HairlineRule />

          <div className="div-matrix-grid">
            {INTERIOR_CONTENT.environments.map((env, idx) => (
              <Reveal key={env.title} delay={idx * 0.05} className="div-matrix-cell">
                <div className="div-matrix-top">
                  <span className="div-matrix-code">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="div-matrix-tag">INTERIOR ENVIRONMENT</span>
                </div>
                <h3>{env.title}</h3>
                <p>{env.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DivisionGallerySection
        divisionSlug="interior-design"
        title="Interior Architecture Gallery."
        subtitle="Selected living pavilions, custom millwork, stone detailing, and lighting compositions."
        items={getDivisionFeed('interior-design')}
        surface="light"
      />

      <DivisionCtaBand
        title="Commission a turnkey interior."
        subtitle="Share floor plans, room counts, or fit-out timelines with our interior design and millwork team."
      />
    </div>
  );
}
