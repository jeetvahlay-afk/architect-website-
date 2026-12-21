import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Check } from 'lucide-react';
import { constructionCapabilities, constructionStages } from '../data/constructionData';
import { projectsData, studioMedia } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { SceneViewport } from '../scenes/SceneViewport';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './ConstructionPage.css';

const ConstructionStagesScene = lazy(() =>
  import('../scenes/ConstructionStagesScene').then((m) => ({
    default: m.ConstructionStagesScene,
  }))
);

export function ConstructionPage() {
  useDocumentMeta({
    title: `Construction & Infrastructure | ${siteConfig.brandName}`,
    description:
      'Explore RK Architect civil construction capabilities, stage-gate engineering, and interactive 5-stage 3D building progression.',
    canonicalPath: '/construction',
  });

  const [activeStageId, setActiveStageId] = useState(1);
  const [resetTrigger, setResetTrigger] = useState(0);

  const activeStage =
    constructionStages.find((s) => s.id === activeStageId) || constructionStages[0];
  const constructionProjects = projectsData.filter((p) => p.category === 'Construction');

  return (
    <>
      <section className="dossier-header">
        <div className="container dossier-header__grid">
          <div>
            <span className="spec-label">01 — Primary Discipline: Construction</span>
            <h1 className="display-title" style={{ fontSize: 'var(--text-hero)', maxWidth: '15ch' }}>
              Civil &amp; Structural Execution.
            </h1>
            <p className="lead-text" style={{ marginTop: '1.25rem', marginBottom: '2rem' }}>
              From geotechnical foundation work and post-tensioned slabs to steel portal framing
              and building envelope commissioning, RK Architect executes residential, commercial,
              and industrial construction under disciplined engineering supervision.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="#construction-3d-sequence" className="btn btn--cobalt">
                Inspect 5-Stage 3D Sequence
              </a>
              <Link to="/contact?category=Construction" className="btn btn--outline">
                Commission a Build
              </Link>
            </div>
          </div>

          <div className="dossier-header__media">
            <img
              src={studioMedia.constructionCommercial}
              alt="Multi-level concrete and steel commercial structure during construction"
              width={1248}
              height={832}
            />
          </div>
        </div>
      </section>

      {/* Interactive 5-Stage 3D Construction Workspace */}
      <section
        id="construction-3d-sequence"
        className="band band--slate"
        aria-label="Interactive Construction Stage Visualization"
      >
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
              <span className="spec-label">Real-Time 3D Structural Sequencing</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Five-Stage Build Progression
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
              <RotateCcw size={15} /> Reset View
            </button>
          </div>

          <div className="stage-workspace">
            <div className="stage-workspace__canvas">
              <SceneViewport
                camera={{ position: activeStage.cameraPosition, fov: 40 }}
                fallbackTitle={`Stage ${activeStage.id}: ${activeStage.name}`}
                fallbackDescription={activeStage.summary}
                fallbackImage={studioMedia.constructionCommercial}
                ariaLabel="Interactive 3D building showing construction stages"
              >
                <Suspense fallback={null}>
                  <ConstructionStagesScene
                    stage={activeStage.id}
                    cameraPosition={activeStage.cameraPosition}
                    cameraTarget={activeStage.cameraTarget}
                    resetTrigger={resetTrigger}
                  />
                </Suspense>
              </SceneViewport>
            </div>

            <div className="stage-workspace__panel">
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    marginBottom: '0.75rem',
                    color: 'var(--color-cobalt-soft)',
                  }}
                >
                  <span>{activeStage.code}</span>
                  <span>
                    {Math.round((activeStage.id / constructionStages.length) * 100)}% COMPLETE
                  </span>
                </div>
                <div
                  style={{
                    height: '3px',
                    background: 'rgba(245, 243, 238, 0.14)',
                    marginBottom: '1.5rem',
                  }}
                >
                  <div
                    style={{
                      width: `${(activeStage.id / constructionStages.length) * 100}%`,
                      height: '100%',
                      background: 'var(--color-cobalt-soft)',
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

              <div style={{ borderTop: '1px solid var(--color-hairline-dark)', paddingTop: '1.25rem' }}>
                <p style={{ color: 'var(--color-ink-inverse-muted)', fontSize: 'var(--text-sm)' }}>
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
                      <Check size={14} color="#6f9ab5" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Matrix */}
      <section className="band">
        <div className="container">
          <span className="spec-label">Site Engineering Scope</span>
          <h2 className="section-heading">Construction Capabilities &amp; Quality Control</h2>
          <div className="scope-matrix">
            {constructionCapabilities.map((cap, idx) => (
              <div key={cap.title} className="scope-matrix__cell">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-cobalt)',
                  }}
                >
                  0{idx + 1}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.55rem',
                    fontWeight: 500,
                    margin: '0.5rem 0 0.75rem',
                  }}
                >
                  {cap.title}
                </h3>
                <p style={{ color: 'var(--color-ink-muted)', margin: 0 }}>{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Studies */}
      <section className="band band--stone">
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
              <span className="spec-label">Demonstration Portfolio</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Construction Studies
              </h2>
            </div>
            <Link to="/contact?category=Construction" className="btn btn--primary">
              Discuss a Construction Build <ArrowRight size={15} />
            </Link>
          </div>

          <div className="portfolio-strip">
            {constructionProjects.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="project-entry">
                <div className="project-entry__media">
                  <img
                    src={project.image}
                    alt={project.name}
                    width={1248}
                    height={832}
                    loading="lazy"
                  />
                </div>
                <div className="project-entry__meta">
                  <span>{project.category}</span>
                  <span>{project.area}</span>
                </div>
                <h3 className="project-entry__title">{project.name}</h3>
                <p style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>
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
