import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_CATALOG } from '../../data/projects.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';
import { ResilientImage } from '../ResilientImage.jsx';

export function ArchitectureProjectsSection() {
  const archProjects = PROJECTS_CATALOG.filter((p) => p.category === 'Architecture');

  return (
    <section
      aria-label="Selected Architectural Projects"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                09 · Selected Architectural Studies
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-[#231F1B]">
              <RevealLine>Architectural Monograph</RevealLine>
            </h2>
          </div>

          <Link
            to="/projects?category=Architecture"
            className="text-sm font-medium text-[#231F1B] hover:text-[#8C6B4A] border-b border-[#8C6B4A]/55 pb-1 whitespace-nowrap transition-colors"
          >
            View All Architecture Records
          </Link>
        </div>

        <DraftRule tone="light" />

        <div className="space-y-16">
          {archProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-b border-[#231F1B]/12 pb-16 last:border-b-0 last:pb-0"
            >
              <div className="lg:col-span-3 space-y-2 pt-1">
                <p className="font-mono text-xs text-[#8C6B4A] tabular-nums">
                  Study {String(idx + 1).padStart(2, '0')}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E655B]">
                  {project.typology}
                </p>
                <p className="font-mono text-[11px] text-[#6E655B]">{project.location}</p>
                <p className="font-mono text-[11px] text-[#231F1B]">{project.status}</p>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-display text-3xl sm:text-4xl font-light text-[#231F1B]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:text-[#8C6B4A] transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#524B43] leading-relaxed">{project.summary}</p>
                <p className="text-xs text-[#6E655B] leading-relaxed border-l border-[#8C6B4A]/60 pl-3">
                  {project.concept}
                </p>
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#231F1B] border-b border-[#231F1B]/35 hover:border-[#8C6B4A] hover:text-[#8C6B4A] pb-1 transition-colors"
                >
                  Open Full Study
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <Link
                to={`/projects/${project.slug}`}
                data-cursor="VIEW"
                className="lg:col-span-4 block border border-[#231F1B]/14"
              >
                <CurtainMedia delay={idx * 0.08} className="editorial-media">
                  <ResilientImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    containerClassName="w-full aspect-[4/3]"
                    fallbackTitle={project.title}
                  />
                </CurtainMedia>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
