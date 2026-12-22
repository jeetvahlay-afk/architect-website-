import { useState } from 'react';
import { ARCHITECTURE_CONTENT } from '../data/divisions.js';
import { useContentStore } from '../context/contentStore.js';
import { DivisionGallerySection } from '../components/divisions/DivisionGallerySection.jsx';
import { DivisionCtaBand } from '../components/divisions/DivisionCtaBand.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import '../styles/divisions.css';

/**
 * Architecture & Masterplanning page: spatial editorial hero, design philosophy,
 * 5-step concept-to-architecture sequence, typologies, and drawing comparison.
 */
export function ArchitecturePage() {
  const [activePhase, setActivePhase] = useState(0);
  const { getDivisionFeed } = useContentStore();
  const current = ARCHITECTURE_CONTENT.designPhases[activePhase];

  return (
    <div className="korda">
      <section className="div-hero-light" aria-label="Architecture Division">
        <div className="div-hero-grid">
          <Reveal>
            <h1 className="div-hero-h1">{ARCHITECTURE_CONTENT.title}</h1>
            <p className="div-hero-lead">{ARCHITECTURE_CONTENT.lead}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="div-hero-plate">
              <img
                src={ARCHITECTURE_CONTENT.heroImage}
                alt={ARCHITECTURE_CONTENT.heroAlt}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="div-section is-dark" aria-label="Architectural Philosophy">
        <div className="div-inner">
          <Reveal>
            <div className="div-head">
              <div>
                <h2 className="div-title">Climate, Proportion &amp; Structure.</h2>
              </div>
              <p className="div-subtitle">
                Before form is drawn, each commission is studied through solar geometry, prevailing winds, structural rhythm, and human circulation.
              </p>
            </div>
          </Reveal>

          <div className="div-interactive-grid">
            <div className="div-hero-plate">
              <img
                src={ARCHITECTURE_CONTENT.philosophyImage}
                alt="Cantilevered limestone and timber residence arranged around courtyard"
                loading="lazy"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {ARCHITECTURE_CONTENT.philosophy.map((item) => (
                <div
                  key={item.num}
                  style={{
                    paddingBottom: 18,
                    borderBottom: '1px solid rgba(147, 197, 253, 0.16)',
                  }}
                >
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
                      fontSize: 14.5,
                      lineHeight: 1.55,
                      color: '#cbd5e1',
                    }}
                  >
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="div-section is-tinted" aria-label="Concept to Architecture">
        <div className="div-inner">
          <Reveal>
            <div className="div-head">
              <div>
                <h2 className="div-title">From Brief to Working Drawings.</h2>
              </div>
              <p className="div-subtitle">
                A transparent five-phase architectural workflow bridging initial site analysis, 3D massing, and coordinated GFC documentation.
              </p>
            </div>
          </Reveal>

          <div className="div-interactive-grid">
            <div className="div-selector-list" role="tablist" aria-label="Design Phases">
              {ARCHITECTURE_CONTENT.designPhases.map((phase, idx) => {
                const active = idx === activePhase;
                return (
                  <button
                    key={phase.num}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`div-selector-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setActivePhase(idx)}
                  >
                    <span className="div-selector-num">{phase.num}</span>
                    <div>
                      <span className="div-selector-title">{phase.title}</span>
                      {active && <p className="div-selector-detail">{phase.summary}</p>}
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
                <p className="div-detail-meta">Phase {current.num} Deliverable</p>
                <p className="div-detail-note">{current.output}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="div-section" aria-label="Architectural Typologies">
        <div className="div-inner">
          <Reveal>
            <div className="div-head">
              <div>
                <h2 className="div-title">Residential, Commercial &amp; Masterplans.</h2>
              </div>
              <p className="div-subtitle">
                Each typology demands its own spatial hierarchy, structural span logic, and environmental response.
              </p>
            </div>
          </Reveal>

          <div className="div-matrix-grid">
            {ARCHITECTURE_CONTENT.typologies.map((typ) => (
              <div key={typ.title} className="div-matrix-cell">
                <h3>{typ.title}</h3>
                <p>{typ.detail}</p>
              </div>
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
