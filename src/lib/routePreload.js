/**
 * Shared dynamic-import loaders so routes prefetch smoothly on hover/idle
 * before the user clicks, making page-to-page navigation feel instant.
 */
export const ROUTE_LOADERS = {
  '/construction': () => import('../pages/ConstructionPage.jsx'),
  '/architecture': () => import('../pages/ArchitecturePage.jsx'),
  '/interior-design': () => import('../pages/InteriorDesignPage.jsx'),
  '/projects': () => import('../pages/ProjectsPage.jsx'),
  '/project-detail': () => import('../pages/ProjectDetailPage.jsx'),
  '/about': () => import('../pages/AboutPage.jsx'),
  '/faq': () => import('../pages/FaqPage.jsx'),
  '/contact': () => import('../pages/ContactPage.jsx'),
  '/admin': () => import('../pages/AdminPage.jsx'),
  '/placeholder': () => import('../pages/PlaceholderSectionPage.jsx'),
};

const prefetched = new Set();

export function preloadRoute(path) {
  const key =
    path === '/architect'
      ? '/architecture'
      : path === '/interior' || path === '/interior-architecture'
        ? '/interior-design'
        : path;

  const loader = ROUTE_LOADERS[key];
  if (!loader || prefetched.has(key)) return;
  prefetched.add(key);
  loader().catch(() => {
    prefetched.delete(key);
  });
}

export function prefetchPrimaryRoutesIdle() {
  if (typeof window === 'undefined') return () => {};
  const targets = [
    '/construction',
    '/architecture',
    '/interior-design',
    '/projects',
    '/about',
    '/contact',
    '/faq',
  ];

  let cancelled = false;
  const run = () => {
    if (cancelled) return;
    targets.forEach((path, idx) => {
      window.setTimeout(() => {
        if (!cancelled) preloadRoute(path);
      }, idx * 180);
    });
  };

  const idleId =
    typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback(run, { timeout: 2200 })
      : window.setTimeout(run, 1200);

  return () => {
    cancelled = true;
    if (typeof window.cancelIdleCallback === 'function') {
      window.cancelIdleCallback(idleId);
    } else {
      window.clearTimeout(idleId);
    }
  };
}
