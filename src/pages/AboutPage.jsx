import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta({
    title: `About ${siteConfig.brandName} | Construction, Architecture & Interiors`,
    description:
      'Practice philosophy, engineering standards, and configurable company profile for RK Architect.',
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Practice Profile</span>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)', maxWidth: '16ch' }}>
            Built on Engineering &amp; Spatial Discipline.
          </h1>
          <p className="lead-text" style={{ marginTop: '1.25rem' }}>
            RK Architect unites construction execution, architectural planning, and interior
            craftsmanship. Verified company history, leadership biographies, and certifications will
            replace the marked placeholders below once provided.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">Vision &amp; Mission</span>
            <h2 className="section-heading">Accountability From Groundbreak to Handover</h2>
            <p className="lead-text">
              Our integrated structure eliminates friction between design intent and site
              execution—ensuring structural tolerances, material specifications, and project
              schedules remain aligned throughout delivery.
            </p>
          </div>
          <div className="intro-aside">
            <span className="placeholder-tag" style={{ marginBottom: '1rem' }}>
              Pending Client Confirmation
            </span>
            <dl style={{ margin: 0 }}>
              <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                Founding Year &amp; Registration
              </dt>
              <dd style={{ margin: '0.25rem 0 1.25rem' }}>[Configurable — Pending Verified Record]</dd>
              <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                Principal &amp; Engineering Team
              </dt>
              <dd style={{ margin: '0.25rem 0 1.25rem' }}>[Configurable — Pending Approved Bios]</dd>
              <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                Certifications &amp; Standards
              </dt>
              <dd style={{ margin: '0.25rem 0 0' }}>[Configurable — Pending Verified Credentials]</dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
          <div>
            <h2 className="section-heading" style={{ marginBottom: '0.5rem' }}>
              Work With RK Architect
            </h2>
            <p className="lead-text" style={{ margin: 0 }}>
              Schedule a project consultation or site review.
            </p>
          </div>
          <Link to="/contact" className="btn btn--primary">
            Contact Studio <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
