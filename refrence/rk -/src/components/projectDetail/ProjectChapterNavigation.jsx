import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MagneticAction } from '../ui/ArchitecturalCursor.jsx';
import { CurtainMedia, EditorialReveal } from '../ui/MotionPrimitives.jsx';
import { ResilientImage } from '../ui/ResilientImage.jsx';

export function ProjectChapterNavigation({ project, related, adjacent }) {
  const enquiryHref = `/contact?project=${encodeURIComponent(project.slug)}&category=${encodeURIComponent(project.category)}&brief=${encodeURIComponent(
    `Enquiry following review of "${project.title}" (${project.id}).`,
  )}`;

  return (
    <>
      {related.length > 0 && (
        <section className="py-16 lg:py-24 bg-[#EFEBE3] text-[#231F1B]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#231F1B]/15 pb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold mb-2">
                  Related Studies
                </p>
                <h2 className="font-display text-3xl sm:text-4xl">Continue Exploring the Index</h2>
              </div>
              <Link
                to="/projects"
                className="text-xs uppercase tracking-[0.2em] font-semibold text-[#524B43] hover:text-[#231F1B] transition-colors"
              >
                Full Projects Archive
              </Link>
            </div>

            <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
              {related.map((item, idx) => (
                <article
                  key={item.slug}
                  className={idx === 0 ? 'md:col-span-7 group' : 'md:col-span-5 group md:pt-8'}
                >
                  <Link to={`/projects/${item.slug}`} className="block space-y-4">
                    <CurtainMedia delay={idx * 0.06}>
                      <ResilientImage
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        containerClassName={idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                        className="natural-plate w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </CurtainMedia>
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#231F1B]/12 pb-3">
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#8C6B4A] font-semibold">
                        {item.category} · {item.typology}
                      </span>
                      <span className="font-mono text-xs text-[#524B43]">{item.id}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#524B43] leading-relaxed">{item.summary}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {(adjacent.prev || adjacent.next) && (
        <section className="py-12 bg-[#FAF8F4] text-[#231F1B] border-y border-[#231F1B]/12">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid sm:grid-cols-2 gap-6 sm:divide-x divide-[#231F1B]/12">
            {adjacent.prev ? (
              <Link
                to={`/projects/${adjacent.prev.slug}`}
                className="group flex items-center gap-4 sm:pr-6"
              >
                <div className="w-20 h-16 overflow-hidden shrink-0 hidden sm:block">
                  <ResilientImage
                    src={adjacent.prev.imageSrc}
                    alt={adjacent.prev.imageAlt}
                    containerClassName="w-full h-full"
                    className="natural-plate w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A] font-semibold">
                    <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                    Previous Study
                  </span>
                  <p className="font-display text-xl text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
                    {adjacent.prev.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {adjacent.next && (
              <Link
                to={`/projects/${adjacent.next.slug}`}
                className="group flex items-center justify-end gap-4 text-right sm:pl-6"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A] font-semibold">
                    Next Study
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <p className="font-display text-xl text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
                    {adjacent.next.title}
                  </p>
                </div>
                <div className="w-20 h-16 overflow-hidden shrink-0 hidden sm:block">
                  <ResilientImage
                    src={adjacent.next.imageSrc}
                    alt={adjacent.next.imageAlt}
                    containerClassName="w-full h-full"
                    className="natural-plate w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Project-Aware Final Enquiry */}
      <section className="py-20 lg:py-28 bg-[#191613] text-[#FAF8F4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <EditorialReveal>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A482] font-semibold">
                  Project Consultation
                </p>
                <h2 className="font-display text-4xl sm:text-5xl leading-[1.08] text-[#FAF8F4]">
                  Discuss a {project.category.toLowerCase()} commission with RK Architect.
                </h2>
                <p className="text-base text-[#FAF8F4]/75 max-w-2xl leading-relaxed">
                  Share your site parameters, spatial brief, or execution schedule to examine how
                  disciplined architecture and technical execution apply to your site.
                </p>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
              <MagneticAction strength={0.18}>
                <Link
                  to={enquiryHref}
                  className="inline-flex items-center gap-3 bg-[#FAF8F4] text-[#191613] px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C5A482] hover:text-[#141210] transition-colors"
                >
                  Enquire About This Typology
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </MagneticAction>
              {project.relatedServicePath && (
                <Link
                  to={project.relatedServicePath}
                  className="inline-flex items-center gap-2 border border-white/25 text-[#FAF8F4] px-6 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:border-[#C5A482] hover:text-[#C5A482] transition-colors"
                >
                  {project.category} Page
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
