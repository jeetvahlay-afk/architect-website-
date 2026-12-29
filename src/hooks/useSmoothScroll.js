import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { smoothScrollTo } from '../lib/smoothScroll.js';

const DISCIPLINE_PATHS = [
  '/construction',
  '/architecture',
  '/interior-design',
  '/interior-architecture',
];

/**
 * Coordinates global Lenis smooth scrolling, hash navigation, and loader signal.
 */
export function useSmoothScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const isTouchOrMobile =
      typeof window !== 'undefined' &&
      (window.innerWidth <= 960 ||
        window.matchMedia?.('(pointer: coarse)')?.matches);

    if (
      typeof window === 'undefined' ||
      typeof ResizeObserver === 'undefined' ||
      isTouchOrMobile ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    ) {
      return undefined;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      anchors: false,
    });

    window.__lenis = lenis;
    window.dispatchEvent(new CustomEvent('korda-lenis-ready'));

    return () => {
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const targetId = hash ? hash.replace(/^#/, '') : '';
    if (targetId) {
      let tries = 0;
      const tryScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          smoothScrollTo(el, { duration: 1.0 });
          return;
        }
        if (tries < 6) {
          tries += 1;
          window.setTimeout(tryScroll, 80);
        }
      };
      tryScroll();
      return undefined;
    }
    smoothScrollTo(0, { immediate: true });
    return undefined;
  }, [pathname, hash]);

  useEffect(() => {
    if (DISCIPLINE_PATHS.includes(pathname) || typeof window === 'undefined') {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('korda-video-ready'));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [pathname]);
}
