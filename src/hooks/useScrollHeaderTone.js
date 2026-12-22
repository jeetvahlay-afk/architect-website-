import { useEffect, useState } from 'react';

/**
 * Tracks whether dark surface sections currently pass beneath the fixed top navbar.
 */
export function useScrollHeaderTone(currentPath) {
  const [overDark, setOverDark] = useState(true);

  useEffect(() => {
    const checkSurface = () => {
      const darkSections = document.querySelectorAll(
        '.hero, .discipline-hero, .projects, .contact'
      );
      let isDark = false;
      for (const el of darkSections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 72 && rect.bottom >= 36) {
          isDark = true;
          break;
        }
      }
      setOverDark(isDark);
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkSurface();
      });
    };

    checkSurface();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [currentPath]);

  return overDark;
}
