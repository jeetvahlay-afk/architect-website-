import { useState } from 'react';
import { BLUEPRINT_DISCIPLINES } from '../../data/blueprints.js';
import { DraftingCompareSlider } from '../ui/DraftingCompareSlider.jsx';

/**
 * Interactive Before & After architectural comparison across studio divisions.
 */
export function TechnicalDrawingsSection({ initialSlug, compact = false }) {
  const [selectedSlug, setSelectedSlug] = useState(
    initialSlug && BLUEPRINT_DISCIPLINES.some((d) => d.slug === initialSlug)
      ? initialSlug
      : BLUEPRINT_DISCIPLINES[0].slug
  );

  const system =
    BLUEPRINT_DISCIPLINES.find((d) => d.slug === selectedSlug) ||
    BLUEPRINT_DISCIPLINES[0];

  return (
    <section
      id={compact ? undefined : 'drawings'}
      data-section={!compact ? true : undefined}
      className={`cad-section ${compact ? 'is-compact' : ''}`}
    >
      <div className="cad-shell">
        <div className="cad-head">
          <div>
            <h2 className="cad-title">Before &amp; After.</h2>
            <p className="cad-subtitle">
              Drag to compare the older structure and brand-new design.
            </p>
          </div>

          {!compact && (
            <div className="cad-system-tabs" role="tablist" aria-label="Practice divisions">
              {BLUEPRINT_DISCIPLINES.map((discipline) => (
                <button
                  key={discipline.slug}
                  type="button"
                  role="tab"
                  aria-selected={discipline.slug === system.slug}
                  className={discipline.slug === system.slug ? 'is-active' : ''}
                  onMouseEnter={() => setSelectedSlug(discipline.slug)}
                  onClick={() => setSelectedSlug(discipline.slug)}
                >
                  {discipline.shortName}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="cad-compare-shell">
          <DraftingCompareSlider
            key={system.slug}
            beforeImage={system.beforeImage}
            image={system.image}
            alt={system.compareAlt}
            disciplineName={system.shortName}
          />
        </div>
      </div>
    </section>
  );
}
