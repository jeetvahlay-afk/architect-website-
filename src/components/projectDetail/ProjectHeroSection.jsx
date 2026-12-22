import { Link } from 'react-router-dom';
import { ArrowLeft, Expand } from 'lucide-react';
import { MagneticAction } from '../ArchitecturalCursor.jsx';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';
import { PlaceholderNotice } from '../PlaceholderNotice.jsx';
import { ResilientImage } from '../ResilientImage.jsx';

export function ProjectHeroSection({ project, heroCaption, onOpenLightbox }) {
  const isConstruction = project.category === 'Construction';
  const isInterior = project.category === 'Interior Design';

  const heroMetaItems = [
    project.id ? { label: 'Accession', value: project.id } : null,
    project.typology ? { label: 'Typology', value: project.typology } : null,
    project.location ? { label: 'Location', value: project.location } : null,
    project.status ? { label: 'Status', value: project.status } : null,
    project.completionYear ? { label: 'Year', value: String(project.completionYear) } : null,
  ].filter(Boolean);

  return (
    <section
      className={
        isInterior
          ? 'pt-[108px] pb-14 bg-[#191613] text-[#FAF8F4]'
          : 'pt-[108px] pb-14 bg-[#FAF8F4] text-[#231F1B]'
      }
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-current/15">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold opacity-75 hover:opacity-100 hover:text-[#8C6B4A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Projects Archive
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em] font-semibold">
            <span className="text-[#8C6B4A]">{project.category}</span>
            {project.typology && (
              <>
                <span aria-hidden="true" className="opacity-35">
                  /
                </span>
                <span className="opacity-70">{project.typology}</span>
              </>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 pt-10 pb-10 items-end">
          <div className="lg:col-span-8">
            <RevealLine>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.6rem] leading-[0.98] tracking-tight">
                {project.title}
              </h1>
            </RevealLine>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <EditorialReveal delay={0.1}>
              <p className="text-base sm:text-lg leading-relaxed opacity-85">{project.summary}</p>
            </EditorialReveal>
          </div>
        </div>

        {heroMetaItems.length > 0 && (
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 py-5 border-y border-current/15">
            {heroMetaItems.map((item) => (
              <div key={item.label}>
                <dt className="text-[10px] uppercase tracking-[0.22em] opacity-55 mb-1">
                  {item.label}
                </dt>
                <dd className="text-sm font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {project.isIllustrative && (
          <div className="mt-6">
            <PlaceholderNotice
              tone={isInterior ? 'dark' : 'light'}
              message="Illustrative Monograph Study — Sample architectural photography, diagrammatic drawings, and typological descriptions staged pending verified RK Architect project records."
            />
          </div>
        )}

        <div className="mt-8 grid lg:grid-cols-12 gap-6 items-end">
          <div className={isConstruction ? 'lg:col-span-10' : 'lg:col-span-12'}>
            <CurtainMedia delay={0.14}>
              <button
                type="button"
                onClick={() => onOpenLightbox(0)}
                className="group relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6B4A]"
                aria-label={`Inspect ${project.title} primary plate fullscreen`}
              >
                <ResilientImage
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  loading="eager"
                  containerClassName={
                    isInterior
                      ? 'aspect-[16/9] sm:aspect-[21/9]'
                      : 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]'
                  }
                  className="natural-plate w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  fallbackTitle={project.title}
                />
                <span className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
                  <MagneticAction strength={0.16}>
                    <span className="inline-flex items-center gap-2 bg-[#141210]/85 text-[#FAF8F4] px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold backdrop-blur-sm">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      Expand Plate
                    </span>
                  </MagneticAction>
                </span>
              </button>
            </CurtainMedia>
          </div>

          {isConstruction && (
            <div className="lg:col-span-2 hidden lg:flex flex-col justify-end border-l border-current/15 pl-5 pb-2 space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8C6B4A]">
                Plate 01
              </span>
              <p className="text-xs leading-relaxed opacity-70">{heroCaption}</p>
            </div>
          )}
        </div>

        <div className={isConstruction ? 'mt-4 lg:hidden' : 'mt-4 flex flex-wrap items-center justify-between gap-4'}>
          <p className="text-xs leading-relaxed opacity-70">{heroCaption}</p>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] opacity-55">
            {project.id}
          </span>
        </div>

        <DraftRule className="mt-12" />
      </div>
    </section>
  );
}
