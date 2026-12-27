import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { Building2, Compass, Layers, Sofa } from 'lucide-react';
import { SERVICES } from '../../data/studio.js';
import { useStudio } from '../../context/studioContextStore.js';
import { smoothScrollTo } from '../../lib/smoothScroll.js';
import { Reveal } from '../ui/Reveal.jsx';

const DESKTOP_BREAKPOINT = 960;
const SERVICE_ICONS = [Building2, Compass, Sofa, Layers];

/**
 * Scroll-driven expandable integrated practice services accordion with unified section header.
 */
export function ServicesSection() {
  const { openService, setOpenService, toggleService } = useStudio();
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const total = SERVICES.length;

  useEffect(() => {
    if (total <= 1 || shouldReduceMotion) return undefined;

    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      const sectionEl = sectionRef.current;
      if (!sectionEl || window.innerWidth <= DESKTOP_BREAKPOINT) return;

      const lenis = window.__lenis;
      const scrollY = lenis ? lenis.scroll : window.scrollY;
      const top = sectionEl.offsetTop;
      const span = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (scrollY - top) / span));
      const nextIdx = Math.round(progress * (total - 1));
      setOpenService((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const requestSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncFromScroll);
    };

    syncFromScroll();

    let unbindLenis;
    const attachLenis = () => {
      const lenis = window.__lenis;
      if (lenis && typeof lenis.on === 'function') {
        lenis.on('scroll', requestSync);
        unbindLenis = () => lenis.off('scroll', requestSync);
      }
    };

    attachLenis();
    window.addEventListener('korda-lenis-ready', attachLenis);
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', requestSync, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (unbindLenis) unbindLenis();
      window.removeEventListener('korda-lenis-ready', attachLenis);
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', requestSync);
    };
  }, [total, shouldReduceMotion, setOpenService]);

  const handleSelectService = (idx) => {
    if (window.innerWidth <= DESKTOP_BREAKPOINT || shouldReduceMotion || !sectionRef.current) {
      toggleService(idx);
      return;
    }
    const sectionEl = sectionRef.current;
    const top = sectionEl.offsetTop;
    const span = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
    const targetY = top + (idx / Math.max(1, total - 1)) * span;
    smoothScrollTo(targetY, { duration: 0.7 });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      data-section
      className="services services--scroll-track"
    >
      <div className="services-sticky">
        <div className="services-inner">
          <div className="services-head">
            <div>
              <h2 className="services-title">
                Architecture, Interiors &amp; Turnkey Delivery.
              </h2>
            </div>
            <p className="services-subtitle">
              One accountable studio across concept design, bespoke interior fit-outs, and ground-up civil execution.
            </p>
          </div>

          <div className="services-mobile-tabs" role="tablist" aria-label="Studio disciplines">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const shortLabel = service.title.replace(/^\d+\s*·\s*/, '').split('&')[0].trim();
              const isSelected = openService === idx;
              return (
                <button
                  key={`tab-${service.title}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`services-mobile-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setOpenService(idx)}
                >
                  <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{shortLabel}</span>
                </button>
              );
            })}
          </div>

          {(() => {
            const activeSvc = SERVICES[openService] || SERVICES[0];
            return (
              <div className="services-mobile-card" role="tabpanel">
                <p className="services-mobile-desc">{activeSvc.desc}</p>
                <div className="services-mobile-foot">
                  <span className="services-mobile-tag">{activeSvc.price}</span>
                  {activeSvc.routeTo && (
                    <Link to={activeSvc.routeTo} className="service-link-btn">
                      <span>{activeSvc.routeLabel}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })()}

          <ul className="service-list">
            {SERVICES.map((service, idx) => {
              const isOpen = openService === idx;
              return (
                <Reveal
                  as="li"
                  key={service.title}
                  className={`service ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="service-head"
                    onMouseEnter={() => setOpenService(idx)}
                    onClick={() => handleSelectService(idx)}
                    aria-expanded={isOpen}
                  >
                    <h3>{service.title}</h3>
                    <span className="plus" aria-hidden="true" />
                  </button>

                  <div className="service-body">
                    <div className="service-body-inner">
                      <div>
                        <p className="service-desc">{service.desc}</p>
                        <div className="service-actions-row">
                          <p className="service-price">
                            <span>DISCIPLINE</span>
                            {service.price}
                          </p>
                          {service.routeTo && (
                            <Link to={service.routeTo} className="service-link-btn">
                              <span>{service.routeLabel}</span>
                              <span aria-hidden="true">↗</span>
                            </Link>
                          )}
                        </div>
                      </div>
                      <img src={service.image} alt={service.title} loading="lazy" />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
