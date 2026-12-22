import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const MILLWORK_DISCIPLINES = [
  {
    index: '01',
    title: 'Wall Paneling & Concealed Doors',
    detail:
      'Full-height timber cladding hides bedroom and service doors flush within continuous vertical grain planes and 3mm shadow reveals.',
  },
  {
    index: '02',
    title: 'Kitchen Millwork & Wardrobes',
    detail:
      'Monolithic stone worktops meet handleless quarter-sawn veneer cabinetry, recessed finger pulls, and integrated appliance pockets.',
  },
  {
    index: '03',
    title: 'Staircase Detailing & Balustrades',
    detail:
      'Folded walnut balustrades, sculptural cast-concrete flights, and curved bronze stringers integrate handrails cleanly into wall planes.',
  },
  {
    index: '04',
    title: 'Built-In Storage, Furniture & Hardware',
    detail:
      'Recessed display niches, low platform seating, and matte blackened/bronze lever hardware unify fixed architecture with loose furnishings.',
  },
];

export function FurnitureMillworkSection() {
  return (
    <section
      aria-label="Furniture and Millwork"
      className="bg-[#F4F0E8] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                06 · Furniture &amp; Millwork
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Joinery conceived as</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                permanent architecture.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Cabinetry, wall paneling, staircases, and loose furniture are coordinated from one datum grid so rooms read seamlessly.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <CurtainMedia className="border border-[#231F1B]/14">
              <img
                src={GENERATED_MEDIA.interiorTimberHall}
                alt="Custom walnut wall paneling with recessed niche, flush doors, and integrated stair balustrade"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/11] object-cover object-[60%_65%] natural-plate"
              />
            </CurtainMedia>

            {/* Illustrative Joinery Shadow-Gap Detail Diagram */}
            <div className="border border-[#231F1B]/14 bg-[#FAF8F4] p-5 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6">
                <svg
                  viewBox="0 0 360 140"
                  role="img"
                  aria-label="Illustrative shadow-gap wall paneling and concealed door joinery detail"
                  className="w-full h-auto"
                >
                  <rect x="20" y="20" width="320" height="22" fill="#EFEBE3" stroke="#231F1B" strokeWidth="1.5" />
                  <rect x="20" y="52" width="145" height="68" fill="#8C6B4A" opacity="0.28" stroke="#231F1B" strokeWidth="1.5" />
                  <rect x="174" y="52" width="166" height="68" fill="#8C6B4A" opacity="0.45" stroke="#231F1B" strokeWidth="1.5" />
                  <line x1="165" y1="42" x2="174" y2="42" stroke="#8C6B4A" strokeWidth="2" />
                  <text x="26" y="16" fill="#6E655B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
                    PLASTER CEILING &amp; RECESSED SHADOW REVEAL
                  </text>
                  <text x="32" y="90" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="10">
                    FIXED PANEL
                  </text>
                  <text x="190" y="90" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="10">
                    FLUSH CONCEALED DOOR
                  </text>
                </svg>
              </div>
              <div className="sm:col-span-6 space-y-1.5 text-xs">
                <p className="font-mono uppercase tracking-[0.14em] text-[#8C6B4A]">
                  Illustrative Joinery Study
                </p>
                <p className="text-[#524B43] leading-relaxed">
                  Recessed ceiling shadow gaps and flush concealed door jambs eliminate architrave trim clutter across timber-lined rooms. Project-specific shop drawings are issued per fit-out.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 divide-y divide-[#231F1B]/12 border-y border-[#231F1B]/12">
            {MILLWORK_DISCIPLINES.map((item, idx) => (
              <EditorialReveal key={item.index} delay={idx * 0.06} className="py-7 space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#8C6B4A] tabular-nums">{item.index}</span>
                  <h3 className="font-display text-2xl font-normal text-[#231F1B]">{item.title}</h3>
                </div>
                <p className="text-sm text-[#524B43] leading-relaxed pl-7">{item.detail}</p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
