import { useState } from 'react';
import { CONSTRUCTION_CONTENT } from '../data/divisions.js';
import { useContentStore } from '../context/contentStore.js';
import { DivisionGallerySection } from '../components/divisions/DivisionGallerySection.jsx';
import { DivisionCtaBand } from '../components/divisions/DivisionCtaBand.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import '../styles/divisions.css';

/**
 * Construction division page: technical hero, interactive 5-stage build sequence,
 * craft & structural systems matrix, and selected construction studies.
 */
export function ConstructionPage() {
  const [activeStage, setActiveStage] = useState(0);
  const { getDivisionFeed } = useContentStore();
  const current = CONSTRUCTION_CONTENT.stages[activeStage];

  return (
    <div className="korda">
      <section className="div-hero-dark discipline-hero is-dark" aria-label="Construction Division">
        <div className="div-hero-grid">
          <Reveal>
            <h1 className="div-hero-h1">{CONSTRUCTION_CONTENT.title}</h1>
            <p className="div-hero-lead">{CONSTRUCTION_CONTENT.lead}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="div-hero-plate">
              <img
                src={CONSTRUCTION_CONTENT.heroImage}
                alt={CONSTRUCTION_CONTENT.heroAlt}
              />
            </div>
          </Reveal>
        </div>

        <div className="div-metrics-strip">
          {CONSTRUCTION_CONTENT.metrics.map((m) => (
            <div key={m.label}>
              <p className="div-metric-label">{m.label}</p>
              <p className="div-metric-val">{m.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="div-section" aria-label="Construction Sequencing">
        <div className="div-inner">
          <Reveal>
            <div className="div-head">
              <div>
                <h2 className="div-title">Five-Stage Site Progression.</h2>
              </div>
              <p className="div-subtitle">
                Every structural pour, envelope seal, and MEP rough-in passes documented hold-point inspections before the next trade mobilizes.
              </p>
            </div>
          </Reveal>

          <div className="div-interactive-grid">
            <div className="div-selector-list" role="tablist" aria-label="Construction Stages">
              {CONSTRUCTION_CONTENT.stages.map((stage, idx) => {
                const active = idx === activeStage;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`div-selector-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveStage(idx)}
                  >
                    <span className="div-selector-num">{stage.num}</span>
                    <div>
                      <span className="div-selector-title">{stage.title}</span>
                      {active && <p className="div-selector-detail">{stage.summary}</p>}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="div-detail-card" role="tabpanel">
              <div className="div-detail-media">
                <img src={current.image} alt={current.title} />
              </div>
              <div className="div-detail-body">
                <p className="div-detail-meta">
                  Stage {current.num} &middot; {current.deliverable}
                </p>
                <p className="div-detail-note">
                  <strong>QA Hold Point:</strong> {current.qaGate}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="div-section is-tinted" aria-label="Structural Systems and Craft">
        <div className="div-inner">
          <Reveal>
            <div className="div-head">
              <div>
                <h2 className="div-title">Built Precision on Site.</h2>
              </div>
              <p className="div-subtitle">
                Architectural intent survives only when formwork tolerances, waterproofing details, and structural steel joints are engineered together.
              </p>
            </div>
          </Reveal>

          <div className="div-matrix-grid">
            {CONSTRUCTION_CONTENT.systems.map((sys) => (
              <div key={sys.title} className="div-matrix-cell">
                <h3>{sys.title}</h3>
                <p>{sys.detail}</p>
              </div>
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
