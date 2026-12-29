import { useEffect, useState } from 'react';
import { BLUEPRINT_DISCIPLINES } from '../../data/blueprints.js';
import { DraftingCompareSlider } from '../ui/DraftingCompareSlider.jsx';
import { Reveal } from '../ui/Reveal.jsx';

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

  // Preload alternate Before & After tab pairs so tab switching never flashes.
  useEffect(() => {
    BLUEPRINT_DISCIPLINES.forEach((discipline) => {
      if (discipline.beforeImage) {
        const img = new Image();
        img.decoding = 'async';
        img.src = discipline.beforeImage;
      }
      if (discipline.image) {
        const img = new Image();
        img.decoding = 'async';
        img.src = discipline.image;
      }
    });
  }, []);

  return (
    <section
      className={`cad-section ${compact ? 'is-compact' : ''}`}
    >
      <div className="cad-shell">
        <Reveal className="cad-head">
          <div>
            <h2 className="cad-title">Before &amp; After.</h2>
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
                  onClick={() => setSelectedSlug(discipline.slug)}
                >
                  {discipline.shortName}
                </button>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal delay={120} className="cad-compare-shell">
          <DraftingCompareSlider
            key={system.slug}
            beforeImage={system.beforeImage}
            image={system.image}
            flipBefore={Boolean(system.flipBefore)}
            aspect={system.aspect || 'wide'}
            alt={system.compareAlt}
            disciplineName={system.shortName}
          />
        </Reveal>
      </div>
    </section>
  );
}
