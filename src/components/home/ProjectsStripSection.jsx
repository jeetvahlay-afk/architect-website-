import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useContentStore } from '../../context/contentStore.js';
import { smoothScrollTo } from '../../lib/smoothScroll.js';

const DESKTOP_BREAKPOINT = 960;
const CARD_STEP_PX = 190; // 172px inactive square + 18px gap

/**
 * Scroll-driven sticky horizontal spotlight across 5 fixed projects on #030638.
 */
export function ProjectsStripSection() {
  const { projects } = useContentStore();
  const featured = projects.slice(0, 5);
  const total = featured.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const progressBarRef = useRef(null);
  const cardRefs = useRef([]);
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const safeIndex = total ? activeIndex % total : 0;

  useEffect(() => {
    if (total <= 1 || shouldReduceMotion) return undefined;

    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      const sectionEl = sectionRef.current;
      const trackEl = trackRef.current;
      if (!sectionEl || !trackEl) return;

      if (window.innerWidth <= DESKTOP_BREAKPOINT) {
        trackEl.style.transform = '';
        cardRefs.current.forEach((cardEl) => {
          if (!cardEl) return;
          cardEl.style.opacity = '';
          cardEl.style.transform = '';
          cardEl.style.pointerEvents = '';
        });
        return;
      }

      const lenis = window.__lenis;
      const scrollY = lenis ? lenis.scroll : window.scrollY;
      const top = sectionEl.offsetTop;
      const span = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (scrollY - top) / span));

      const activeFloat = progress * (total - 1);
      const translateX = -activeFloat * CARD_STEP_PX;
      trackEl.style.transform = `translate3d(${translateX}px, 0, 0)`;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, progress)})`;
      }

      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;
        const delta = idx - activeFloat;
        if (delta < -0.15) {
          const exitAlpha = Math.max(0, 1 + delta * 1.45);
          const exitScale = 0.88 + exitAlpha * 0.12;
          cardEl.style.opacity = String(exitAlpha);
          cardEl.style.transform = `scale(${exitScale})`;
          cardEl.style.pointerEvents = exitAlpha < 0.15 ? 'none' : 'auto';
        } else {
          const prox = Math.max(0, 1 - Math.min(1, Math.abs(delta)));
          cardEl.style.opacity = String(0.68 + prox * 0.32);
          cardEl.style.transform = `scale(${0.96 + prox * 0.04})`;
          cardEl.style.pointerEvents = 'auto';
        }
      });

      const nextIdx = Math.round(activeFloat);
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const requestSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncFromScroll);
    };

    syncFromScroll();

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
    window.addEventListener('resize', requestSync, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (unbindLenis) unbindLenis();
      window.removeEventListener('korda-lenis-ready', attachLenis);
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', requestSync);
    };
  }, [total, shouldReduceMotion]);

  useEffect(() => {
    if (total <= 1 || shouldReduceMotion || isPaused) return undefined;

    const timer = window.setInterval(() => {
      if (document.hidden || window.innerWidth > DESKTOP_BREAKPOINT) return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % total;
        const viewportEl = viewportRef.current;
        const cardEl = cardRefs.current[next];
        if (viewportEl && cardEl) {
          viewportEl.scrollTo({
            left: Math.max(0, cardEl.offsetLeft - viewportEl.offsetLeft),
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 3500);

    return () => window.clearInterval(timer);
  }, [total, shouldReduceMotion, isPaused]);

  if (!total) return null;

  const scrollToProject = (targetIdx) => {
    const clamped = (targetIdx + total) % total;
    const sectionEl = sectionRef.current;
    if (
      sectionEl &&
      window.innerWidth > DESKTOP_BREAKPOINT &&
      !shouldReduceMotion &&
      total > 1
    ) {
      const span = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
      const targetY = sectionEl.offsetTop + (clamped / (total - 1)) * span;
      smoothScrollTo(targetY, { duration: 0.8 });
    } else {
      setActiveIndex(clamped);
      const viewportEl = viewportRef.current;
      const cardEl = cardRefs.current[clamped];
      if (viewportEl && cardEl) {
        viewportEl.scrollTo({
          left: Math.max(0, cardEl.offsetLeft - viewportEl.offsetLeft),
          behavior: 'smooth',
        });
      }
    }
  };

  const handleMobileViewportScroll = () => {
    if (window.innerWidth > DESKTOP_BREAKPOINT) return;
    const viewportEl = viewportRef.current;
    if (!viewportEl) return;
    const scrollLeft = viewportEl.scrollLeft;
    let closest = 0;
    let minDist = Infinity;
    cardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl) return;
      const dist = Math.abs(cardEl.offsetLeft - viewportEl.offsetLeft - scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex((prev) => (prev === closest ? prev : closest));
  };

  return (
    <section
      id="projects"
      data-section
      ref={sectionRef}
      className="projects projects--scroll-track"
    >
      <div className="projects-sticky">
        <div className="projects-inner projects-spotlight-shell">
          <div className="projects-spotlight-aside">
            <h2>Built Works.</h2>

            <div className="projects-spotlight-meta">
              <span className="projects-spotlight-counter">
                {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <div className="projects-spotlight-nav">
                <button
                  type="button"
                  className="projects-step-btn"
                  aria-label="Previous project"
                  onClick={() => scrollToProject(safeIndex - 1)}
                >
                  <ChevronLeft size={14} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="projects-step-btn"
                  aria-label="Next project"
                  onClick={() => scrollToProject(safeIndex + 1)}
                >
                  <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="projects-progress-track" aria-hidden="true">
              <span
                ref={progressBarRef}
                className="projects-progress-fill"
                style={{
                  transform: `scaleX(${Math.max(0.06, (safeIndex + 1) / total)})`,
                }}
              />
            </div>

            <Link to="/projects" className="projects-all-btn">
              <span>All Projects</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div
            ref={viewportRef}
            className="projects-track-viewport"
            onScroll={handleMobileViewportScroll}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onTouchCancel={() => setIsPaused(false)}
          >
            <div ref={trackRef} className="projects-track">
              {featured.map((project, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <article
                    key={project.slug}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`projects-fixed-card${isActive ? ' is-active' : ''}`}
                  >
                    <button
                      type="button"
                      className="projects-fixed-plate"
                      data-cursor-label={isActive ? 'VIEW PROJECT' : 'FOCUS'}
                      aria-label={
                        isActive
                          ? `Open ${project.name}`
                          : `Scroll to ${project.name}`
                      }
                      onClick={() => {
                        if (isActive || window.innerWidth <= DESKTOP_BREAKPOINT) {
                          navigate(`/projects/${project.slug}`);
                        } else {
                          scrollToProject(idx);
                        }
                      }}
                    >
                      <span className="projects-bracket projects-bracket--tr" aria-hidden="true" />
                      <span className="projects-bracket projects-bracket--bl" aria-hidden="true" />
                      <span className="projects-fixed-media">
                        <img
                          src={project.image}
                          alt={`${project.name} — ${project.subtitle}`}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                      </span>
                    </button>

                    <div className="projects-fixed-caption">
                      <h3>{project.name}</h3>
                      <p>{project.subtitle || `${project.year} · ${project.location}`}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="projects-mobile-thumbs" aria-label="Select project">
            {featured.map((project, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={`thumb-${project.slug}`}
                  type="button"
                  className={`projects-mobile-thumb ${isActive ? 'is-active' : ''}`}
                  onClick={() => scrollToProject(idx)}
                  aria-label={`Preview ${project.name}`}
                  aria-pressed={isActive}
                >
                  <img src={project.image} alt={project.shortName || project.name} loading="lazy" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
