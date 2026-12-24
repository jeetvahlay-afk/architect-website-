import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { useContentStore } from '../context/contentStore.js';
import { DivisionCtaBand } from '../components/divisions/DivisionCtaBand.jsx';
import { HairlineRule, MaskedHeadline } from '../components/ui/MotionPrimitives.jsx';
import '../styles/divisions.css';

const ARCH_EASE = [0.22, 1, 0.36, 1];

const CATEGORY_OPTIONS = ['All', 'Architecture', 'Interior Design', 'Construction'];
const PAGE_SIZE = 6;

/**
 * Studio project archive with live category filtering, layoutId sliding pill,
 * 3x2 animated pagination, and KORDA-inspired architectural cards.
 */
export function ProjectsPage() {
  const { projects } = useContentStore();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    for (const cat of CATEGORY_OPTIONS.slice(1)) {
      counts[cat] = projects.filter((p) => p.categories.includes(cat)).length;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.categories.includes(selectedCategory);
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return (
        project.name.toLowerCase().includes(trimmed) ||
        project.location.toLowerCase().includes(trimmed) ||
        project.subtitle.toLowerCase().includes(trimmed)
      );
    });
  }, [projects, selectedCategory, query]);

  const isFiltered = selectedCategory !== 'All' || query.trim().length > 0;
  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const paginatedProjects = filteredProjects.slice(start, start + PAGE_SIZE);

  const resetFilters = () => {
    setSelectedCategory('All');
    setQuery('');
    setPage(1);
  };

  const goToPage = (nextPage) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="korda">
      <section ref={sectionRef} className="div-hero-light" aria-label="Projects Archive">
        <div className="div-inner">
          <div className="div-head" style={{ paddingBottom: 32, borderBottom: 0 }}>
            <div>
              <MaskedHeadline className="div-hero-h1" style={{ marginTop: 0 }}>
                Projects.
              </MaskedHeadline>
            </div>
            <motion.p
              className="div-subtitle"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: ARCH_EASE }}
            >
              Built architecture, bespoke interiors, and turnkey civil works across {projects.length} documented studio commissions.
            </motion.p>
          </div>
          <HairlineRule />

          <div className="proj-toolbar">
            <div className="proj-filter-tabs" role="tablist" aria-label="Project categories">
              {CATEGORY_OPTIONS.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`proj-filter-btn ${active ? 'is-active' : ''}`}
                    onClick={() => {
                      setSelectedCategory(category);
                      setPage(1);
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="proj-active-pill"
                        className="proj-filter-bg"
                        transition={{ duration: 0.32, ease: ARCH_EASE }}
                      />
                    )}
                    <span className="proj-filter-label">{category}</span>
                    <span className="proj-filter-count">
                      {String(categoryCounts[category]).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="proj-search-wrap">
              <Search size={15} className="proj-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by project or city..."
                aria-label="Search projects by name or location"
                className="proj-search-input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setPage(1);
                  }}
                  className="proj-search-clear"
                  aria-label="Clear search"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="proj-empty">
              <p>No projects match the current filter.</p>
              <button type="button" onClick={resetFilters} className="proj-reset-btn">
                Reset Filters
              </button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${safePage}-${query.trim()}`}
                className="div-projects-grid"
                style={{ marginTop: 36 }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: ARCH_EASE }}
              >
                {paginatedProjects.map((project, idx) => (
                  <motion.div
                    key={project.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: shouldReduceMotion ? 0 : idx * 0.045,
                      ease: ARCH_EASE,
                    }}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      className="div-project-card"
                      data-cursor-label="VIEW STUDY"
                    >
                      <div className="div-project-thumb">
                        <img
                          src={project.image}
                          alt={`${project.name} — ${project.subtitle}`}
                          loading="lazy"
                        />
                      </div>
                      <div className="div-project-bar">
                        <span>View More</span>
                        <ArrowUpRight size={13} strokeWidth={1.8} />
                      </div>
                      <div className="div-project-info">
                        <h3>{project.name}</h3>
                        <p className="div-project-meta">
                          {[project.subtitle, project.location, project.size]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {totalPages > 1 && (
            <nav className="div-pagination" aria-label="Projects Pagination">
              <span className="div-pagination-status">
                Page {String(safePage).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
              </span>

              <div className="div-pagination-pages">
                <button
                  type="button"
                  className="div-page-btn"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={14} strokeWidth={2} />
                  <span>Prev</span>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`div-page-btn ${num === safePage ? 'is-active' : ''}`}
                    onClick={() => goToPage(num)}
                    aria-current={num === safePage ? 'page' : undefined}
                  >
                    {String(num).padStart(2, '0')}
                  </button>
                ))}

                <button
                  type="button"
                  className="div-page-btn"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                >
                  <span>Next</span>
                  <ChevronRight size={14} strokeWidth={2} />
                </button>
              </div>
            </nav>
          )}

          {isFiltered && filteredProjects.length > 0 && (
            <div className="proj-results-foot">
              <span>
                Showing {filteredProjects.length} of {projects.length} works
              </span>
              <button type="button" onClick={resetFilters} className="proj-reset-link">
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <DivisionCtaBand
        title="Discuss a new commission."
        subtitle="Share your site location, approximate area, and target schedule with our architectural desk."
      />
    </div>
  );
}
