import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MagneticAction } from '../ArchitecturalCursor.jsx';
import { CurtainMedia, EditorialReveal } from '../MotionPrimitives.jsx';
import { ResilientImage } from '../ResilientImage.jsx';
import { PROJECTS_CATALOG } from '../../data/projects.js';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';

const FEATURED_SLUGS = [
  'civic-concrete-office-block',
  'monolithic-pavilion-study',
  'travertine-atrium-fitout',
];

export function AboutSelectedWorkSection() {
  const curatedStudies = FEATURED_SLUGS.map((slug) =>
    PROJECTS_CATALOG.find((item) => item.slug === slug),
  ).filter(Boolean);

  return (
    <>
      <section className="py-20 lg:py-28 bg-[#FAF8F4] text-[#231F1B]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#231F1B]/15 pb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold mb-2">
                Selected Typological Work
              </p>
              <h2 className="font-display text-3xl sm:text-5xl">The Practice in Built Studies</h2>
            </div>
            <Link
              to="/projects"
              className="text-xs uppercase tracking-[0.2em] font-semibold text-[#524B43] hover:text-[#231F1B] transition-colors"
            >
              View Full Projects Archive
            </Link>
          </div>

          <div className="grid md:grid-cols-12 gap-8 lg:gap-10 items-start">
            {curatedStudies.map((project, idx) => (
              <article
                key={project.slug}
                className={
                  idx === 0
                    ? 'md:col-span-6 group'
                    : idx === 1
                    ? 'md:col-span-3 md:pt-8 group'
                    : 'md:col-span-3 md:pt-16 group'
                }
              >
                <Link to={`/projects/${project.slug}`} className="block space-y-4">
                  <CurtainMedia delay={idx * 0.06}>
                    <ResilientImage
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      containerClassName={idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/4]'}
                      className="natural-plate w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </CurtainMedia>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#231F1B]/12 pb-2.5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C6B4A] font-semibold">
                      {project.category}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#524B43]">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#524B43] leading-relaxed">
                    {project.summary}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Final Statement & Pavilion Closing Plate */}
      <section className="py-20 lg:py-28 bg-[#EFEBE3] text-[#231F1B]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <CurtainMedia>
                <ResilientImage
                  src={GENERATED_MEDIA.aboutCantileverPavilion}
                  alt="Cantilevered board-formed concrete and vertical timber residence extending over a reflecting pool at dusk"
                  containerClassName="aspect-[16/11]"
                  className="natural-plate w-full h-full object-cover"
                />
              </CurtainMedia>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <EditorialReveal>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6B4A] font-semibold">
                  Begin a Conversation
                </p>
                <h2 className="font-display text-4xl sm:text-5xl leading-[1.06] text-[#231F1B]">
                  Every built work starts with a disciplined brief and an honest site study.
                </h2>
                <p className="text-base text-[#524B43] leading-relaxed max-w-xl">
                  Discuss a residential dwelling, commercial frame, or interior architecture
                  commission directly with RK Architect — or explore our 5-stage 3D construction
                  methodology.
                </p>
              </EditorialReveal>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <MagneticAction strength={0.18}>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-3 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                  >
                    Commission a Brief
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </MagneticAction>
                <Link
                  to="/construction/3d-assembly"
                  className="text-xs uppercase tracking-[0.2em] font-semibold text-[#231F1B] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
                >
                  Inspect 5-Stage Construction CAD
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
