import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../../data/disciplines.js';

/**
 * Three interactive discipline entry cards placed directly beneath the hero fold.
 * On touch/mobile devices, first tap reveals the description; second tap or CTA navigates.
 */
export function DisciplineCardsSection() {
  const [expandedSlug, setExpandedSlug] = useState(null);

  const handleCardClick = (e, slug) => {
    const isTouchOrMobile =
      typeof window !== 'undefined' &&
      (window.innerWidth <= 959 || window.matchMedia('(hover: none)').matches);
    if (!isTouchOrMobile) return;
    if (e.target.closest('.discipline-card-cta')) return;
    e.preventDefault();
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section className="discipline-cards-section" aria-label="Our disciplines">
      <div className="discipline-cards-grid">
        {DISCIPLINES.map((discipline) => {
          const isExpanded = expandedSlug === discipline.slug;
          return (
            <Link
              key={discipline.slug}
              to={discipline.to}
              data-cursor="EXPLORE"
              className={`discipline-card${isExpanded ? ' is-expanded' : ''}`}
              aria-label={`Explore ${discipline.title}`}
              onClick={(e) => handleCardClick(e, discipline.slug)}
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
          );
        })}
      </div>
    </section>
  );
}
