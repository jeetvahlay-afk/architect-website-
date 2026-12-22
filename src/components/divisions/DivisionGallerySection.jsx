import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { getGalleryStudyHref } from '../../data/divisions.js';
import { Reveal } from '../ui/Reveal.jsx';

const PAGE_SIZE = 6;

/**
 * 3x2 paginated architectural image gallery with clickable cards opening into study detail.
 */
export function DivisionGallerySection({
  divisionSlug,
  title,
  subtitle,
  items,
  surface = 'light',
}) {
  const [page, setPage] = useState(1);
  const sectionRef = useRef(null);

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pageItems = items.slice(start, start + PAGE_SIZE);

  const goToPage = (nextPage) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      className={`div-section ${surface === 'tinted' ? 'is-tinted' : ''}`}
      aria-label={title}
    >
      <div className="div-inner">
        <Reveal>
          <div className="div-head">
            <div>
              <h2 className="div-title">{title}</h2>
            </div>
            <p className="div-subtitle">{subtitle}</p>
          </div>
        </Reveal>

        <div className="div-gallery-grid">
          {pageItems.map((item, idx) => (
            <Link
              key={`${safePage}-${item.title}-${idx}`}
              to={
                item.projectSlug
                  ? `/projects/${item.projectSlug}`
                  : getGalleryStudyHref(divisionSlug, item)
              }
              className="div-project-card"
              data-cursor-label="VIEW STUDY"
            >
              <div className="div-project-thumb">
                <img src={item.src} alt={`${item.title} — ${item.location}`} loading="lazy" />
              </div>
              <div className="div-project-bar">
                <span>View More</span>
                <ArrowUpRight size={13} strokeWidth={1.8} />
              </div>
              <div className="div-project-info">
                <h3>{item.title}</h3>
                <p className="div-project-meta">{item.location}</p>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="div-pagination" aria-label="Gallery Pagination">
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
      </div>
    </section>
  );
}
