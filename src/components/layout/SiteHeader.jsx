import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HEADER_NAV_ITEMS } from '../../data/navigation.js';
import { CONTACT_CONTENT, STUDIO_INFO } from '../../data/studio.js';
import { useStudio } from '../../context/studioContextStore.js';
import { preloadRoute } from '../../lib/routePreload.js';
import { SocialIconLinks } from '../ui/SocialIconLinks.jsx';

function isRouteActive(item, currentPath) {
  if (item.hash) return false;
  if (item.to === '/') return currentPath === '/';
  if (item.to === '/architecture') {
    return (
      currentPath.startsWith('/architecture') ||
      currentPath.startsWith('/architect')
    );
  }
  if (item.to === '/interior-design') {
    return (
      currentPath.startsWith('/interior-design') ||
      currentPath.startsWith('/interior-architecture') ||
      currentPath.startsWith('/interior')
    );
  }
  return currentPath.startsWith(item.to);
}

function resolveNavHref(item) {
  return item.hash ? `${item.to}#${item.hash}` : item.to;
}

const NAV_LINKS = HEADER_NAV_ITEMS.filter((item) => item.label !== 'Contact');
const CONTACT_ITEM = HEADER_NAV_ITEMS.find((item) => item.label === 'Contact');

/**
 * Adaptive architectural navigation bar with dual light/dark surface polarity,
 * sliding precision underline, scroll compaction, and numbered mobile drawer.
 */
