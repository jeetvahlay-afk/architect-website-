import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const CLIMATE_STRATEGIES = [
  {
    index: '01',
    title: 'Solar Orientation & Overhang Shading',
    materials: 'Deep concrete roof projections & anodized brise-soleil fins',
    note: 'Calibrates glazing depth so high summer sun is intercepted externally before reaching interior glass.',
  },
  {
    index: '02',
    title: 'Passive Daylight & Zenithal Wells',
    materials: 'Low-iron perimeter glazing & raised roof skylight lanterns',
    note: 'Balances glare-free daylight across deep interior rooms using indirect bounce off stone and concrete walls.',
  },
  {
    index: '03',
    title: 'Natural Ventilation & Thermal Mass',
    materials: 'Board-formed concrete, natural stone, operable courtyard openings',
    note: 'Cross-ventilates living volumes through sheltered courtyards while heavy stone and concrete moderate diurnal temperature swings.',
  },
  {
    index: '04',
    title: 'Timber, Water & Landscape Integration',
    materials: 'Oak acoustic baffles, dark basalt water basins, native planting',
    note: 'Evaporative cooling planes and vegetated courts soften ambient microclimate without artificial decorative clutter.',
  },
];

export function EnvironmentalResponseSection() {
  return (
    <section
      aria-label="Materiality and Environmental Response"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                08 · Materiality &amp; Environmental Response
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Passive climate logic built</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                into stone, shade and breeze.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Environmental performance begins with architectural section geometry and honest material selection — never bolted on afterward.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Passive Environmental Diagram + Photo */}
          <div className="lg:col-span-6 space-y-5">
            <div className="border border-[#231F1B]/14 bg-[#EFEBE3] p-5 sm:p-7">
              <svg
                viewBox="0 0 600 320"
                role="img"
                aria-label="Illustrative passive solar shading and courtyard ventilation diagram"
                className="w-full h-auto"
              >
                <line x1="30" y1="270" x2="570" y2="270" stroke="#231F1B" strokeWidth="2" />
                {/* Building Cut */}
                <rect x="110" y="135" width="240" height="135" fill="none" stroke="#231F1B" strokeWidth="2" />
                <rect x="85" y="120" width="320" height="15" fill="#231F1B" />
                {/* Courtyard & Basin */}
                <rect x="380" y="264" width="120" height="8" fill="#8C6B4A" opacity="0.5" />
                {/* High Sun Ray Blocked by Overhang */}
                <line x1="485" y1="32" x2="395" y2="128" stroke="#8C6B4A" strokeWidth="2" />
                <line x1="395" y1="128" x2="355" y2="170" stroke="#8C6B4A" strokeWidth="1" strokeDasharray="3 3" />
                {/* Breeze Path */}
                <path d="M 540 242 Q 440 230 330 238 Q 220 245 140 200" fill="none" stroke="#524B43" strokeWidth="1.5" strokeDasharray="6 4" />
                <text x="415" y="38" fill="#8C6B4A" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">
                  HIGH SUN INTERCEPTED
                </text>
                <text x="385" y="220" fill="#524B43" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">
                  CROSS-VENTILATION &amp; BASIN COOLING
                </text>
              </svg>
            </div>

            <div className="border border-[#231F1B]/14 overflow-hidden">
              <img
                src={GENERATED_MEDIA.architectureCourtyard}
                alt="Exposed board-formed concrete walls and courtyard planting moderating daylight"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/9] object-cover natural-plate"
              />
            </div>
          </div>

          {/* Right 4 Climate & Material Blocks */}
          <div className="lg:col-span-6 divide-y divide-[#231F1B]/12 border-y border-[#231F1B]/12">
            {CLIMATE_STRATEGIES.map((item, idx) => (
              <EditorialReveal key={item.index} delay={idx * 0.05} className="py-7 space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#8C6B4A] tabular-nums">{item.index}</span>
                  <h3 className="font-display text-2xl font-normal text-[#231F1B]">{item.title}</h3>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E655B] pl-7">
                  {item.materials}
                </p>
                <p className="text-sm text-[#524B43] leading-relaxed pl-7">{item.note}</p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
