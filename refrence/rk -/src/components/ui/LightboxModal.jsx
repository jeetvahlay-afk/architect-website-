import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onSelect,
}) {
  const dialogRef = useRef(null);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        onSelect((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onSelect((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onClose, onSelect]);

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null || items.length <= 1 || activeIndex === null) {
      return;
    }
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        onSelect((activeIndex + 1) % items.length);
      } else {
        onSelect((activeIndex - 1 + items.length) % items.length);
      }
    }
  };

  const currentItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label="Project gallery viewer"
      className="m-auto w-[min(1120px,96vw)] max-h-[92dvh] bg-[#FAF8F4] text-[#231F1B] border border-[#231F1B]/16 shadow-2xl p-0 overflow-hidden"
    >
      {currentItem && activeIndex !== null && (
        <div
          className="flex flex-col max-h-[92dvh]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#231F1B]/12">
            <span className="text-xs font-mono tabular-nums text-[#6E655B]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery viewer"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium text-[#231F1B] hover:text-[#8C6B4A] transition-colors cursor-pointer"
            >
              Close
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative bg-[#EFEBE3] flex items-center justify-center min-h-[260px] sm:min-h-[320px] overflow-hidden">
            <img
              src={currentItem.src}
              alt={currentItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-[64dvh] sm:max-h-[68dvh] w-auto object-contain"
            />
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous image"
                  className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#FAF8F4]/95 hover:bg-[#231F1B] hover:text-[#FAF8F4] text-[#231F1B] border border-[#231F1B]/18 transition-colors cursor-pointer shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelect((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#FAF8F4]/95 hover:bg-[#231F1B] hover:text-[#FAF8F4] text-[#231F1B] border border-[#231F1B]/18 transition-colors cursor-pointer shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <p className="px-4 sm:px-5 py-3.5 sm:py-4 text-xs sm:text-sm text-[#524B43] border-t border-[#231F1B]/12 font-display italic">
            {currentItem.caption}
          </p>
        </div>
      )}
    </dialog>
  );
}
