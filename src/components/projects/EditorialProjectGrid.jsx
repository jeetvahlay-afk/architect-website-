import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search } from 'lucide-react';
import { PROJECTS_CATALOG } from '../../data/projects.js';
import { ARCHITECTURAL_EASE } from '../MotionPrimitives.jsx';
import { ResilientImage } from '../ResilientImage.jsx';

const ASYMMETRIC_SLOTS = [
  {
    wrapperClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    wrapperClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    wrapperClass: 'lg:col-span-4 lg:pt-8',
    aspectClass: 'aspect-square',
  },
  {
    wrapperClass: 'lg:col-span-8',
    aspectClass: 'aspect-[16/9]',
  },
  {
    wrapperClass: 'lg:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
  {
    wrapperClass: 'lg:col-span-6 lg:pt-14',
    aspectClass: 'aspect-[4/3]',
  },
];

export function EditorialProjectGrid({
  categories,
  category,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  results,
  onReset,
}) {
  return (
    <section
      id="project-discovery-grid"
      aria-label="Project Discovery and Editorial Grid"
      className="scroll-mt-[68px] bg-[#FAF8F4] text-[#231F1B] pb-24 sm:pb-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Functional Discovery & Filter Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-y border-[#231F1B]/12 py-5">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by category">
            {categories.map((item) => {
              const isActive = category === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(item.name)}
                  className={`relative px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#FAF8F4]'
                      : 'text-[#524B43] hover:text-[#231F1B] bg-[#EFEBE3]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#231F1B]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 tabular-nums">
                    {item.name} ({item.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6E655B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="portfolio-search" className="sr-only">
                Search projects by name, location, typology, or material
              </label>
              <input
                id="portfolio-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search title, material, location..."
                className="w-full sm:w-64 min-h-[44px] border border-[#231F1B]/16 bg-[#FFFFFF] pl-9 pr-3 py-2 text-base sm:text-sm text-[#231F1B] placeholder:text-[#7D7469] focus:border-[#8C6B4A] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="portfolio-sort" className="sr-only">
                Sort projects
              </label>
              <select
                id="portfolio-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="w-full sm:w-auto min-h-[44px] border border-[#231F1B]/16 bg-[#FFFFFF] px-3 py-2 text-base sm:text-sm text-[#231F1B] focus:border-[#8C6B4A] focus:outline-none"
              >
                <option value="featured">Sort: Curated Order</option>
                <option value="title-asc">Sort: Title A–Z</option>
                <option value="title-desc">Sort: Title Z–A</option>
                <option value="category">Sort: Category</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result Count + Active Reset */}
        <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#6E655B]" aria-live="polite">
          <span className="tabular-nums">
            Showing {results.length} of {PROJECTS_CATALOG.length} archive studies
          </span>
          {(category !== 'All' || searchQuery.trim().length > 0) && (
            <button
              type="button"
              onClick={onReset}
              className="text-[#8C6B4A] hover:text-[#231F1B] underline underline-offset-4 cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Empty State or Asymmetric Editorial Portfolio Grid */}
        {results.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border border-[#231F1B]/12 bg-[#EFEBE3] p-12 text-center space-y-4"
          >
            <p className="font-display text-3xl text-[#231F1B]">No matching studies</p>
            <p className="text-sm text-[#524B43]">
              Adjust your search phrase or reset the active discipline filter.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center bg-[#231F1B] text-[#FAF8F4] px-5 py-2.5 text-xs font-semibold hover:bg-[#8C6B4A] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-16 items-start">
            <AnimatePresence mode="popLayout">
              {results.map((project, idx) => {
                const slot =
                  results.length === 1
                    ? { wrapperClass: 'lg:col-span-9', aspectClass: 'aspect-[16/10]' }
                    : ASYMMETRIC_SLOTS[idx % ASYMMETRIC_SLOTS.length];

                return (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: ARCHITECTURAL_EASE }}
                    className={`group space-y-4 ${slot.wrapperClass}`}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      data-cursor="OPEN"
                      className="editorial-media block overflow-hidden border border-[#231F1B]/12 bg-[#EFEBE3]"
                    >
                      <ResilientImage
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        containerClassName={`w-full ${slot.aspectClass}`}
                        fallbackTitle={project.title}
                      />
                    </Link>

                    <div className="space-y-2 pt-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E655B]">
                        <span>
                          ({String(idx + 1).padStart(3, '0')}) · {project.category} · {project.location}
                        </span>
                        <span className="text-[#8C6B4A]">{project.completionYear ?? project.status}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-display text-2xl sm:text-3xl font-light text-[#231F1B] group-hover:text-[#8C6B4A] group-hover:translate-x-1 transition-all duration-200">
                          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                        </h2>
                        <Link
                          to={`/projects/${project.slug}`}
                          aria-label={`Inspect ${project.title}`}
                          className="text-[#6E655B] group-hover:text-[#8C6B4A] transition-colors shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>

                      <p className="text-sm text-[#524B43] leading-relaxed max-w-[56ch]">
                        {project.summary}
                      </p>

                      {project.materials && project.materials.length > 0 && (
                        <p className="font-mono text-[10.5px] text-[#6E655B] pt-1">
                          {project.materials.join(' · ')}
                        </p>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
