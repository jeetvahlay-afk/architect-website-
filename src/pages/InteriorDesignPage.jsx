import { useState } from 'react';
import { INTERIOR_CONTENT } from '../data/divisions.js';
import { useContentStore } from '../context/contentStore.js';
import { DivisionGallerySection } from '../components/divisions/DivisionGallerySection.jsx';
import { DivisionCtaBand } from '../components/divisions/DivisionCtaBand.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import '../styles/divisions.css';

/**
 * Interior Design division page: atmospheric hero, interactive material & texture library,
 * spatial environments, and selected interior architecture projects.
 */
export function InteriorDesignPage() {
  const [activeMat, setActiveMat] = useState(0);
  const { getDivisionFeed } = useContentStore();
  const current = INTERIOR_CONTENT.materials[activeMat];

  return (
    <div className="korda">
      <section className="div-hero-dark discipline-hero is-dark" aria-label="Interior Design Division">
        <div className="div-hero-grid">
          <Reveal>
            <h1 className="div-hero-h1">{INTERIOR_CONTENT.title}</h1>
            <p className="div-hero-lead">{INTERIOR_CONTENT.lead}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="div-hero-plate">
              <img
                src={INTERIOR_CONTENT.heroImage}
                alt={INTERIOR_CONTENT.heroAlt}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="div-section" aria-label="Material and Texture Library">
        <div className="div-inner">
          <Reveal>
            <div className="div-head">
              <div>
                <h2 className="div-title">Honest Surfaces Built to Age.</h2>
              </div>
              <p className="div-subtitle">
                Every interior palette pairs natural stone, oil-rubbed timber, mineral plaster, and patinated metal calibrated for daylight and evening warmth.
              </p>
            </div>
          </Reveal>

          <div className="div-interactive-grid">
            <div className="div-selector-list" role="tablist" aria-label="Interior Materials">
              {INTERIOR_CONTENT.materials.map((mat, idx) => {
                const active = idx === activeMat;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`div-selector-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveMat(idx)}
                  >
                    <span className="div-selector-num">0{idx + 1}</span>
                    <div>
                      <span className="div-selector-title">{mat.name}</span>
                      {active && (
                        <p className="div-selector-detail">
                          {mat.finish} &mdash; {mat.application}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="div-detail-card" role="tabpanel">
              <div className="div-detail-media">
                <img src={current.image} alt={current.name} />
              </div>
              <div className="div-detail-body">
                <p className="div-detail-meta">
                  {current.category} &middot; {current.finish}
                </p>
                <p className="div-detail-note">
                  <strong>Lighting Pairing:</strong> {current.lighting}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="div-section is-tinted" aria-label="Interior Environments">
        <div className="div-inner">
          <Reveal>
            <div className="div-head">
              <div>
                <h2 className="div-title">Joinery, Daylight &amp; Atmosphere.</h2>
              </div>
              <p className="div-subtitle">
                From acoustic timber ceilings to monolithic stone kitchens, every interior element is detailed as part of the architecture itself.
              </p>
            </div>
          </Reveal>

          <div className="div-matrix-grid">
            {INTERIOR_CONTENT.environments.map((env) => (
              <div key={env.title} className="div-matrix-cell">
                <h3>{env.title}</h3>
                <p>{env.detail}</p>
              </div>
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
