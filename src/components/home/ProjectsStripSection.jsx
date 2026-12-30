import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useContentStore } from '../../context/contentStore.js';

const DESKTOP_BREAKPOINT = 960;
const FEATURED_COUNT = 7;

/**
 * Hover-expanding horizontal spotlight across 7 featured studio projects.
 */
export function ProjectsStripSection() {
  const { projects } = useContentStore();
  const explicitlyFeatured = projects.filter((p) => p.featuredInSelectedWorks);
  const remaining = projects.filter((p) => !p.featuredInSelectedWorks);
  const featured = [...explicitlyFeatured, ...remaining].slice(0, FEATURED_COUNT);
  const total = featured.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= DESKTOP_BREAKPOINT
  );
  const viewportRef = useRef(null);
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
    cardRefs.current = cardRefs.current.slice(0, renderedProjects.length);
  }, [renderedProjects.length]);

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

  const focusMobileProject = (targetIdx) => {
    const clamped = ((targetIdx % total) + total) % total;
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
    <section id="projects" data-section className="projects">
      <div className="projects-inner projects-spotlight-shell">
        <div className="projects-spotlight-aside">
          <span className="projects-eyebrow">Projects</span>
          <h2>
            Selected
            <br />
            Works.
          </h2>
          <Link to="/projects" className="projects-all-link">
            <span>View all</span>
            <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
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
          <div
            className="projects-track"
            style={
              isMobile
                ? undefined
                : {
                    gridTemplateColumns:
                      total <= 3
                        ? featured
                            .map((_, idx) =>
                              idx === safeIndex ? 'minmax(0, 360px)' : 'minmax(0, 220px)'
                            )
                            .join(' ')
                        : featured
                            .map((_, idx) => (idx === safeIndex ? '2.65fr' : '1fr'))
                            .join(' '),
                  }
            }
          >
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
                  onMouseEnter={() => {
                    if (!isMobile) setActiveIndex(logicalIdx);
                  }}
                >
                  <button
                    type="button"
                    className="projects-fixed-plate"
                    data-cursor-label="VIEW PROJECT"
                    aria-label={`Open ${project.name}`}
                    onFocus={() => {
                      if (!isMobile) setActiveIndex(logicalIdx);
                    }}
                    onClick={() => navigate(`/projects/${project.slug}`)}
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
                    <h3>{project.shortName || project.name}</h3>
                    <p>{project.desc || project.subtitle}</p>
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
                onClick={() => focusMobileProject(idx)}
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
    </section>
  );
}
