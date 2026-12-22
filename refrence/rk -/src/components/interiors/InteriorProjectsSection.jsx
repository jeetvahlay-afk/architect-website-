import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_CATALOG } from '../../data/projects.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';
import { ResilientImage } from '../ui/ResilientImage.jsx';

export function InteriorProjectsSection() {
  const interiorPrimary = PROJECTS_CATALOG.filter((p) => p.category === 'Interior Design');
  const complementary = PROJECTS_CATALOG.filter(
    (p) => p.slug === 'monolithic-pavilion-study' || p.slug === 'courtyard-sandstone-residence',
  );
  const studies = [...interiorPrimary, ...complementary];

  return (
    <section
      aria-label="Selected Interior Studies"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Selected Interior Studies
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-[#231F1B]">
              <RevealLine>Interior Architecture Studies</RevealLine>
            </h2>
          </div>

          <Link
            to="/projects?category=Interior%20Design"
            className="text-sm font-medium text-[#231F1B] hover:text-[#8C6B4A] border-b border-[#8C6B4A]/55 pb-1 whitespace-nowrap transition-colors"
          >
            Filter Portfolio by Interiors
          </Link>
        </div>

        <DraftRule tone="light" />

        <div className="space-y-14">
          {studies.map((project, idx) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#231F1B]/12 pb-14 last:border-b-0 last:pb-0"
            >
              <Link
                to={`/projects/${project.slug}`}
                data-cursor="OPEN"
                className="lg:col-span-6 block border border-[#231F1B]/14"
              >
                <CurtainMedia delay={idx * 0.07} className="editorial-media">
                  <ResilientImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    containerClassName="w-full aspect-[16/10]"
                    fallbackTitle={project.title}
                  />
                </CurtainMedia>
              </Link>

              <EditorialReveal className="lg:col-span-6 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                  {project.category} · {project.typology} · {project.status}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-light text-[#231F1B]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:text-[#8C6B4A] transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#524B43] leading-relaxed">{project.summary}</p>
                <p className="font-mono text-xs text-[#6E655B]">
                  Material Direction: {project.specifications[1]?.value ?? 'Natural stone & timber'} · {project.location}
                </p>
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#231F1B] border-b border-[#231F1B]/35 hover:border-[#8C6B4A] hover:text-[#8C6B4A] pb-1 transition-colors"
                >
                  Inspect Study Plates
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </EditorialReveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
