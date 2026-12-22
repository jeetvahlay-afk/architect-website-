import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../../data/disciplines.js';

/**
 * Three interactive discipline entry cards placed directly beneath the hero fold.
 */
export function DisciplineCardsSection() {
  return (
    <section className="discipline-cards-section" aria-label="Our disciplines">
      <div className="discipline-cards-grid">
        {DISCIPLINES.map((discipline) => (
          <Link
            key={discipline.slug}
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
            />
            <span className="discipline-card-number" aria-hidden="true">
              {discipline.number} /
            </span>
            <div className="discipline-card-content">
              <h2>{discipline.title}</h2>
              <p>{discipline.description}</p>
              <span className="studio-button discipline-card-cta">
                <span>Explore More</span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
