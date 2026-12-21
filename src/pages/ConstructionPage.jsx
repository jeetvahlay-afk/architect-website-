import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Check } from 'lucide-react';
import { constructionCapabilities, constructionStages } from '../data/constructionData';
import { projectsData } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { SceneViewport } from '../scenes/SceneViewport';
import { ConstructionStagesScene } from '../scenes/ConstructionStagesScene';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './ConstructionPage.css';

export function ConstructionPage() {
  useDocumentMeta({
    title: `Construction & Infrastructure | ${siteConfig.brandName}`,
    description:
      'Explore RK Architect construction capabilities, quality assurance, and interactive 3D structural stage visualization.',
  });

  const [activeStageId, setActiveStageId] = useState(1);
  const [resetTrigger, setResetTrigger] = useState(0);

  const activeStage =
    constructionStages.find((s) => s.id === activeStageId) || constructionStages[0];
  const constructionProjects = projectsData.filter((p) => p.category === 'Construction');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Primary Service — Construction</span>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)', maxWidth: '16ch' }}>
            Precision Civil &amp; Turnkey Construction.
          </h1>
          <p className="lead-text" style={{ marginTop: '1.5rem' }}>
            From substructure excavation to structural framing and final commissioning, RK Architect
            executes residential, commercial, and industrial builds with verifiable site discipline.
          </p>
        </div>
      </section>

      {/* Interactive 3D Construction Stage Visualization */}
      <section className="section section--dark" aria-label="Interactive Construction Stage Visualization">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div>
              <span className="eyebrow">Real-Time 3D Sequence</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Interactive Construction Progress Model
              </h2>
            </div>
            <button
              type="button"
              className="btn btn--outline-light"
              onClick={() => {
                setActiveStageId(1);
                setResetTrigger((n) => n + 1);
              }}
            >
              <RotateCcw size={16} /> Reset View
            </button>
          </div>

          <div className="construction-explorer">
            <div className="construction-explorer__canvas">
              <SceneViewport
                camera={{ position: activeStage.cameraPosition, fov: 40 }}
                fallbackTitle={`Stage ${activeStage.id}: ${activeStage.name}`}
                fallbackDescription={activeStage.summary}
                ariaLabel="Interactive 3D building showing construction stages"
              >
                <ConstructionStagesScene
                  stage={activeStage.id}
                  cameraPosition={activeStage.cameraPosition}
                  cameraTarget={activeStage.cameraTarget}
                  resetTrigger={resetTrigger}
                />
              </SceneViewport>
            </div>

            <div className="construction-explorer__panel">
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    marginBottom: '0.75rem',
                    color: 'var(--color-accent-light)',
                  }}
                >
                  <span>{activeStage.code}</span>
                  <span>{Math.round((activeStage.id / constructionStages.length) * 100)}% COMPLETE</span>
                </div>
                <div
                  style={{
                    height: '3px',
                    background: 'rgba(244, 241, 234, 0.14)',
                    marginBottom: '1.5rem',
                  }}
                >
                  <div
                    style={{
                      width: `${(activeStage.id / constructionStages.length) * 100}%`,
                      height: '100%',
                      background: 'var(--color-accent)',
                      transition: 'width 300ms ease',
                    }}
                  />
                </div>

                <div className="stage-selector" role="tablist" aria-label="Construction stages">
                  {constructionStages.map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={stage.id === activeStageId}
                      className={`stage-btn ${stage.id === activeStageId ? 'stage-btn--active' : ''}`}
                      onClick={() => setActiveStageId(stage.id)}
                    >
                      <span>
                        <strong style={{ fontFamily: 'var(--font-mono)', marginRight: '0.75rem' }}>
                          0{stage.id}
                        </strong>
                        {stage.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border-dark)', paddingTop: '1.25rem' }}>
                <p style={{ color: 'var(--color-text-inverse-muted)', fontSize: 'var(--text-sm)' }}>
                  {activeStage.summary}
                </p>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1rem 0 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    fontSize: 'var(--text-sm)',
                  }}
                >
                  {activeStage.deliverables.map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Check size={14} color="#c59b7d" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Quality */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Scope &amp; Execution</span>
          <h2 className="section-heading">Construction Capabilities</h2>
          <div className="capabilities-grid">
            {constructionCapabilities.map((cap) => (
              <div key={cap.title} className="capability-card">
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.75rem',
                    margin: '0 0 0.75rem',
                  }}
                >
                  {cap.title}
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Projects */}
      <section className="section section--sand">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <span className="eyebrow">Demonstration Case Studies</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Construction Portfolio
              </h2>
            </div>
            <Link to="/contact?category=Construction" className="btn btn--primary">
              Discuss a Construction Project <ArrowRight size={16} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '2rem',
            }}
          >
            {constructionProjects.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="project-feature-card">
                <div className="project-feature-card__media">
                  <img
                    src={project.image}
                    alt={project.name}
                    width={1200}
                    height={800}
                    loading="lazy"
                  />
                </div>
                <div className="project-feature-card__meta">
                  <span>{project.category}</span>
                  <span>{project.status}</span>
                </div>
                <h3 className="project-feature-card__title">{project.name}</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                  {project.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
