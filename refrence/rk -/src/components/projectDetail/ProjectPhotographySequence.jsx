import { Expand } from 'lucide-react';
import { CurtainMedia, EditorialReveal } from '../ui/MotionPrimitives.jsx';
import { ResilientImage } from '../ui/ResilientImage.jsx';

export function ProjectPhotographySequence({ project, gallery, onOpenLightbox }) {
  const sequencePlates = gallery
    .map((plate, idx) => ({ ...plate, lightboxIndex: idx }))
    .slice(1);

  if (sequencePlates.length === 0) {
    return null;
  }

  return (
    <section className="py-16 lg:py-24 bg-[#EFEBE3] text-[#231F1B]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid lg:grid-cols-12 gap-6 items-end border-b border-[#231F1B]/15 pb-8">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
              Photographic Sequence
            </p>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight">
              Spatial Plates & Threshold Studies
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43]">
              Select any plate to inspect full-resolution lighting, elevation proportion, and
              material junctions ({gallery.length} curated plates total).
            </p>
          </div>
        </div>

        {/* Asymmetric non-repetitive layout adapted dynamically to plate count */}
        <div className="space-y-10 lg:space-y-14">
          {sequencePlates.length >= 2 && (
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                <PlateFigure
                  plate={sequencePlates[0]}
                  aspectClass="aspect-[16/10]"
                  onOpen={() => onOpenLightbox(sequencePlates[0].lightboxIndex)}
                />
              </div>
              <div className="lg:col-span-5 lg:pt-12">
                <PlateFigure
                  plate={sequencePlates[1]}
                  aspectClass="aspect-[4/4]"
                  onOpen={() => onOpenLightbox(sequencePlates[1].lightboxIndex)}
                />
              </div>
            </div>
          )}

          {sequencePlates.length === 1 && (
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-10 lg:col-start-2">
                <PlateFigure
                  plate={sequencePlates[0]}
                  aspectClass="aspect-[16/9]"
                  onOpen={() => onOpenLightbox(sequencePlates[0].lightboxIndex)}
                />
              </div>
            </div>
          )}

          {sequencePlates.length >= 3 && (
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-9">
                <PlateFigure
                  plate={sequencePlates[2]}
                  aspectClass="aspect-[16/9]"
                  onOpen={() => onOpenLightbox(sequencePlates[2].lightboxIndex)}
                />
              </div>
              {sequencePlates[3] && (
                <div className="lg:col-span-3 lg:pt-8">
                  <PlateFigure
                    plate={sequencePlates[3]}
                    aspectClass="aspect-[4/5]"
                    onOpen={() => onOpenLightbox(sequencePlates[3].lightboxIndex)}
                  />
                </div>
              )}
            </div>
          )}

          {sequencePlates.length > 4 && (
            <div className="grid md:grid-cols-2 gap-8 pt-2">
              {sequencePlates.slice(4).map((plate) => (
                <PlateFigure
                  key={plate.src + plate.lightboxIndex}
                  plate={plate}
                  aspectClass="aspect-[16/10]"
                  onOpen={() => onOpenLightbox(plate.lightboxIndex)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function PlateFigure({ plate, aspectClass, onOpen }) {
  return (
    <EditorialReveal>
      <figure className="space-y-3">
        <CurtainMedia>
          <button
            type="button"
            onClick={onOpen}
            className="group relative block w-full overflow-hidden bg-[#231F1B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6B4A]"
            aria-label={`Inspect plate: ${plate.caption || plate.alt}`}
          >
            <ResilientImage
              src={plate.src}
              alt={plate.alt}
              containerClassName={aspectClass}
              className="natural-plate w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute top-3 right-3 bg-[#141210]/75 text-[#FAF8F4] p-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
              <Expand className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </CurtainMedia>
        {plate.caption && (
          <figcaption className="text-xs leading-relaxed text-[#524B43]">{plate.caption}</figcaption>
        )}
      </figure>
    </EditorialReveal>
  );
}
