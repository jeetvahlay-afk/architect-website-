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
      : `Study Not Found | ${siteConfig.brandName}`,
    description: project ? project.summary : 'Project study detail page.',
    canonicalPath: project ? `/projects/${project.slug}` : '/projects',
  });

  if (!project) {
    return (
      <section className="band" style={{ paddingTop: 'calc(var(--nav-height) + 4rem)' }}>
        <div className="container">
          <h1 className="display-title" style={{ fontSize: 'var(--text-3xl)' }}>
            Study Not Found
          </h1>
          <p className="lead-text" style={{ margin: '1rem 0 2rem' }}>
            The requested entry does not exist in the current portfolio archive.
          </p>
          <Link to="/projects" className="btn btn--outline">
            <ArrowLeft size={15} /> Return to Projects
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
      <section className="band band--surface" style={{ paddingTop: 'calc(var(--nav-height) + 3.5rem)' }}>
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
              color: 'var(--color-ink-muted)',
            }}
          >
            <ArrowLeft size={14} /> Back to Archive
          </Link>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '0.75rem', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-cobalt)' }}>
            <span>{project.category}</span>
            <span>{project.status}</span>
          </div>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)' }}>
            {project.name}
          </h1>
          <p className="lead-text" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
            {project.summary}
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div
            style={{
              marginBottom: '3.5rem',
              border: '1px solid var(--color-hairline)',
              backgroundColor: 'var(--color-stone)',
            }}
          >
            <img
              src={project.image}
              alt={project.name}
              width={1248}
              height={832}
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
              <span className="spec-label">Design &amp; Engineering Concept</span>
              <h2 className="section-heading" style={{ fontSize: '2rem' }}>
                Technical Narrative
              </h2>
              <p style={{ color: 'var(--color-ink-muted)', margin: 0 }}>{project.concept}</p>
            </div>

            <div>
              <span className="spec-label">Specifications</span>
              <dl style={{ margin: 0, borderTop: '1px solid var(--color-hairline)' }}>
                {project.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      paddingBlock: '0.9rem',
                      borderBottom: '1px solid var(--color-hairline)',
                    }}
                  >
                    <dt
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-xs)',
                        textTransform: 'uppercase',
                        color: 'var(--color-ink-subtle)',
                      }}
                    >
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
              <span className="spec-label">Supporting Studies</span>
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
                    width={1248}
                    height={832}
                    loading="lazy"
                    style={{ border: '1px solid var(--color-hairline)' }}
                  />
                ))}
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div style={{ borderTop: '1px solid var(--color-hairline)', paddingTop: '3rem' }}>
              <span className="spec-label">Related Studies</span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '2rem',
                }}
              >
                {related.map((item) => (
                  <Link key={item.slug} to={`/projects/${item.slug}`} className="project-entry">
                    <div className="project-entry__media">
                      <img src={item.image} alt={item.name} width={1248} height={832} loading="lazy" />
                    </div>
                    <h3 className="project-entry__title">{item.name}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              marginTop: '4rem',
              padding: '2.5rem',
              backgroundColor: 'var(--color-stone)',
              border: '1px solid var(--color-hairline)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
              alignItems: 'center',
            }}
          >
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', margin: '0 0 0.25rem' }}>
                Commission a Similar Scope
              </h2>
              <p style={{ margin: 0, color: 'var(--color-ink-muted)' }}>
                Discuss structural feasibility and timelines with RK Architect.
              </p>
            </div>
            <Link
              to={`/contact?category=${encodeURIComponent(project.category)}`}
              className="btn btn--primary"
            >
              Start an Enquiry <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
