import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { studioMedia } from '../data/projects';
import { SceneViewport } from '../scenes/SceneViewport';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './ConstructionPage.css';

const InteriorRoomScene = lazy(() =>
  import('../scenes/InteriorRoomScene').then((m) => ({ default: m.InteriorRoomScene }))
);

export function InteriorDesignPage() {
  useDocumentMeta({
    title: `Interior Design & Fit-Out | ${siteConfig.brandName}`,
    description:
      'Material-focused residential and commercial interior architecture with interactive 3D room finish and lighting configuration.',
    canonicalPath: '/interior-design',
  });

  const [wallFinish, setWallFinish] = useState('ivory');
  const [floorFinish, setFloorFinish] = useState('oak');
  const [lightingPreset, setLightingPreset] = useState('daylight');
  const [stylePreset, setStylePreset] = useState('minimalist');
  const [resetTrigger, setResetTrigger] = useState(0);

  const handleReset = () => {
    setWallFinish('ivory');
    setFloorFinish('oak');
    setLightingPreset('daylight');
    setStylePreset('minimalist');
    setResetTrigger((n) => n + 1);
  };

  return (
    <>
      <section className="band band--stone" style={{ paddingTop: 'calc(var(--nav-height) + 3.5rem)' }}>
        <div className="container editorial-split">
          <div style={{ border: '1px solid var(--color-hairline)', overflow: 'hidden' }}>
            <img
              src={studioMedia.interiorTravertine}
              alt="Minimalist contemporary interior with honed travertine stone walls and smoked oak floor"
              width={1248}
              height={832}
              style={{ width: '100%', height: 'auto', aspectRatio: '3 / 2', objectFit: 'cover' }}
            />
          </div>

          <div>
            <span className="spec-label">03 — Interior Design &amp; Material Craft</span>
            <h1 className="display-title" style={{ fontSize: 'var(--text-hero)', maxWidth: '14ch' }}>
              Tactile Interiors &amp; Spatial Light.
            </h1>
            <p className="lead-text" style={{ marginTop: '1.25rem' }}>
              Honed stone, smoked oak, bespoke joinery, and layered architectural illumination
              designed as a natural extension of the building structure.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link to="/contact?category=Interior+Design" className="btn btn--primary">
                Discuss an Interior Fit-Out <ArrowRight size={15} />
              </Link>
            </div>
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
              <span className="spec-label">Interactive 3D Room Configurator</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Material, Lighting &amp; Style Explorer
              </h2>
            </div>
            <button type="button" className="btn btn--outline-light" onClick={handleReset}>
              <RotateCcw size={15} /> Reset Configuration
            </button>
          </div>

          <div className="stage-workspace">
            <div className="stage-workspace__canvas">
              <SceneViewport
                camera={{ position: [5.4, 2.8, 5.4], fov: 42 }}
                fallbackTitle="Interactive 3D Interior Room"
                fallbackDescription="Orbit 360 degrees and test wall, floor, lighting, and furniture combinations."
                fallbackImage={studioMedia.interiorTravertine}
                ariaLabel="Interactive 3D interior room configurator"
              >
                <Suspense fallback={null}>
                  <InteriorRoomScene
                    wallFinish={wallFinish}
                    floorFinish={floorFinish}
                    lightingPreset={lightingPreset}
                    stylePreset={stylePreset}
                    resetTrigger={resetTrigger}
                  />
                </Suspense>
              </SceneViewport>
            </div>

            <div className="stage-workspace__panel">
              <div>
                <p className="site-footer__title">Wall Finish</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                  {[
                    { id: 'ivory', label: 'Warm Ivory' },
                    { id: 'concrete', label: 'Concrete' },
                    { id: 'sandstone', label: 'Sandstone' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`scene-ctrl-btn ${wallFinish === opt.id ? 'scene-ctrl-btn--active' : ''}`}
                      onClick={() => setWallFinish(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <p className="site-footer__title">Floor Material</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                  {[
                    { id: 'oak', label: 'Smoked Oak' },
                    { id: 'travertine', label: 'Travertine' },
                    { id: 'concrete', label: 'Polished Concrete' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`scene-ctrl-btn ${floorFinish === opt.id ? 'scene-ctrl-btn--active' : ''}`}
                      onClick={() => setFloorFinish(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <p className="site-footer__title">Lighting Preset</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                  {[
                    { id: 'daylight', label: 'Daylight' },
                    { id: 'evening', label: 'Warm Evening' },
                    { id: 'studio', label: 'Studio' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`scene-ctrl-btn ${lightingPreset === opt.id ? 'scene-ctrl-btn--active' : ''}`}
                      onClick={() => setLightingPreset(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <p className="site-footer__title">Interior Style</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {[
                    { id: 'minimalist', label: 'Minimalist' },
                    { id: 'contemporary', label: 'Contemporary' },
                    { id: 'luxury', label: 'Luxury' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`scene-ctrl-btn ${stylePreset === opt.id ? 'scene-ctrl-btn--active' : ''}`}
                      onClick={() => setStylePreset(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
