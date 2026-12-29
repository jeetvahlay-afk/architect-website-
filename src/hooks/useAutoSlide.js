import { useEffect, useRef, useState } from 'react';

const MOBILE_MAX_WIDTH = 960;

/**
 * Shared mobile/tablet (<= 960px) auto-sliding, touch-swipeable tab hook.
 * Automatically pauses on hover/touch, hidden tab, or reduced-motion preference,
 * and scrolls the active pill tab into view inside its horizontal tablist.
 */
export function useAutoSlide({ count, activeIndex, setActiveIndex, intervalMs = 3800 }) {
  const [paused, setPaused] = useState(false);
  const tabListRef = useRef(null);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    if (count <= 1 || paused) return undefined;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      if (document.hidden || window.innerWidth > MOBILE_MAX_WIDTH) return;
      setActiveIndex((prev) => (prev + 1) % count);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [count, paused, intervalMs, setActiveIndex]);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth > MOBILE_MAX_WIDTH) return undefined;
    if (activeIndex === 0) return undefined;
    const raf = window.requestAnimationFrame(() => {
      const listEl = tabListRef.current;
      if (!listEl) return;
      const activeBtn = listEl.querySelector('[aria-selected="true"]');
      if (!activeBtn) return;
      const targetLeft =
        activeBtn.offsetLeft - (listEl.clientWidth - activeBtn.offsetWidth) / 2;
      listEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeIndex]);

  const onSwipeStart = (e) => {
    if (window.innerWidth > MOBILE_MAX_WIDTH) return;
    setPaused(true);
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const onSwipeEnd = (e) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    setPaused(false);
    if (startX == null || window.innerWidth > MOBILE_MAX_WIDTH) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (endX == null) return;
    const dx = endX - startX;
    if (Math.abs(dx) < 40) return;
    setActiveIndex((prev) => (dx < 0 ? (prev + 1) % count : (prev - 1 + count) % count));
  };

  const bindControls = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onTouchStart: onSwipeStart,
    onTouchEnd: onSwipeEnd,
    onTouchCancel: () => setPaused(false),
  };

  return { tabListRef, bindControls };
}
