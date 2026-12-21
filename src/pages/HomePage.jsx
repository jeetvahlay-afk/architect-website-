import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Sun, Moon, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { projectsData } from '../data/projects';
import { constructionCapabilities } from '../data/constructionData';
import { SceneViewport } from '../scenes/SceneViewport';
import { HeroArchitecturalScene } from '../scenes/HeroArchitecturalScene';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  useDocumentMeta({
    title: `${siteConfig.brandName} | Construction, Architecture & Interior Design`,
    description:
      'RK Architect delivers integrated construction, architectural planning, and interior design with precision engineering.',
  });

  const [lightingMode, setLightingMode] = useState('day');
  const [resetTrigger, setResetTrigger] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const processRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !processRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: processRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, processRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const featuredProjects = projectsData.slice(0, 3);
  const activeTestimonial = siteConfig.testimonials[testimonialIndex];

  return (
    <>
      {/* 1. Cinematic 3D Hero */}
      <section className="hero-section" aria-label="Interactive Architectural Hero">
        <div className="hero-canvas-layer">
          <SceneViewport
            camera={{ position: [11.5, 5.2, 11.5], fov: 38 }}
            fallbackTitle="RK Architect — Built Environment"
            fallbackDescription="Integrated construction execution, architectural planning, and spatial interiors."
            ariaLabel="Interactive 3D architectural building model"
          >
            <HeroArchitecturalScene
              lightingMode={lightingMode}
              resetTrigger={resetTrigger}
              reducedMotion={reducedMotion}
            />
          </SceneViewport>
        </div>

        <div className="hero-scrim" aria-hidden="true" />

        <div className="container hero-content">
          <div className="hero-content__inner">
            <span className="eyebrow">RK Architect — Construction First</span>
            <h1 className="display-title hero-title">
              Structure, Space &amp; Execution Built to Endure.
            </h1>
            <p className="hero-subtitle">
              Integrated civil construction, architectural planning, and interior craft delivered
              with engineering rigor and spatial restraint.
            </p>

            <div className="hero-actions">
              <Link to="/construction" className="btn btn--accent">
                Explore Construction <ArrowRight size={16} />
              </Link>
              <Link to="/contact?category=Consultation" className="btn btn--outline-light">
                Get a Consultation
              </Link>
            </div>

            <div className="hero-scene-controls" role="group" aria-label="3D Hero Scene Controls">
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
                onClick={() => setResetTrigger((n) => n + 1)}
              >
                <RotateCcw size={14} /> Reset Camera
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="section">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">Practice &amp; Philosophy</span>
            <h2 className="section-heading">
              Engineering discipline paired with architectural clarity.
            </h2>
            <p className="lead-text">
              RK Architect bridges structural construction and spatial design under one accountable
              practice. From foundation engineering to final interior handover, every phase is
              planned for buildability, longevity, and material honesty.
            </p>
          </div>
          <div className="intro-aside">
            <span className="placeholder-tag" style={{ marginBottom: '1rem' }}>
              Configurable Studio Statement
            </span>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
              Company history, regional registrations, and leadership profiles are structured as
              configurable data in <code>src/data/siteConfig.js</code> pending final client
              approval.
            </p>
            <Link to="/about" className="btn btn--outline">
              Discover More <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Construction Spotlight (First Service Priority) */}
      <section className="section section--dark">
        <div className="container spotlight-grid">
          <div>
            <span className="eyebrow">Primary Discipline — 01</span>
            <h2 className="section-heading">Construction &amp; Structural Execution</h2>
            <p className="lead-text" style={{ marginBottom: '2rem' }}>
              Our primary focus is disciplined ground-up construction—translating architectural
              drawings into high-tolerance concrete, steel, and masonry structures.
            </p>
            <Link to="/construction" className="btn btn--accent">
              Open Construction Experience <ArrowRight size={16} />
            </Link>
          </div>

          <div className="pillar-list">
            {constructionCapabilities.map((cap) => (
              <div key={cap.title}>
                <h3 className="pillar-item__title">{cap.title}</h3>
                <p className="pillar-item__text">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Integrated Capabilities</span>
          <h2 className="section-heading">Services Across the Built Lifecycle</h2>

          <div className="services-list">
            {siteConfig.servicesOverview.map((service) => (
              <article key={service.id} className="service-cell">
                <div>
                  <span className="service-cell__num">
                    {service.number} / {service.priority}
                  </span>
                  <h3 className="service-cell__title">{service.title}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                    {service.summary}
                  </p>
                </div>
                <Link
                  to={service.path}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  Explore Service <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Projects */}
      <section className="section section--sand">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}
          >
            <div>
              <span className="eyebrow">Demonstration Portfolio</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Selected Construction &amp; Design Studies
              </h2>
            </div>
            <Link to="/projects" className="btn btn--outline">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="featured-projects-grid">
            {featuredProjects[0] && (
              <Link
                to={`/projects/${featuredProjects[0].slug}`}
                className="project-feature-card"
              >
                <div className="project-feature-card__media">
                  <img
                    src={featuredProjects[0].image}
                    alt={featuredProjects[0].name}
                    width={1200}
                    height={800}
                    loading="lazy"
                  />
                </div>
                <div className="project-feature-card__meta">
                  <span>{featuredProjects[0].category}</span>
                  <span>{featuredProjects[0].location}</span>
                  <span>{featuredProjects[0].status}</span>
                </div>
                <h3 className="project-feature-card__title">{featuredProjects[0].name}</h3>
                <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>
                  {featuredProjects[0].summary}
                </p>
              </Link>
            )}

            <div className="featured-projects-stack">
              {featuredProjects.slice(1).map((project) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="project-feature-card"
                >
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
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Architectural & Construction Process */}
      <section className="section" ref={processRef}>
        <div className="container">
          <span className="eyebrow">Methodology</span>
          <h2 className="section-heading">Six-Stage Project Workflow</h2>
          <div className="process-grid">
            {siteConfig.processSteps.map((item) => (
              <div key={item.step} className="process-step">
                <span className="process-step__num">PHASE {item.step}</span>
                <h3 className="process-step__title">{item.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Configurable Statistics & Testimonials */}
      <section className="section section--sand">
        <div className="container">
          <div className="stats-grid">
            {siteConfig.statistics.map((stat) => (
              <div key={stat.id}>
                <p className="stat-item__value">{stat.value}</p>
                <p className="stat-item__label">{stat.label}</p>
                <span className="placeholder-tag">{stat.note}</span>
              </div>
            ))}
          </div>

          <div className="testimonial-box">
            <div>
              <span className="eyebrow">Client Perspectives (Configurable)</span>
              <blockquote className="testimonial-quote">&ldquo;{activeTestimonial.quote}&rdquo;</blockquote>
              <p style={{ margin: 0, fontWeight: 600 }}>{activeTestimonial.clientName}</p>
              <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                {activeTestimonial.projectType}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn--outline"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIndex((i) =>
                    i === 0 ? siteConfig.testimonials.length - 1 : i - 1
                  )
                }
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="btn btn--outline"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIndex((i) => (i + 1) % siteConfig.testimonials.length)
                }
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final Call to Action */}
      <section className="section section--dark">
        <div className="container" style={{ maxWidth: '860px' }}>
          <span className="eyebrow">Project Enquiries</span>
          <h2 className="display-title" style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.5rem' }}>
            Planning a construction, architectural, or interior commission?
          </h2>
          <p className="lead-text" style={{ marginBottom: '2rem' }}>
            Share your site parameters, timeline, and project scope to schedule an initial
            engineering and design consultation with RK Architect.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <Link to="/contact?category=Consultation" className="btn btn--accent">
              Request Consultation <ArrowRight size={16} />
            </Link>
            <Link to="/construction" className="btn btn--outline-light">
              View Construction Capabilities
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
