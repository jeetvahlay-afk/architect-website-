import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../../data/disciplines.js';

/**
 * Three interactive discipline entry cards placed directly beneath the hero fold.
 * Renders as a 3-column architectural showcase on desktop and a smooth snap carousel on mobile/tablet.
 */
export function DisciplineCardsSection() {
  const gridRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

  const handleScroll = useCallback(() => {
    const el = gridRef.current;
    if (!el || !el.firstElementChild) return;
    const cardW = el.firstElementChild.offsetWidth + 14;
    const idx = Math.min(DISCIPLINES.length - 1, Math.max(0, Math.round(el.scrollLeft / cardW)));
    setActiveDot(idx);
  }, []);

  const scrollToCard = (idx) => {
    const el = gridRef.current;
    if (!el || !el.firstElementChild) return;
    const cardW = el.firstElementChild.offsetWidth + 14;
    el.scrollTo({ left: idx * cardW, behavior: 'smooth' });
  };

  return (
    <section className="discipline-cards-section" aria-label="Our disciplines">
      <div
        ref={gridRef}
        onScroll={handleScroll}
        className="discipline-cards-grid"
      >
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

      <div className="discipline-carousel-dots" aria-label="Discipline slide indicator">
        {DISCIPLINES.map((d, idx) => (
          <button
            key={d.slug}
            type="button"
            onClick={() => scrollToCard(idx)}
            className={`discipline-carousel-dot ${idx === activeDot ? 'is-active' : ''}`}
            aria-label={`Show ${d.title}`}
            aria-pressed={idx === activeDot}
          />
        ))}
      </div>
    </section>
  );
}
