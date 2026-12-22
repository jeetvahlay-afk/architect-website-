import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_CATALOG } from '../../data/projects.js';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const CATEGORY_SHOWCASE = [
  {
    name: 'Construction',
    route: '/construction',
    description: 'Substructure systems, hybrid concrete-and-steel framing, and envelope sequencing.',
    image: GENERATED_MEDIA.constructionExecution,
    imageAlt: 'Multi-bay reinforced concrete and structural steel frame under construction',
  },
  {
    name: 'Architecture',
    route: '/architecture',
    description: 'Site-responsive massing, daylight courtyards, cantilevers, and masterplanning.',
    image: GENERATED_MEDIA.courtyardVilla,
    imageAlt: 'Stone and concrete courtyard residence in afternoon sunlight',
  },
  {
    name: 'Interior Design',
    route: '/interior-design',
    description: 'Honed travertine, vertical oak joinery, sculptural stairs, and zenithal light.',
    image: GENERATED_MEDIA.atriumInterior,
    imageAlt: 'Double-height travertine atrium with fluted oak wall and concrete stair',
  },
];

export function CategoryExplorationSection({ onSelectCategory }) {
  const navigate = useNavigate();

  const handleFilterJump = (catName) => {
    const target = document.getElementById('project-discovery-grid');
    if (target && onSelectCategory) {
      onSelectCategory(catName);
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/projects?category=${encodeURIComponent(catName)}`);
    }
  };

  return (
    <section
      data-cinema-hero="true"
      aria-label="Explore Projects by Discipline Category"
      className="bg-[#000000] text-[#FAF8F4] py-24 sm:py-32 border-t border-[#FAF8F4]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
                05 · Category Exhibition
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#FAF8F4]">
              <RevealLine>Explore by Discipline</RevealLine>
            </h2>
          </div>

          <p className="font-mono text-xs text-[#A89F92] max-w-sm md:text-right">
            Select a category to filter the archive grid above or enter its dedicated studio page.
          </p>
        </div>

        {/* Edge-Touching Three-Column Dark Exhibition Triptych */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#FAF8F4]/16 border border-[#FAF8F4]/16">
          {CATEGORY_SHOWCASE.map((cat) => {
            const count = PROJECTS_CATALOG.filter((p) => p.category === cat.name).length;
            return (
              <div key={cat.name} className="bg-[#0A0908] flex flex-col justify-between">
                <button
                  type="button"
                  onClick={() => handleFilterJump(cat.name)}
                  className="group text-left cursor-pointer focus:outline-none"
                >
                  <div className="overflow-hidden aspect-[4/5] bg-[#141210]">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-3xl font-light text-[#FAF8F4] group-hover:text-[#C69E73] transition-colors">
                        {cat.name}
                      </h3>
                      <span className="font-mono text-xs text-[#C69E73] tabular-nums">
                        {String(count).padStart(2, '0')} {count === 1 ? 'Study' : 'Studies'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#C9C1B5] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </button>

                <div className="px-6 pb-6 pt-2 border-t border-[#FAF8F4]/10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                  <button
                    type="button"
                    onClick={() => handleFilterJump(cat.name)}
                    className="text-[#FAF8F4] hover:text-[#C69E73] transition-colors cursor-pointer"
                  >
                    Filter Archive ↑
                  </button>
                  <Link
                    to={cat.route}
                    className="inline-flex items-center gap-1 text-[#C69E73] hover:text-[#FAF8F4] transition-colors"
                  >
                    Discipline Page
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete Ruled Directory Ledger */}
        <div className="space-y-6 pt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A89F92]">
            06 · Complete Study Metadata Register
          </p>
          <DraftRule tone="dark" />
          <div className="divide-y divide-[#FAF8F4]/12 border-b border-[#FAF8F4]/12">
            {PROJECTS_CATALOG.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 py-4 items-baseline hover:bg-[#141210] px-2 -mx-2 transition-colors"
              >
                <span className="md:col-span-2 font-mono text-xs text-[#C69E73] tabular-nums">
                  {item.id}
                </span>
                <span className="md:col-span-4 font-display text-xl text-[#FAF8F4] group-hover:text-[#D8B792] transition-colors">
                  {item.title}
                </span>
                <span className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A89F92]">
                  {item.category} · {item.typology}
                </span>
                <span className="md:col-span-3 flex items-center md:justify-end gap-2 font-mono text-[11px] text-[#C9C1B5]">
                  <span>{item.status}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C69E73]" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
