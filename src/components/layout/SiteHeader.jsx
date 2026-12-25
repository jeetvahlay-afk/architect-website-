import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone, X } from 'lucide-react';
import { HEADER_NAV_ITEMS } from '../../data/navigation.js';
import { CONTACT_CONTENT, STUDIO_INFO } from '../../data/studio.js';
import { useStudio } from '../../context/studioContextStore.js';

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
const NAV_SUBTITLES = {
  '/': 'Studio Overview & Showcase',
  '/construction': 'Turnkey Civil & RCC Works',
  '/architecture': 'Design, Massing & BIM',
  '/interior-design': 'Millwork, Lighting & Interiors',
  '/projects': 'Complete Built Archive',
  '/about': 'Practice, Ethos & Cities',
};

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
  const [scrollProgress, setScrollProgress] = useState(0);
  const navMenuRef = useRef(null);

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

  useLayoutEffect(() => {
    const items = navMenuRef.current?.querySelectorAll('.liquid-nav-item');
    const activeEl = activeIndex >= 0 && items ? items[activeIndex] : null;
    moveIndicatorToEl(activeEl || null);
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
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrolled(y > 48);
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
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
                onMouseEnter={(e) => moveIndicatorToEl(e.currentTarget)}
                onFocus={(e) => moveIndicatorToEl(e.currentTarget)}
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
            <span />
            <span />
            <span />
          </button>
        </div>

        <span
          className="liquid-progress-line"
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      <div
        className={`liquid-mobile-backdrop ${menuOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        className={`liquid-mobile-menu is-over-light ${
          menuOpen ? 'active' : ''
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile and Tablet Navigation"
        aria-hidden={!menuOpen}
      >
        <div className="liquid-drawer-head">
          <div className="liquid-drawer-kicker">
            <span className="liquid-drawer-dot" aria-hidden="true" />
            <span>NAVIGATION // {STUDIO_INFO.brand.toUpperCase()}</span>
          </div>
          <button
            type="button"
            className="liquid-drawer-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <nav className="liquid-drawer-nav" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item, idx) => {
            const active = idx === activeIndex;
            const num = String(idx + 1).padStart(2, '0');
            const sub = NAV_SUBTITLES[item.to];
            return (
              <Link
                key={item.label}
                to={resolveNavHref(item)}
                className={`liquid-mobile-link ${active ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(item, e)}
              >
                <span className="liquid-mobile-num">{num}</span>
                <span className="liquid-mobile-copy">
                  <span className="liquid-mobile-label">{item.label}</span>
                  {sub && <span className="liquid-mobile-sub">{sub}</span>}
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.8}
                  className="liquid-mobile-arrow"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="liquid-drawer-footer">
          <div className="liquid-drawer-utils">
            <a
              href={`tel:${STUDIO_INFO.studioTel.replace(/\s+/g, '')}`}
              className="liquid-drawer-util-btn"
            >
              <Phone size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>{STUDIO_INFO.studioTel}</span>
            </a>
            <a
              href={CONTACT_CONTENT.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-drawer-util-btn"
            >
              <MapPin size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>Anand Studio</span>
            </a>
          </div>

          {CONTACT_ITEM && (
            <Link
              to={resolveNavHref(CONTACT_ITEM)}
              className="liquid-mobile-cta"
              onClick={(e) => handleLinkClick(CONTACT_ITEM, e)}
            >
              <span>Start a Project · {CONTACT_ITEM.label}</span>
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          )}

          <div className="liquid-mobile-foot">
            {STUDIO_INFO.email && <span>{STUDIO_INFO.email}</span>}
            <span>{CONTACT_CONTENT.hours}</span>
          </div>
        </div>
      </div>
    </>
  );
}
