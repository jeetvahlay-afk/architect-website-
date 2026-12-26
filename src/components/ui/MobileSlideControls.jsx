import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Clean mobile/tablet (<= 960px) Previous / Dot indicators / Next controls
 * for interactive photo showcases. Hidden on desktop via CSS.
 */
export function MobileSlideControls({
  count,
  activeIndex,
  onSelect,
  surface = 'light',
  label = 'Slide controls',
}) {
  if (count <= 1) return null;

  const goPrev = () => onSelect((activeIndex - 1 + count) % count);
  const goNext = () => onSelect((activeIndex + 1) % count);

  return (
    <div
      className={`mobile-slide-controls is-${surface}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className="mobile-slide-btn"
        onClick={goPrev}
        aria-label="Previous slide"
      >
        <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <div className="mobile-slide-dots" role="tablist" aria-label="Slide index">
        {Array.from({ length: count }, (_, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${idx + 1} of ${count}`}
              className={`mobile-slide-dot${isActive ? ' is-active' : ''}`}
              onClick={() => onSelect(idx)}
            />
          );
        })}
      </div>

      <button
        type="button"
        className="mobile-slide-btn"
        onClick={goNext}
        aria-label="Next slide"
      >
        <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
