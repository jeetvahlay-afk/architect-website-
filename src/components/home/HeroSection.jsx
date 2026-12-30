import { useEffect, useRef } from 'react';
import { Globe, Mail, Phone } from 'lucide-react';
import { SOCIAL_LINKS } from '../../data/navigation.js';
import { HERO_CONTENT, STUDIO_INFO } from '../../data/studio.js';

function HeroSocialGlyph({ label }) {
  if (label === 'Instagram') {
    return (
      <svg viewBox="0 0 40 40" width="32" height="32" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="5%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="url(#ig-grad)" />
        <rect x="9.5" y="9.5" width="21" height="21" rx="6" stroke="#fff" strokeWidth="2.4" />
        <circle cx="20" cy="20" r="5.2" stroke="#fff" strokeWidth="2.4" />
        <circle cx="26.5" cy="13.5" r="1.5" fill="#fff" />
      </svg>
    );
  }
  if (label === 'Facebook') {
    return (
      <svg viewBox="0 0 40 40" width="32" height="32" fill="none" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#1877F2" />
        <path
          d="M22.2 31V21.5h3.2l.5-3.7h-3.7v-2.4c0-1.1.3-1.8 1.9-1.8h2V10.3c-.3 0-1.5-.1-2.9-.1-2.9 0-4.9 1.8-4.9 5v2.6h-3.3v3.7h3.3V31h3.9Z"
          fill="#fff"
        />
      </svg>
    );
  }
  return (
    <span className="brix-hero-social-badge brix-hero-social-badge--browser" aria-hidden="true">
      <Globe size={17} strokeWidth={2} />
    </span>
  );
}

/**
 * Editorial full-bleed architectural hero with open-sky headline above the villa,
 * seamless sky extension, and smooth scroll-driven Day -> Night crossfade.
 */
export function HeroSection({
  dayImage = HERO_CONTENT.dayImage,
  nightImage = HERO_CONTENT.nightImage,
  isPageHero = false,
}) {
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
            <p className="brix-hero-eyebrow">
              {HERO_CONTENT.eyebrow.split('|').map((item, idx) => (
                <span key={item.trim()} className="brix-hero-eyebrow-item">
                  {idx > 0 && (
                    <span className="brix-hero-eyebrow-sep" aria-hidden="true">
                      |
                    </span>
                  )}
                  <span>{item.trim()}</span>
                </span>
              ))}
            </p>

            <h1 className="brix-hero-title">
              {HERO_CONTENT.headlineLine1}
              <br />
              <span>{HERO_CONTENT.headlinePrefix}</span>
              <br />
              <span className="brix-hero-accent-wrap">
                <em>{HERO_CONTENT.headlineAccent}</em>
                <svg
                  className="brix-hero-underline"
                  viewBox="0 0 360 22"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="brix-underline-grad" x1="0" y1="10" x2="360" y2="10" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0a84ff" />
                      <stop offset="55%" stopColor="#1d6ff2" />
                      <stop offset="100%" stopColor="#0055d4" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 16 C 110 4, 250 4, 356 12"
                    stroke="url(#brix-underline-grad)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <div className="brix-hero-socials" role="group" aria-label="Social Media and Direct Contact">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="brix-hero-social-link"
                >
                  <HeroSocialGlyph label={social.label} />
                </a>
              ))}
              <a
                href={`tel:${STUDIO_INFO.studioTel.replace(/\s+/g, '')}`}
                aria-label={`Call ${STUDIO_INFO.studioTel}`}
                title={STUDIO_INFO.studioTel}
                className="brix-hero-social-link"
              >
                <span className="brix-hero-social-badge brix-hero-social-badge--phone" aria-hidden="true">
                  <Phone size={16} strokeWidth={2} />
                </span>
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                aria-label={`Email ${STUDIO_INFO.email}`}
                title={STUDIO_INFO.email}
                className="brix-hero-social-link"
              >
                <span className="brix-hero-social-badge brix-hero-social-badge--email" aria-hidden="true">
                  <Mail size={16} strokeWidth={2} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
