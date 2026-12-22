import { useState } from 'react';
import { CurtainMedia, EditorialReveal } from '../MotionPrimitives.jsx';
import { ResilientImage } from '../ResilientImage.jsx';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';

const PHILOSOPHY_THESES = [
  {
    index: '01',
    title: 'Structure as Spatial Order',
    subtitle: 'Columns, shear cores, and spans belong to the architecture itself.',
    explanation:
      'When structural grids align cleanly with spatial rooms and glazed openings, secondary clutter falls away. Calm interior proportions begin in foundation layout and slab engineering.',
    detailLabel: 'Physical Massing · Structural Grid Discipline',
    image: GENERATED_MEDIA.studioModel,
    alt: 'Handcrafted architectural plaster and basswood massing model showing ordered bays',
  },
  {
    index: '02',
    title: 'Daylight, Shadow & Climate',
    subtitle: 'Orientation and overhangs shape comfort before mechanical load.',
    explanation:
      'Deep projecting cantilevers, planted interior courtyards, and recessed facade apertures modulate intense solar gain while guiding natural cross-ventilation deep into the plan.',
    detailLabel: 'Passive Orientation · Courtyard Microclimate',
    image: GENERATED_MEDIA.courtyardVilla,
    alt: 'Stone courtyard villa framing shaded terraces and an olive tree in crisp daylight',
  },
  {
    index: '03',
    title: 'Material Honesty That Ages',
    subtitle: 'Raw concrete, honed stone, timber, and steel left unobscured.',
    explanation:
      'We avoid synthetic surface veneers in favor of honest tactile assemblies — board-formed concrete walls, raw oak joinery, and natural stone plinths detailed to patinate gracefully over decades.',
    detailLabel: 'Board-Formed Concrete · Natural Stone · Timber',
    image: GENERATED_MEDIA.projectJoineryStone,
    alt: 'Interior detail combining fluted oak joinery, dry-stack stone column, and dark honed island',
  },
  {
    index: '04',
    title: 'Execution Faithful to Drawing',
    subtitle: 'A project succeeds only through site supervision and tolerances.',
    explanation:
      'Clear junction drawings, pre-pour formwork inspections, and coordinated MEP sleeves ensure the completed space reflects the quiet intent established at schematic design.',
    detailLabel: 'Formwork Inspection · Single Drawing Set',
    image: GENERATED_MEDIA.constructionExecution,
    alt: 'Multi-level reinforced concrete columns and structural steel roof bays in active construction',
  },
];

export function AboutPhilosophySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PHILOSOPHY_THESES[activeIdx];

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F4] text-[#231F1B]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid lg:grid-cols-12 gap-6 items-end border-b border-[#231F1B]/15 pb-8">
          <div className="lg:col-span-7 space-y-2">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
                Design Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-5xl leading-tight">
                Four Working Convictions
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43]">
              Principles guiding spatial planning, structural engineering, and craft execution across
              studio studies.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Numbered Selectable Essays */}
          <div className="lg:col-span-6 divide-y divide-[#231F1B]/15 border-y border-[#231F1B]/15">
            {PHILOSOPHY_THESES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={active}
                  className={`w-full text-left py-6 px-3 sm:px-4 transition-colors ${
                    active ? 'bg-[#EFEBE3]' : 'hover:bg-[#EFEBE3]/45'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] pt-1.5 ${
                        active ? 'text-[#8C6B4A] font-semibold' : 'text-[#524B43]/60'
                      }`}
                    >
                      {item.index}
                    </span>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl sm:text-3xl text-[#231F1B]">
                        {item.title}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#8C6B4A] font-medium">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-[#524B43] leading-relaxed pt-1">
                        {item.explanation}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Synchronized Editorial Study Frame */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <CurtainMedia key={current.index}>
              <figure className="space-y-4">
                <ResilientImage
                  src={current.image}
                  alt={current.alt}
                  containerClassName="aspect-[4/3] sm:aspect-[16/11]"
                  className="natural-plate w-full h-full object-cover"
                  fallbackTitle={current.title}
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#231F1B]/12 pt-3 text-xs">
                  <span className="font-mono text-[#8C6B4A] uppercase tracking-[0.18em]">
                    Thesis {current.index}
                  </span>
                  <span className="text-[#524B43]">{current.detailLabel}</span>
                </figcaption>
              </figure>
            </CurtainMedia>
          </div>
        </div>
      </div>
    </section>
  );
}
