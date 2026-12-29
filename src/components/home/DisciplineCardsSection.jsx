import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../../data/disciplines.js';
import { Reveal } from '../ui/Reveal.jsx';

/**
 * Three-column expertise cards on desktop (tall portrait plates + Explore More pill)
 * adapting into stacked horizontal banners on mobile.
 */
export function DisciplineCardsSection() {
  const total = String(DISCIPLINES.length).padStart(2, '0');

  return (
    <section className="discipline-cards-section" aria-label="Our expertise">
      <div className="discipline-shell">
        <Reveal as="header" className="discipline-head">
          <div className="discipline-eyebrow-row">
            <span className="discipline-eyebrow-line" aria-hidden="true" />
            <span className="discipline-eyebrow">Our Expertise</span>
            <span className="discipline-eyebrow-line discipline-eyebrow-line--right" aria-hidden="true" />
          </div>
          <h2 className="discipline-title">What We Build</h2>
          <p className="discipline-subtitle">
            From concept to completion, we build spaces that endure.
          </p>
        </Reveal>

        <div className="discipline-cards-grid">
          {DISCIPLINES.map((discipline, idx) => (
            <Reveal key={discipline.slug} delay={idx * 100}>
              <Link
                to={discipline.to}
                data-cursor="EXPLORE"
                className="discipline-card"
                aria-label={`Explore ${discipline.title}`}
              >
                <img
                  src={discipline.image}
                  alt={discipline.alt}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                />
                <span className="discipline-card-number" aria-hidden="true">
                  {discipline.number} / {total}
                </span>
                <div className="discipline-card-content">
                  <div className="discipline-card-rule" aria-hidden="true" />
                  <div className="discipline-card-bottom">
                    <div className="discipline-card-text">
                      <h3>{discipline.title}</h3>
                      <p>{discipline.description}</p>
                    </div>
                    <span className="discipline-card-circle" aria-hidden="true">
                      <ArrowRight size={15} strokeWidth={1.8} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={240} className="discipline-footer-row">
          <span className="discipline-footer-line" aria-hidden="true" />
          <Link to="/projects" className="discipline-explore-pill">
            <span>Explore More</span>
            <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
          </Link>
          <span className="discipline-footer-line" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
