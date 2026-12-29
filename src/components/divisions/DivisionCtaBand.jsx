import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * Studio consultation call-to-action band at the foot of each division page.
 */
export function DivisionCtaBand({
  title = 'Discuss your site or project brief.',
}) {
  return (
    <section className="div-section is-tinted" aria-label="Division Consultation">
      <div className="div-inner">
        <div className="div-cta-band">
          <div>
            <h2 className="div-title">{title}</h2>
          </div>
          <div className="div-cta-actions">
            <Link to="/contact" className="div-btn-primary">
              <span>Enquire With Studio</span>
              <ArrowUpRight size={14} strokeWidth={2} />
            </Link>
            <Link to="/projects" className="div-btn-ghost">
              <span>All Projects</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
