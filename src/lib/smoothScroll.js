/**
 * Programmatic smooth scrolling using global Lenis instance when available,
 * with native browser fallback for reduced-motion or uninitialized environments.
 */
export function smoothScrollTo(target, options = {}) {
  if (typeof window === 'undefined') return;

  const lenis = window.__lenis;
  if (lenis && typeof lenis.scrollTo === 'function') {
    lenis.scrollTo(target, { duration: 1.05, ...options });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: options.immediate ? 'auto' : 'smooth',
    });
    return;
  }

  const element =
    typeof target === 'string' ? document.querySelector(target) : target;
  if (element && typeof element.scrollIntoView === 'function') {
    element.scrollIntoView({
      behavior: options.immediate ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}

/**
 * Scroll relative to current vertical window offset.
 */
export function smoothScrollBy(deltaY, options = {}) {
  if (typeof window === 'undefined') return;
  const targetY = Math.max(0, window.scrollY + deltaY);
  smoothScrollTo(targetY, options);
}
