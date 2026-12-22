import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { useContentStore } from '../context/contentStore.js';
import { DivisionCtaBand } from '../components/divisions/DivisionCtaBand.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import '../styles/divisions.css';

const CATEGORY_OPTIONS = ['All', 'Architecture', 'Interior Design', 'Construction'];
const PAGE_SIZE = 6;

/**
 * Studio project archive with live category filtering, location/name search,
 * 3x2 pagination, and KORDA-inspired architectural cards.
 */
export function ProjectsPage() {
  const { projects } = useContentStore();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const sectionRef = useRef(null);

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
          <div className="div-head" style={{ paddingBottom: 32 }}>
            <div>
              <h1 className="div-hero-h1" style={{ marginTop: 0 }}>
                Projects.
              </h1>
            </div>
            <p className="div-subtitle">
              Built architecture, bespoke interiors, and turnkey civil works across {projects.length} documented studio commissions.
            </p>
          </div>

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
                    <span>{category}</span>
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
            <div className="div-projects-grid" style={{ marginTop: 36 }}>
              {paginatedProjects.map((project, idx) => (
                <Reveal key={`${safePage}-${project.slug}`} delay={Math.min(idx * 0.04, 0.24)}>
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
                        {project.year} &middot; {project.location} &middot; {project.size}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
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
