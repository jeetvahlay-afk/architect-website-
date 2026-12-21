import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Moon, RotateCcw, Sun } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ARCHITECTURE_FLOORS } from '../data/architectureData';
import { studioMedia } from '../data/projects';
import { SceneViewport } from '../scenes/SceneViewport';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './ConstructionPage.css';

const ArchitectureExplorerScene = lazy(() =>
  import('../scenes/ArchitectureExplorerScene').then((m) => ({
    default: m.ArchitectureExplorerScene,
  }))
);

export function ArchitecturePage() {
  useDocumentMeta({
    title: `Architecture & Spatial Planning | ${siteConfig.brandName}`,
    description:
      'Architectural planning, passive solar massing, and interactive 3D floor-by-floor spatial exploration by RK Architect.',
    canonicalPath: '/architecture',
  });

  const [selectedFloor, setSelectedFloor] = useState(null);
  const [lightingMode, setLightingMode] = useState('day');
  const [resetTrigger, setResetTrigger] = useState(0);

  const activeFloorObj = ARCHITECTURE_FLOORS.find((f) => f.id === selectedFloor);

  return (
    <>
      <section className="band band--surface" style={{ paddingTop: 'calc(var(--nav-height) + 3.5rem)' }}>
        <div className="container editorial-split">
          <div>
            <span className="spec-label">02 — Architecture &amp; Spatial Planning</span>
            <h1 className="display-title" style={{ fontSize: 'var(--text-hero)', maxWidth: '15ch' }}>
              Proportion, Daylight &amp; Envelope.
            </h1>
            <p className="lead-text" style={{ marginTop: '1.25rem' }}>
              Architectural massing calibrated to site orientation, structural span efficiency, and
              natural cross-ventilation—bridging concept geometry directly to construction
              documentation.
            </p>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact?category=Architecture" className="btn btn--primary">
                Commission Architectural Planning <ArrowRight size={15} />
              </Link>
              <Link to="/projects?category=Architecture" className="btn btn--outline">
                Architectural Studies
              </Link>
            </div>
          </div>

          <div style={{ border: '1px solid var(--color-hairline)', overflow: 'hidden' }}>
            <img
              src={studioMedia.courtyardPavilion}
              alt="Limestone and blackened steel courtyard pavilion with shaded colonnade"
              width={1248}
              height={832}
              style={{ width: '100%', height: 'auto', aspectRatio: '3 / 2', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      <section className="band band--slate">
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
              <span className="spec-label">Interactive 3D Building Explorer</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Floor Selection &amp; Solar Orientation
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`scene-ctrl-btn ${lightingMode === 'day' ? 'scene-ctrl-btn--active' : ''}`}
                onClick={() => setLightingMode('day')}
              >
                <Sun size={14} /> Daylight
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

          <div className="stage-workspace">
            <div className="stage-workspace__canvas">
              <SceneViewport
                camera={{ position: [12, 6, 12], fov: 40 }}
                fallbackTitle="Interactive 3D Architectural Massing"
                fallbackDescription="Select any floor level in the panel to inspect elevation and spatial program."
                fallbackImage={studioMedia.courtyardPavilion}
                ariaLabel="Interactive 3D architectural building with selectable floors"
              >
                <Suspense fallback={null}>
                  <ArchitectureExplorerScene
                    selectedFloor={selectedFloor}
                    onSelectFloor={setSelectedFloor}
                    lightingMode={lightingMode}
                    resetTrigger={resetTrigger}
                  />
                </Suspense>
              </SceneViewport>
            </div>

            <div className="stage-workspace__panel">
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-cobalt-soft)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginTop: 0,
                  }}
                >
                  Select Level (Click 3D Volume or List)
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

              <div style={{ borderTop: '1px solid var(--color-hairline-dark)', paddingTop: '1.25rem' }}>
                {activeFloorObj ? (
                  <>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.45rem',
                        margin: '0 0 0.5rem',
                      }}
                    >
                      {activeFloorObj.label} ({activeFloorObj.elevation})
                    </h3>
                    <p style={{ color: 'var(--color-ink-inverse-muted)', margin: 0 }}>
                      {activeFloorObj.use}
                    </p>
                  </>
                ) : (
                  <p style={{ color: 'var(--color-ink-inverse-muted)', margin: 0 }}>
                    Select any structural level to isolate camera elevation and review spatial
                    zoning.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
