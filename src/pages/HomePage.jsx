import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Sun, Moon } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { projectsData, studioMedia } from '../data/projects';
import { SceneViewport } from '../scenes/SceneViewport';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

const HeroArchitecturalScene = lazy(() =>
  import('../scenes/HeroArchitecturalScene').then((m) => ({ default: m.HeroArchitecturalScene }))
);

export function HomePage() {
  useDocumentMeta({
    title: `${siteConfig.brandName} | Construction, Architecture & Interior Design`,
    description:
      'RK Architect delivers civil construction, architectural planning, and interior spatial craft with structural precision.',
    canonicalPath: '/',
  });

  const [lightingMode, setLightingMode] = useState('day');
  const [resetTrigger, setResetTrigger] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const processRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !processRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.process-cell', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: processRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, processRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const featuredProjects = projectsData.slice(0, 3);

  return (
    <>
      {/* 1. Asymmetric Swiss Monograph Hero + Interactive 3D Pavilion */}
      <section className="hero-monograph" aria-label="Studio Introduction and Interactive 3D Model">
        <div className="hero-monograph__grid">
          <div className="hero-monograph__copy">
            <div>
              <div className="hero-monograph__datum">
                <span>RK ARCHITECT — PRACTICE DOSSIER</span>
                <span>01 / CONSTRUCTION FIRST</span>
              </div>

              <h1 className="display-title hero-monograph__title">
                Structural Rigor. Architectural Clarity.
              </h1>

              <p className="editorial-lead">
                An integrated civil construction, architecture, and interior practice engineered for
                buildability, material longevity, and spatial discipline.
              </p>

              <div className="hero-monograph__actions">
                <Link to="/construction" className="btn btn--cobalt">
                  Explore Construction <ArrowRight size={15} />
                </Link>
                <Link to="/contact?category=Consultation" className="btn btn--outline">
                  Schedule Consultation
                </Link>
              </div>
            </div>

            <div className="hero-monograph__meta-strip">
              <div>
                <strong style={{ display: 'block', color: 'var(--color-ink)' }}>
                  01 Construction
                </strong>
                RCC, Steel &amp; Turnkey
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-ink)' }}>
                  02 Architecture
                </strong>
                Planning &amp; Massing
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-ink)' }}>
                  03 Interiors
                </strong>
                Material &amp; Fit-Out
              </div>
            </div>
          </div>

          <div className="hero-monograph__viewport-col">
            <div className="hero-monograph__canvas">
              <SceneViewport
                camera={{ position: [11.8, 5.1, 11.8], fov: 38 }}
                fallbackTitle="RK Architect — Cantilevered Pavilion Study"
                fallbackDescription="Interactive 3D structural pavilion with board-formed concrete, steel columns, and travertine massing."
                fallbackImage={studioMedia.residenceMonolith}
                ariaLabel="Interactive 3D architectural building model"
              >
                <Suspense fallback={null}>
                  <HeroArchitecturalScene
                    lightingMode={lightingMode}
                    resetTrigger={resetTrigger}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>
              </SceneViewport>
            </div>

            <div className="hero-monograph__controls" role="group" aria-label="3D Pavilion Controls">
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em' }}>
                ORBIT / SCROLL TO INSPECT PAVILION
              </span>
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
                  onClick={() => setResetTrigger((n) => n + 1)}
                >
                  <RotateCcw size={14} /> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Construction Lead Feature (Highest Priority) */}
      <section className="band band--surface">
        <div className="container construction-spotlight">
          <div className="construction-spotlight__media">
            <img
              src={studioMedia.constructionCommercial}
              alt="Reinforced concrete and structural steel commercial building under construction"
              width={1248}
              height={832}
              loading="eager"
            />
          </div>

          <div>
            <span className="spec-label">Primary Discipline — Construction</span>
            <h2 className="section-heading">
              Executed on Site With Verified Engineering Control.
            </h2>
            <p className="lead-text" style={{ marginBottom: '2rem' }}>
              Construction leads our practice. Every slab pour, steel erection sequence, and facade
              interface is governed by stage-gate inspection—ensuring architectural intent holds
              true in physical concrete and steel.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/construction" className="btn btn--primary">
                Open 5-Stage 3D Construction Model <ArrowRight size={15} />
              </Link>
              <Link to="/projects?category=Construction" className="btn btn--outline">
                Construction Studies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Integrated Practice Ledger */}
      <section className="band">
        <div className="container">
          <span className="spec-label">Practice Architecture</span>
          <h2 className="section-heading">Three Core Disciplines Under One Roof</h2>

          <div className="discipline-ledger">
            {siteConfig.disciplines.map((item) => (
              <article key={item.id} className="discipline-row">
                <div className="discipline-row__code">
                  {item.code} / {item.role}
                </div>
                <div>
                  <h3 className="discipline-row__title">{item.title}</h3>
                  <p style={{ color: 'var(--color-ink-muted)', margin: 0, maxWidth: '46ch' }}>
                    {item.summary}
                  </p>
                </div>
                <ul className="discipline-row__list">
                  {item.deliverables.map((del) => (
                    <li key={del}>— {del}</li>
                  ))}
                </ul>
                <div>
                  <Link to={item.path} className="btn btn--outline">
                    Explore <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Selected Demonstration Studies */}
      <section className="band band--stone">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <span className="spec-label">Demonstration Archive</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Selected Construction &amp; Spatial Studies
              </h2>
            </div>
            <Link to="/projects" className="btn btn--outline">
              Full Portfolio Index <ArrowRight size={15} />
            </Link>
          </div>

          <div className="featured-editorial">
            {featuredProjects[0] && (
              <Link to={`/projects/${featuredProjects[0].slug}`} className="project-entry">
                <div className="project-entry__media">
                  <img
                    src={featuredProjects[0].image}
                    alt={featuredProjects[0].name}
                    width={1248}
                    height={832}
                    loading="lazy"
                  />
                </div>
                <div className="project-entry__meta">
                  <span>{featuredProjects[0].category}</span>
                  <span>{featuredProjects[0].area}</span>
                  <span>{featuredProjects[0].status}</span>
                </div>
                <h3 className="project-entry__title" style={{ fontSize: '1.85rem' }}>
                  {featuredProjects[0].name}
                </h3>
                <p style={{ color: 'var(--color-ink-muted)', margin: 0 }}>
                  {featuredProjects[0].summary}
                </p>
              </Link>
            )}

            <div className="featured-editorial__stack">
              {featuredProjects.slice(1).map((project) => (
                <Link key={project.slug} to={`/projects/${project.slug}`} className="project-entry">
                  <div className="project-entry__media">
                    <img
                      src={project.image}
                      alt={project.name}
                      width={1344}
                      height={756}
                      loading="lazy"
                    />
                  </div>
                  <div className="project-entry__meta">
                    <span>{project.category}</span>
                    <span>{project.status}</span>
                  </div>
                  <h3 className="project-entry__title">{project.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Six-Stage Delivery Methodology */}
      <section className="band band--surface" ref={processRef}>
        <div className="container">
          <span className="spec-label">Execution Framework</span>
          <h2 className="section-heading">Six-Phase Delivery Protocol</h2>

          <div className="process-ledger">
            {siteConfig.processSteps.map((item) => (
              <div key={item.step} className="process-cell">
                <span className="process-cell__num">PHASE {item.step}</span>
                <h3 className="process-cell__title">{item.title}</h3>
                <p style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Direct Enquiry Band */}
      <section className="band band--slate">
        <div className="container editorial-split">
          <div>
            <span className="spec-label">Project Commissioning</span>
            <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
              Initiate a Construction or Architectural Brief.
            </h2>
            <p className="lead-text" style={{ margin: 0 }}>
              Share site location, typology, and target timeline to arrange an engineering and
              design consultation with RK Architect.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignSelf: 'center' }}>
            <Link to="/contact?category=Consultation" className="btn btn--cobalt">
              Submit Project Brief <ArrowRight size={15} />
            </Link>
            <Link to="/about" className="btn btn--outline-light">
              Practice Profile
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
