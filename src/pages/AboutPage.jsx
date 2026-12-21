import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta({
    title: `About ${siteConfig.brandName} | Construction, Architecture & Interiors`,
    description:
      'Practice philosophy, engineering integration, and studio profile for RK Architect.',
    canonicalPath: '/about',
  });

  return (
    <>
      <section className="band band--surface" style={{ paddingTop: 'calc(var(--nav-height) + 3.5rem)' }}>
        <div className="container">
          <span className="spec-label">Practice Dossier</span>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)', maxWidth: '16ch' }}>
            Built on Engineering &amp; Spatial Discipline.
          </h1>
          <p className="lead-text" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
            RK Architect unites structural construction execution, architectural planning, and
            interior craft under one accountable studio model.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container editorial-split">
          <div>
            <span className="spec-label">Methodology</span>
            <h2 className="section-heading">Accountability From Groundbreak to Handover</h2>
            <p className="lead-text">
              Separating design from construction creates cost overruns and compromised details. Our
              integrated practice coordinates structural engineering, material specification, and
              on-site execution continuously—preserving build quality from excavation through final
              commissioning.
            </p>
          </div>

          <div className="editorial-split__aside">
            <span className="spec-label">Practice Index</span>
            <dl style={{ margin: 0 }}>
              <dt
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  textTransform: 'uppercase',
                  color: 'var(--color-ink-subtle)',
                }}
              >
                Primary Discipline
              </dt>
              <dd style={{ margin: '0.25rem 0 1.25rem', fontWeight: 500 }}>
                Civil Construction &amp; Turnkey Structural Delivery
              </dd>
              <dt
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  textTransform: 'uppercase',
                  color: 'var(--color-ink-subtle)',
                }}
              >
                Supporting Disciplines
              </dt>
              <dd style={{ margin: '0.25rem 0 1.25rem', fontWeight: 500 }}>
                Architectural Planning &amp; Interior Spatial Design
              </dd>
              <dt
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  textTransform: 'uppercase',
                  color: 'var(--color-ink-subtle)',
                }}
              >
                Studio Credentials
              </dt>
              <dd style={{ margin: '0.25rem 0 0', color: 'var(--color-ink-muted)' }}>
                Registrations, team biographies, and verified metrics are updated via client
                confirmation.
              </dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="band band--stone">
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            alignItems: 'center',
          }}
        >
          <div>
            <h2 className="section-heading" style={{ marginBottom: '0.5rem' }}>
              Work With RK Architect
            </h2>
            <p className="lead-text" style={{ margin: 0 }}>
              Schedule a project consultation or structural site review.
            </p>
          </div>
          <Link to="/contact" className="btn btn--primary">
            Contact Studio <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
