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
  const featured = projects.slice(0, 8);
  const total = featured.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= DESKTOP_BREAKPOINT
  );
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const progressBarRef = useRef(null);
  const cardRefs = useRef([]);
  const mobileIndexRef = useRef(total);
  const settleTimerRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const safeIndex = total ? ((activeIndex % total) + total) % total : 0;
  const renderedProjects =
    isMobile && total > 1 ? [...featured, ...featured, ...featured] : featured;

  useEffect(() => {
    const onResize = () => {
      const nextMobile = window.innerWidth <= DESKTOP_BREAKPOINT;
      setIsMobile((prev) => (prev === nextMobile ? prev : nextMobile));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!isMobile || total <= 1) return undefined;
    const viewportEl = viewportRef.current;
    const middleCard = cardRefs.current[total];
    if (viewportEl && middleCard) {
      viewportEl.scrollTo({
        left: Math.max(0, middleCard.offsetLeft - viewportEl.offsetLeft),
        behavior: 'auto',
      });
      mobileIndexRef.current = total;
      setActiveIndex(0);
    }
    return () => {
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    };
  }, [isMobile, total]);

  useEffect(() => {
    if (total <= 1 || shouldReduceMotion) return undefined;

    let rafId = 0;
    let cachedTop = 0;
    let cachedSpan = 1;

    const measureSection = () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;
      cachedTop = sectionEl.offsetTop;
      cachedSpan = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
    };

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
      const progress = Math.min(1, Math.max(0, (scrollY - cachedTop) / cachedSpan));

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
          cardEl.style.opacity = String(0.86 + prox * 0.14);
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

    const onResize = () => {
      measureSection();
      requestSync();
    };

    measureSection();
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
    window.addEventListener('resize', onResize, { passive: true });

    let ro;
    if (typeof ResizeObserver !== 'undefined' && sectionRef.current) {
      ro = new ResizeObserver(onResize);
      ro.observe(sectionRef.current);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      if (unbindLenis) unbindLenis();
      window.removeEventListener('korda-lenis-ready', attachLenis);
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', onResize);
    };
  }, [total, shouldReduceMotion]);

  useEffect(() => {
    if (total <= 1 || shouldReduceMotion || isPaused || !isMobile) return undefined;

    const timer = window.setInterval(() => {
      if (document.hidden || window.innerWidth > DESKTOP_BREAKPOINT) return;
      const viewportEl = viewportRef.current;
      if (!viewportEl) return;

      let nextRaw = mobileIndexRef.current + 1;
      if (nextRaw >= total * 2 + total) {
        nextRaw = total + 1;
      }
      const cardEl = cardRefs.current[nextRaw];
      if (cardEl) {
        mobileIndexRef.current = nextRaw;
        setActiveIndex(((nextRaw % total) + total) % total);
        viewportEl.scrollTo({
          left: Math.max(0, cardEl.offsetLeft - viewportEl.offsetLeft),
          behavior: 'smooth',
        });
      }
    }, 3500);

    return () => window.clearInterval(timer);
  }, [total, shouldReduceMotion, isPaused, isMobile]);

  if (!total) return null;

  const scrollToProject = (targetIdx) => {
    const clamped = ((targetIdx % total) + total) % total;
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
      const rawIdx = isMobile && total > 1 ? total + clamped : clamped;
      mobileIndexRef.current = rawIdx;
      const viewportEl = viewportRef.current;
      const cardEl = cardRefs.current[rawIdx];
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
    mobileIndexRef.current = closest;
    const logicalIdx = ((closest % total) + total) % total;
    setActiveIndex((prev) => (prev === logicalIdx ? prev : logicalIdx));

    if (total > 1) {
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = window.setTimeout(() => {
        if (closest < total || closest >= total * 2) {
          const resetIdx = total + logicalIdx;
          const resetCard = cardRefs.current[resetIdx];
          if (resetCard && viewportRef.current) {
            viewportRef.current.scrollTo({
              left: Math.max(0, resetCard.offsetLeft - viewportRef.current.offsetLeft),
              behavior: 'auto',
            });
            mobileIndexRef.current = resetIdx;
          }
        }
      }, 140);
    }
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
              {renderedProjects.map((project, idx) => {
                const logicalIdx = ((idx % total) + total) % total;
                const isActive = logicalIdx === safeIndex;
                return (
                  <article
                    key={`${project.slug}-${idx}`}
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
                          width={600}
                          height={600}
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
                  <img
                    src={project.image}
                    alt={project.shortName || project.name}
                    width={160}
                    height={120}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
