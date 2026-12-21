import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Moon, RotateCcw, Sun } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SceneViewport } from '../scenes/SceneViewport';
import { ARCHITECTURE_FLOORS } from '../data/architectureData';
import { ArchitectureExplorerScene } from '../scenes/ArchitectureExplorerScene';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ArchitecturePage() {
  useDocumentMeta({
    title: `Architecture & Planning | ${siteConfig.brandName}`,
    description:
      'Foundational architectural planning and interactive 3D floor-by-floor building explorer for RK Architect.',
  });

  const [selectedFloor, setSelectedFloor] = useState(null);
  const [lightingMode, setLightingMode] = useState('day');
  const [resetTrigger, setResetTrigger] = useState(0);

  const activeFloorObj = ARCHITECTURE_FLOORS.find((f) => f.id === selectedFloor);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Discipline 02 — Foundation Ready</span>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)', maxWidth: '16ch' }}>
            Architecture &amp; Spatial Planning.
          </h1>
          <p className="lead-text" style={{ marginTop: '1.5rem' }}>
            Structural clarity, passive daylighting, and site-responsive massing. Detailed
            service copy and verified architectural case studies will be finalized after the
            Construction milestone review.
          </p>
          <span className="placeholder-tag" style={{ marginTop: '1rem' }}>
            Architecture Foundation — Pending Client Content Approval
          </span>
        </div>
      </section>

      <section className="section section--dark">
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
              <span className="eyebrow">Interactive 3D Building Explorer</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Floor Selection &amp; Massing Study
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`scene-ctrl-btn ${lightingMode === 'day' ? 'scene-ctrl-btn--active' : ''}`}
                onClick={() => setLightingMode('day')}
              >
                <Sun size={14} /> Day
              </button>
              <button
                type="button"
                className={`scene-ctrl-btn ${lightingMode === 'dusk' ? 'scene-ctrl-btn--active' : ''}`}
                onClick={() => setLightingMode('dusk')}
              >
                <Moon size={14} /> Dusk
              </button>
              <button
                type="button"
                className="scene-ctrl-btn"
                onClick={() => {
                  setSelectedFloor(null);
                  setResetTrigger((n) => n + 1);
                }}
              >
                <RotateCcw size={14} /> Reset View
              </button>
            </div>
          </div>

          <div className="construction-explorer">
            <div className="construction-explorer__canvas">
              <SceneViewport
                camera={{ position: [12, 6, 12], fov: 40 }}
                fallbackTitle="Interactive 3D Architectural Massing"
                fallbackDescription="Select any floor level in the panel to review elevation and spatial program."
                ariaLabel="Interactive 3D architectural building with selectable floors"
              >
                <ArchitectureExplorerScene
                  selectedFloor={selectedFloor}
                  onSelectFloor={setSelectedFloor}
                  lightingMode={lightingMode}
                  resetTrigger={resetTrigger}
                />
              </SceneViewport>
            </div>

            <div className="construction-explorer__panel">
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-accent-light)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginTop: 0,
                  }}
                >
                  Select Floor (Click 3D Volume or List)
                </p>
                <div className="stage-selector" role="group" aria-label="Building Floor Selection">
                  {ARCHITECTURE_FLOORS.map((floor) => (
                    <button
                      key={floor.id}
                      type="button"
                      className={`stage-btn ${selectedFloor === floor.id ? 'stage-btn--active' : ''}`}
                      onClick={() => setSelectedFloor(floor.id)}
                    >
                      <span>
                        <strong style={{ fontFamily: 'var(--font-mono)', marginRight: '0.75rem' }}>
                          {floor.code}
                        </strong>
                        {floor.label}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                        {floor.elevation}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border-dark)', paddingTop: '1.25rem' }}>
                {activeFloorObj ? (
                  <>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.5rem',
                        margin: '0 0 0.5rem',
                      }}
                    >
                      {activeFloorObj.label} ({activeFloorObj.elevation})
                    </h3>
                    <p style={{ color: 'var(--color-text-inverse-muted)', margin: 0 }}>
                      {activeFloorObj.use}
                    </p>
                  </>
                ) : (
                  <p style={{ color: 'var(--color-text-inverse-muted)', margin: 0 }}>
                    Select a floor level to isolate its camera elevation and inspect the spatial
                    program.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
          <div>
            <h2 className="section-heading" style={{ marginBottom: '0.5rem' }}>
              Need Architectural Planning?
            </h2>
            <p className="lead-text" style={{ margin: 0 }}>
              Discuss site feasibility, concept massing, and structural integration.
            </p>
          </div>
          <Link to="/contact?category=Architecture" className="btn btn--primary">
            Enquire About Architecture <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
