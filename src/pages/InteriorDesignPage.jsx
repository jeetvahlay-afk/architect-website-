import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SceneViewport } from '../scenes/SceneViewport';
import { InteriorRoomScene } from '../scenes/InteriorRoomScene';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function InteriorDesignPage() {
  useDocumentMeta({
    title: `Interior Design | ${siteConfig.brandName}`,
    description:
      'Foundational interior design experience with real-time 3D material, lighting, and style configuration for RK Architect.',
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
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Discipline 03 — Foundation Ready</span>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)', maxWidth: '16ch' }}>
            Interior Design &amp; Material Craft.
          </h1>
          <p className="lead-text" style={{ marginTop: '1.5rem' }}>
            Tactile surfaces, custom joinery, and calibrated illumination. Detailed interior
            service offerings and curated photography will be finalized following the Construction
            review.
          </p>
          <span className="placeholder-tag" style={{ marginTop: '1rem' }}>
            Interior Design Foundation — Pending Client Content Approval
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
              <span className="eyebrow">Interactive 3D Room Configurator</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Material, Lighting &amp; Style Explorer
              </h2>
            </div>
            <button type="button" className="btn btn--outline-light" onClick={handleReset}>
              <RotateCcw size={16} /> Reset Configuration
            </button>
          </div>

          <div className="construction-explorer">
            <div className="construction-explorer__canvas">
              <SceneViewport
                camera={{ position: [5.4, 2.8, 5.4], fov: 42 }}
                fallbackTitle="Interactive 3D Interior Room"
                fallbackDescription="Orbit 360 degrees and test wall, floor, lighting, and furniture style combinations."
                ariaLabel="Interactive 3D interior room configurator"
              >
                <InteriorRoomScene
                  wallFinish={wallFinish}
                  floorFinish={floorFinish}
                  lightingPreset={lightingPreset}
                  stylePreset={stylePreset}
                  resetTrigger={resetTrigger}
                />
              </SceneViewport>
            </div>

            <div className="construction-explorer__panel">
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

      <section className="section">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
          <div>
            <h2 className="section-heading" style={{ marginBottom: '0.5rem' }}>
              Planning an Interior Fit-Out?
            </h2>
            <p className="lead-text" style={{ margin: 0 }}>
              Residential, office, and hospitality interior commissions.
            </p>
          </div>
          <Link to="/contact?category=Interior+Design" className="btn btn--primary">
            Enquire About Interiors <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
