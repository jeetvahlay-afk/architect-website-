import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const INTERIOR_PILLARS = [
  {
    index: '01',
    title: 'Spatial Harmony & Proportion',
    detail:
      'Ceiling heights, doorway datums, and furniture footprints align with structural wall lines so rooms feel quiet and settled without excessive ornament.',
  },
  {
    index: '02',
    title: 'Material Honesty & Tactile Craft',
    detail:
      'Porous travertine, quarter-sawn timber, raw limewash, and natural weaves reveal their genuine grain and patina as daylight moves across them.',
  },
  {
    index: '03',
    title: 'Natural Light & Visual Restraint',
    detail:
      'Clerestory slots, recessed glazing channels, and matte surfaces eliminate harsh glare while letting natural shadow define depth.',
  },
  {
    index: '04',
    title: 'Functional Planning & Human Comfort',
    detail:
      'Acoustic absorption, ergonomic circulation, concealed storage walls, and tactile hardware ensure spaces serve daily life effortlessly.',
  },
  {
    index: '05',
    title: 'Continuity Between Shell & Room',
    detail:
      'Architecture and interiors share one drawing discipline — concrete soffits, window reveals, and stone plinths pass seamlessly from exterior court inside.',
  },
];

export function InteriorPhilosophySection() {
  return (
    <section
      data-cinema-hero="true"
      aria-label="Interior Design Philosophy"
      className="bg-[#1C1814] text-[#FAF8F4] py-24 sm:py-32 border-b border-[#FAF8F4]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 space-y-6">
          <EditorialReveal>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
              02 · Interior Philosophy
            </p>
          </EditorialReveal>
          <h2 className="font-display text-4xl sm:text-5xl font-light leading-[1.03] text-[#FAF8F4]">
            <RevealLine>Atmosphere built from</RevealLine>
            <RevealLine delay={0.07} className="italic text-[#D8B792]">
              honest touch and proportion.
            </RevealLine>
          </h2>

          <CurtainMedia className="border border-[#FAF8F4]/16">
            <img
              src={GENERATED_MEDIA.interiorMaterialTriptych}
              alt="Macro composition of woven bouclé textile, porous honed travertine stone, and warm walnut timber under raking light"
              loading="lazy"
              decoding="async"
              className="w-full aspect-square object-cover"
            />
          </CurtainMedia>

          <p className="font-mono text-[11px] text-[#A89F92]">
            Fig. 02 — Tactile triad: natural bouclé weave, honed travertine, and oiled walnut grain.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#FAF8F4]/12 border-y border-[#FAF8F4]/12">
          {INTERIOR_PILLARS.map((item, idx) => (
            <EditorialReveal key={item.index} delay={idx * 0.05} className="py-7 space-y-2.5">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#C69E73] tabular-nums">{item.index}</span>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#FAF8F4]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-[#C9C1B5] leading-relaxed pl-8 max-w-[56ch]">
                {item.detail}
              </p>
              <div className="pt-1 pl-8">
                <DraftRule tone="dark" />
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
