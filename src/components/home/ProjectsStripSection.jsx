import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useContentStore } from '../../context/contentStore.js';
import { useStudio } from '../../context/studioContextStore.js';

/**
 * Image-only sticky architectural blade gallery scrubbing through featured projects.
 */
export function ProjectsStripSection() {
  const { projects } = useContentStore();
  const FEATURED_PROJECTS = projects.slice(0, 4);
  const { activeProject, setActiveProject } = useStudio();
  const sectionRef = useRef(null);
  const lastIdxRef = useRef(-1);

  useEffect(() => {
    let rafId = 0;

    const updateActiveFromScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el || window.innerWidth < 810) return;

      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const nextIndex = Math.min(
        FEATURED_PROJECTS.length - 1,
        Math.floor(progress * (FEATURED_PROJECTS.length - 0.01))
      );

      if (nextIndex !== lastIdxRef.current) {
        lastIdxRef.current = nextIndex;
        setActiveProject(nextIndex);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [FEATURED_PROJECTS.length, setActiveProject]);

  const progressRatio = ((activeProject + 1) / FEATURED_PROJECTS.length) * 100;

  return (
    <section id="projects" data-section className="projects" ref={sectionRef}>
      <div className="projects-sticky">
        <div className="projects-head">
          <h2>Built Works.</h2>

          <div className="projects-progress" aria-hidden="true">
            <span className="projects-progress-count">
              {String(activeProject + 1).padStart(2, '0')} /{' '}
              {String(FEATURED_PROJECTS.length).padStart(2, '0')}
            </span>
            <div className="projects-progress-track">
              <div
                className="projects-progress-fill"
                style={{ width: `${progressRatio}%` }}
              />
            </div>
          </div>

          <Link to="/projects" className="projects-all-link">
            <span>All Our Projects</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="projects-strip">
          {FEATURED_PROJECTS.map((project, idx) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              aria-label={`View project ${project.name}`}
              className={`project ${idx === activeProject ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveProject(idx)}
              onFocus={() => setActiveProject(idx)}
            >
              <div className="project-media">
                <img src={project.image} alt={project.name} loading="lazy" />
                <span className="corner tr" aria-hidden="true" />
                <span className="corner bl" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
