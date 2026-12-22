import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_CATALOG } from '../../data/projects.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';
import { ResilientImage } from '../ui/ResilientImage.jsx';

export function ConstructionProjectsSection() {
  const constructionProjects = PROJECTS_CATALOG.filter((p) => p.category === 'Construction');
  const lead = constructionProjects[0];
  const secondary = constructionProjects.slice(1);

  return (
    <section
      aria-label="Construction Studies and Case Records"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Construction Studies
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-[#231F1B]">
              <RevealLine>Execution Case Studies</RevealLine>
            </h2>
          </div>

          <Link
            to="/projects?category=Construction"
            className="text-sm font-medium text-[#231F1B] hover:text-[#8C6B4A] border-b border-[#8C6B4A]/55 pb-1 whitespace-nowrap transition-colors"
          >
            View All Construction Records
          </Link>
        </div>

        <DraftRule tone="light" />

        {/* Asymmetric Lead Study */}
        {lead && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Link
              to={`/projects/${lead.slug}`}
              data-cursor="VIEW"
              className="lg:col-span-7 block border border-[#231F1B]/12"
            >
              <CurtainMedia className="editorial-media">
                <ResilientImage
                  src={lead.imageSrc}
                  alt={lead.imageAlt}
                  containerClassName="w-full aspect-[16/10]"
                  fallbackTitle={lead.title}
                />
              </CurtainMedia>
            </Link>

            <EditorialReveal className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                {lead.typology} · {lead.location} · {lead.status}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-[#231F1B]">
                <Link
                  to={`/projects/${lead.slug}`}
                  className="hover:text-[#8C6B4A] transition-colors"
                >
                  {lead.title}
                </Link>
              </h3>
              <p className="text-sm text-[#524B43] leading-relaxed">{lead.summary}</p>
              <dl className="divide-y divide-[#231F1B]/10 border-y border-[#231F1B]/10 text-xs">
                {lead.specifications.slice(0, 3).map((spec) => (
                  <div key={spec.label} className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6E655B]">{spec.label}</dt>
                    <dd className="text-[#231F1B] font-medium text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <Link
                to={`/projects/${lead.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#231F1B] border-b border-[#231F1B]/35 hover:border-[#8C6B4A] hover:text-[#8C6B4A] pb-1 transition-colors"
              >
                Open Technical Dossier
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </EditorialReveal>
          </article>
        )}

        {/* Secondary Staggered Studies */}
        {secondary.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6 border-t border-[#231F1B]/12">
            {secondary.map((project, idx) => (
              <article key={project.slug} className="space-y-4 group">
                <Link
                  to={`/projects/${project.slug}`}
                  data-cursor="VIEW"
                  className="block border border-[#231F1B]/12"
                >
                  <CurtainMedia delay={idx * 0.08} className="editorial-media">
                    <ResilientImage
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      containerClassName="w-full aspect-[16/10]"
                      fallbackTitle={project.title}
                    />
                  </CurtainMedia>
                </Link>
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E655B]">
                    {project.typology} · {project.location} · {project.status}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-light text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="text-sm text-[#524B43] leading-relaxed">{project.concept}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
