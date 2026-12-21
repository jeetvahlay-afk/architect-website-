import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projectsData } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);

  useDocumentMeta({
    title: project
      ? `${project.name} | ${siteConfig.brandName}`
      : `Project Not Found | ${siteConfig.brandName}`,
    description: project ? project.summary : 'Project detail page.',
  });

  if (!project) {
    return (
      <section className="page-hero">
        <div className="container">
          <h1 className="display-title" style={{ fontSize: 'var(--text-3xl)' }}>
            Project Not Found
          </h1>
          <p className="lead-text" style={{ margin: '1rem 0 2rem' }}>
            The requested project entry does not exist in the current portfolio dataset.
          </p>
          <Link to="/projects" className="btn btn--outline-light">
            <ArrowLeft size={16} /> Return to Projects
          </Link>
        </div>
      </section>
    );
  }

  const related = projectsData
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 2);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link
            to="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
              color: 'var(--color-text-inverse-muted)',
            }}
          >
            <ArrowLeft size={14} /> Back to Portfolio
          </Link>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <span className="placeholder-tag">{project.status}</span>
            <span className="placeholder-tag">{project.category}</span>
          </div>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)' }}>
            {project.name}
          </h1>
          <p className="lead-text" style={{ marginTop: '1.25rem' }}>
            {project.summary}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '3.5rem', backgroundColor: 'var(--color-bg-dark)' }}>
            <img
              src={project.image}
              alt={project.name}
              width={1200}
              height={800}
              style={{ width: '100%', height: 'auto', maxHeight: '72vh', objectFit: 'cover' }}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '3.5rem',
              marginBottom: '4rem',
            }}
          >
            <div>
              <span className="eyebrow">Design &amp; Engineering Concept</span>
              <h2 className="section-heading" style={{ fontSize: '2rem' }}>
                Project Overview
              </h2>
              <p style={{ color: 'var(--color-text-secondary)' }}>{project.concept}</p>
            </div>

            <div>
              <span className="eyebrow">Technical Specifications</span>
              <dl style={{ margin: 0, borderTop: '1px solid var(--color-border-light)' }}>
                {project.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      paddingBlock: '0.9rem',
                      borderBottom: '1px solid var(--color-border-light)',
                    }}
                  >
                    <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                      {spec.label}
                    </dt>
                    <dd style={{ margin: 0, fontWeight: 500, textAlign: 'right' }}>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {project.gallery.length > 0 && (
            <div style={{ marginBottom: '4rem' }}>
              <span className="eyebrow">Visual Documentation</span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '1.5rem',
                }}
              >
                {project.gallery.map((imgSrc, index) => (
                  <img
                    key={index}
                    src={imgSrc}
                    alt={`${project.name} detail ${index + 1}`}
                    width={1200}
                    height={800}
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '3rem' }}>
              <span className="eyebrow">Related Studies</span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '2rem',
                }}
              >
                {related.map((item) => (
                  <Link key={item.slug} to={`/projects/${item.slug}`} className="project-feature-card">
                    <div className="project-feature-card__media">
                      <img src={item.image} alt={item.name} width={1200} height={800} loading="lazy" />
                    </div>
                    <h3 className="project-feature-card__title">{item.name}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: '4rem', padding: '2.5rem', backgroundColor: 'var(--color-bg-secondary)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', margin: '0 0 0.25rem' }}>
                Commission a Similar Scope
              </h2>
              <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
                Discuss structural feasibility and timelines with RK Architect.
              </p>
            </div>
            <Link to={`/contact?category=${encodeURIComponent(project.category)}`} className="btn btn--primary">
              Start an Enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
