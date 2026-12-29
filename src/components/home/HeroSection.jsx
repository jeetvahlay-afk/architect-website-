import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT } from '../../data/studio.js';

const QuoteModal = lazy(() =>
  import('../ui/QuoteModal.jsx').then((mod) => ({ default: mod.QuoteModal }))
);

/**
 * Editorial full-bleed architectural hero with open-sky headline above the villa,
 * seamless sky extension, and smooth scroll-driven Day -> Night crossfade.
 */
export function HeroSection({
  dayImage = HERO_CONTENT.dayImage,
  nightImage = HERO_CONTENT.nightImage,
  isPageHero = false,
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);

  const trackRef = useRef(null);
  const nightLayerRef = useRef(null);
  const readyDispatchedRef = useRef(false);

  const notifyLoaderReady = () => {
    if (readyDispatchedRef.current) return;
    readyDispatchedRef.current = true;
    window.dispatchEvent(new CustomEvent('korda-video-ready'));
  };

  useEffect(() => {
    const fallback = window.setTimeout(notifyLoaderReady, 220);
    return () => window.clearTimeout(fallback);
  }, []);

  // Single-layer GPU Day -> Night crossfade with frame-rate-independent damping.
  useEffect(() => {
    let rafId = 0;
    let cachedTop = 0;
    let cachedSpan = 1;
    let current = 0;
    let target = 0;
    let lastTime = 0;
    let lastWritten = -1;
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      cachedTop = track.offsetTop;
      cachedSpan = Math.max(1, track.offsetHeight - window.innerHeight);
    };

    const readTarget = () => {
      const lenis = window.__lenis;
      const scrollY = lenis ? lenis.scroll : window.scrollY;
      return Math.min(1, Math.max(0, (scrollY - cachedTop) / cachedSpan));
    };

    const writeOpacity = (val) => {
      if (Math.abs(val - lastWritten) < 0.0008) return;
      lastWritten = val;
      if (nightLayerRef.current) {
        nightLayerRef.current.style.opacity = val.toFixed(4);
      }
    };

    const tick = (now) => {
      rafId = 0;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      target = readTarget();

      if (reduceMotion) {
        current = target;
        writeOpacity(current);
        return;
      }

      const factor = 1 - Math.exp(-8.5 * dt);
      current += (target - current) * factor;

      if (Math.abs(target - current) < 0.001) {
        current = target;
        writeOpacity(current);
        lastTime = 0;
        return;
      }

      writeOpacity(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const requestSync = () => {
      target = readTarget();
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      measure();
      requestSync();
    };

    measure();
    current = readTarget();
    target = current;
    writeOpacity(current);

    let unbindLenis = null;
    const attachLenis = () => {
      if (unbindLenis) unbindLenis();
      const lenis = window.__lenis;
      if (lenis && typeof lenis.on === 'function') {
        unbindLenis = lenis.on('scroll', requestSync);
      }
    };
    attachLenis();

    window.addEventListener('korda-lenis-ready', attachLenis);
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let ro;
    if (typeof ResizeObserver !== 'undefined' && trackRef.current) {
      ro = new ResizeObserver(onResize);
      ro.observe(trackRef.current);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      if (unbindLenis) unbindLenis();
      window.removeEventListener('korda-lenis-ready', attachLenis);
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      id="home"
      data-section
      ref={trackRef}
      className={`brix-hero-track${isPageHero ? ' is-page' : ''}`}
    >
      <div className="brix-hero">
        {/* Static Day Composite Layer */}
        <div className="brix-hero-layer brix-hero-layer--day" aria-hidden="true">
          <div className="brix-hero-sky brix-hero-sky--day" />
          <div className="brix-hero-photo-stage">
            <img
              src={dayImage}
              alt=""
              width={1344}
              height={756}
              decoding="async"
              fetchPriority="high"
              onLoad={notifyLoaderReady}
              onError={notifyLoaderReady}
              className="brix-hero-img"
            />
          </div>
          <div className="brix-hero-scrim brix-hero-scrim--day" />
        </div>

        {/* Single GPU-Promoted Night Composite Layer (1 opacity write per frame) */}
        <div
          ref={nightLayerRef}
          className="brix-hero-layer brix-hero-layer--night"
          style={{ opacity: 0 }}
          aria-hidden="true"
        >
          <div className="brix-hero-sky brix-hero-sky--night" />
          <div className="brix-hero-photo-stage">
            <img
              src={nightImage}
              alt={HERO_CONTENT.title}
              width={1344}
              height={756}
              decoding="async"
              onLoad={notifyLoaderReady}
              onError={notifyLoaderReady}
              className="brix-hero-img"
            />
          </div>
          <div className="brix-hero-scrim brix-hero-scrim--night" />
        </div>

        {/* Foreground editorial content */}
        <div className="brix-hero-inner">
          <div className="brix-hero-copy">
            <h1 className="brix-hero-title">
              {HERO_CONTENT.headlineLine1}
              <br />
              <span>{HERO_CONTENT.headlinePrefix} </span>
              <em>{HERO_CONTENT.headlineAccent}</em>
            </h1>

            <button
              type="button"
              className="brix-hero-cta"
              onClick={() => setQuoteOpen(true)}
            >
              <span className="brix-hero-cta-label">{HERO_CONTENT.ctaLabel}</span>
              <span className="brix-hero-cta-icon" aria-hidden="true">
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </span>
            </button>
          </div>

          {/* Left mid-edge verified studio origin */}
          <div className="brix-hero-origin">
            <span className="brix-hero-origin-label">{HERO_CONTENT.originLabel}</span>
            <span className="brix-hero-origin-value">{HERO_CONTENT.originValue}</span>
          </div>

          {/* Glass architectural callouts with SVG leader lines */}
          <div className="brix-callout brix-callout--right" aria-hidden="true">
            <div className="brix-callout-card">
              <strong>{HERO_CONTENT.callouts.built.title}</strong>
              <p>{HERO_CONTENT.callouts.built.text}</p>
            </div>
            <svg className="brix-callout-line" viewBox="0 0 110 74" fill="none">
              <line x1="110" y1="2" x2="10" y2="64" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="8" cy="66" r="5" fill="rgba(255,255,255,0.22)" />
              <circle cx="8" cy="66" r="2.5" fill="currentColor" />
            </svg>
          </div>

          <div className="brix-callout brix-callout--left" aria-hidden="true">
            <div className="brix-callout-card">
              <strong>{HERO_CONTENT.callouts.qa.title}</strong>
              <p>{HERO_CONTENT.callouts.qa.text}</p>
            </div>
            <svg className="brix-callout-line" viewBox="0 0 112 58" fill="none">
              <line x1="0" y1="52" x2="102" y2="10" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="104" cy="8" r="5" fill="rgba(255,255,255,0.22)" />
              <circle cx="104" cy="8" r="2.5" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {!isPageHero && quoteOpen && (
        <Suspense fallback={null}>
          <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
        </Suspense>
      )}
    </section>
  );
}
