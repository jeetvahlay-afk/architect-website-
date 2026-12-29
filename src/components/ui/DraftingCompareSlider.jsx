import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

/**
 * Clean before/after comparison slider contrasting a 3D white clay architectural
 * massing model against the completed built photograph.
 */
export function DraftingCompareSlider({
  beforeImage,
  image,
  alt,
  disciplineName,
  flipBefore = false,
  aspect = 'wide',
}) {
  const containerRef = useRef(null);
  const [splitPercent, setSplitPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, next)));
  }, []);

  const handlePointerDown = (event) => {
    if (event.target.closest('button')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplitPercent((prev) => Math.max(4, prev - 4));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplitPercent((prev) => Math.min(96, prev + 4));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSplitPercent(4);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSplitPercent(96);
    }
  };

  return (
    <div className="cad-compare-wrap">
      <div
        ref={containerRef}
        data-cursor="DRAG"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`cad-compare-stage ${aspect === 'square' ? 'is-square' : 'is-wide'}`}
      >
        <img
          src={image}
          alt={alt}
          width={668}
          height={720}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="cad-compare-base-img"
        />

        <div
          aria-hidden="true"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          className={`cad-compare-overlay ${isDragging ? 'is-dragging' : ''}`}
        >
          <img
            src={beforeImage || image}
            alt=""
            width={668}
            height={720}
            loading="lazy"
            decoding="async"
            draggable={false}
            style={flipBefore ? { transform: 'scaleX(-1)' } : undefined}
            className="cad-compare-wire-img"
          />
        </div>

        <button
          type="button"
          className={`cad-compare-badge is-left ${splitPercent < 16 ? 'is-hidden' : ''}`}
          onClick={() => setSplitPercent(90)}
        >
          Before
        </button>
        <button
          type="button"
          className={`cad-compare-badge is-right ${splitPercent > 84 ? 'is-hidden' : ''}`}
          onClick={() => setSplitPercent(10)}
        >
          After
        </button>

        <div
          role="slider"
          tabIndex={0}
          aria-label={`${disciplineName} before and after comparison`}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(splitPercent)}
          onKeyDown={handleKeyDown}
          style={{ left: `${splitPercent}%` }}
          className="cad-compare-divider"
        >
          <span className="cad-compare-line" aria-hidden="true" />
          <span className="cad-compare-knob">
            <MoveHorizontal size={15} strokeWidth={2} aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}