export function SiteHeader() {
  const { menuOpen, toggleMenu, closeMenu, scrollToSection } = useStudio();
  const { pathname } = useLocation();
  const currentPath = pathname || '/';
  const [indicator, setIndicator] = useState({ width: 0, left: 0, opacity: 0 });
  const [scrolled, setScrolled] = useState(false);
  const navMenuRef = useRef(null);
  const progressLineRef = useRef(null);
  const maxScrollRef = useRef(1);

  const activeIndex = NAV_LINKS.findIndex((item) => isRouteActive(item, currentPath));

  const moveIndicatorToEl = useCallback((el) => {
    if (!el) {
      setIndicator((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }
    setIndicator({
      width: el.offsetWidth,
      left: el.offsetLeft,
      opacity: 1,
    });
  }, []);

  const syncActiveIndicator = () => {
    const items = navMenuRef.current?.querySelectorAll('.liquid-nav-item');
    const activeEl = activeIndex >= 0 && items ? items[activeIndex] : null;
    moveIndicatorToEl(activeEl || null);
  };

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const items = navMenuRef.current?.querySelectorAll('.liquid-nav-item');
      const activeEl = activeIndex >= 0 && items ? items[activeIndex] : null;
      moveIndicatorToEl(activeEl || null);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeIndex, currentPath, moveIndicatorToEl]);

  useEffect(() => {
    let mounted = true;
    const sync = () => {
      const items = navMenuRef.current?.querySelectorAll('.liquid-nav-item');
      const activeEl = activeIndex >= 0 && items ? items[activeIndex] : null;
      moveIndicatorToEl(activeEl || null);
    };
    const onResize = () => {
      if (window.innerWidth > 900) closeMenu();
      sync();
    };

    window.addEventListener('resize', onResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (mounted) sync();
      });
    }

    return () => {
      mounted = false;
      window.removeEventListener('resize', onResize);
    };
  }, [activeIndex, closeMenu, moveIndicatorToEl]);

  useEffect(() => {
    let rafId = 0;

    const measureMaxScroll = () => {
      maxScrollRef.current = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const nextScrolled = y > 48;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      if (progressLineRef.current) {
        const progress = Math.min(1, Math.max(0, y / maxScrollRef.current));
        progressLineRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    let measureRaf = 0;
    const onResize = () => {
      if (measureRaf) return;
      measureRaf = window.requestAnimationFrame(() => {
        measureRaf = 0;
        measureMaxScroll();
        onScroll();
      });
    };

    onResize();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(document.documentElement);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (measureRaf) window.cancelAnimationFrame(measureRaf);
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [currentPath]);

  useEffect(() => {
    closeMenu();
  }, [currentPath, closeMenu]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (item, e) => {
    closeMenu();
    if (item.hash && currentPath === '/') {
      e.preventDefault();
      scrollToSection(item.hash);
    }
  };

  return (
    <>
      <header
        className={`liquid-nav is-over-light ${
          scrolled ? 'is-scrolled' : ''
        } ${menuOpen ? 'is-menu-open' : ''}`}
      >
        <Link
          to="/"
          className="liquid-logo"
          onClick={closeMenu}
          aria-label="JP build_tech Home"
        >
          <img
            src="/assets/jp-buildtech-logo.svg"
            alt="JP build_tech — from dreams to reality"
            className="liquid-logo-mark"
            width={420}
            height={132}
            decoding="async"
          />
        </Link>

        <nav
          ref={navMenuRef}
          className="liquid-nav-menu"
          aria-label="Main Navigation"
          onMouseLeave={syncActiveIndicator}
        >
          <div
            className="liquid-indicator"
            aria-hidden="true"
            style={{
              width: `${indicator.width}px`,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.opacity,
            }}
          />

          {NAV_LINKS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <Link
                key={item.label}
                to={resolveNavHref(item)}
                className={`liquid-nav-item ${active ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(item, e)}
                onMouseEnter={(e) => {
                  moveIndicatorToEl(e.currentTarget);
                  preloadRoute(item.to);
                }}
                onFocus={(e) => {
                  moveIndicatorToEl(e.currentTarget);
                  preloadRoute(item.to);
                }}
                onTouchStart={() => preloadRoute(item.to)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="liquid-actions">
          {CONTACT_ITEM && (
            <Link
              to={resolveNavHref(CONTACT_ITEM)}
              className="liquid-cta"
              onClick={(e) => handleLinkClick(CONTACT_ITEM, e)}
              onMouseEnter={() => preloadRoute(CONTACT_ITEM.to)}
              onFocus={() => preloadRoute(CONTACT_ITEM.to)}
              onTouchStart={() => preloadRoute(CONTACT_ITEM.to)}
            >
              <span>{CONTACT_ITEM.label}</span>
              <ArrowUpRight size={14} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          )}

          <button
            type="button"
            className={`liquid-mobile-btn ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="liquid-mobile-btn-bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        <span
          ref={progressLineRef}
          className="liquid-progress-line"
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
        />
      </header>

      <div
        className={`liquid-mobile-backdrop ${menuOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        className={`liquid-mobile-menu ${menuOpen ? 'active' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile and Tablet Navigation"
        aria-hidden={!menuOpen}
      >
        <nav className="liquid-drawer-nav" aria-label="Mobile Navigation">
          {HEADER_NAV_ITEMS.map((item, idx) => {
            const active = isRouteActive(item, currentPath);
            return (
              <Link
                key={item.label}
                to={resolveNavHref(item)}
                className={`liquid-mobile-link ${active ? 'active' : ''}`}
                style={{ '--nav-i': idx }}
                onClick={(e) => handleLinkClick(item, e)}
              >
                <span className="liquid-mobile-label">{item.label}</span>
                <span className="liquid-mobile-active-dot" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className="liquid-drawer-footer">
          <div className="liquid-drawer-meta">
            <div className="liquid-drawer-contacts">
              <a
                href={`tel:${STUDIO_INFO.studioTel.replace(/\s+/g, '')}`}
                className="liquid-drawer-contact-link"
              >
                {STUDIO_INFO.studioTel}
              </a>
              {STUDIO_INFO.email && (
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="liquid-drawer-contact-link"
                >
                  {STUDIO_INFO.email}
                </a>
              )}
              <span className="liquid-drawer-hours">{CONTACT_CONTENT.hours}</span>
            </div>

            <SocialIconLinks
              className="liquid-drawer-socials"
              linkClassName="liquid-drawer-social-btn"
            />
          </div>
        </div>
      </div>
    </>
  );
}
