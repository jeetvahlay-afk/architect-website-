import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const ARCHITECTURE_PRINCIPLES = [
  {
    index: '01',
    theme: 'Contextual Design & Climate Responsiveness',
    decision:
      'Building massing steps and opens in response to sun altitude, prevailing breeze corridors, and neighboring street scale rather than imposing an isolated object.',
  },
  {
    index: '02',
    theme: 'Spatial Clarity, Proportion & Scale',
    decision:
      'Primary circulation axes align cleanly with structural bay modules so thresholds compress and release naturally without wasted corridor clutter.',
  },
  {
    index: '03',
    theme: 'Natural Light & Material Honesty',
    decision:
      'Deep overhangs, clerestories, and inward courtyards wash daylight across raw stone, timber, and concrete planes without relying on artificial ornament.',
  },
  {
    index: '04',
    theme: 'Structural Integration & Human Experience',
    decision:
      'Column grids, shear cores, and long-span roof planes are co-authored with engineers early so quiet, column-free living volumes remain buildable.',
  },
  {
    index: '05',
    theme: 'Environmental Responsibility',
    decision:
      'Passive shading geometry, thermal mass, and durable low-maintenance assemblies reduce cooling loads and extend the building’s useful life.',
  },
];

export function ArchitecturePhilosophySection() {
  return (
    <section
      aria-label="Architectural Philosophy"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Visual + Thesis */}
        <div className="lg:col-span-5 lg:sticky lg:top-[104px] space-y-6">
          <EditorialReveal>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
              02 · Architectural Philosophy
            </p>
          </EditorialReveal>
          <h2 className="font-display text-4xl sm:text-5xl font-light leading-[1.03] text-[#231F1B]">
            <RevealLine>How architectural principles</RevealLine>
            <RevealLine delay={0.07} className="italic text-[#6E563E]">
              shape real decisions.
            </RevealLine>
          </h2>
          <CurtainMedia className="border border-[#231F1B]/14">
            <img
              src={GENERATED_MEDIA.courtyardVilla}
              alt="Stone and concrete courtyard residence balancing sunlit solid mass with sheltered pergola shadow"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/3] object-cover natural-plate"
            />
          </CurtainMedia>
          <p className="font-mono text-[11px] text-[#6E655B]">
            Fig. 02 — Inward courtyard enclosure moderating afternoon glare while anchoring outdoor living.
          </p>
        </div>

        {/* Right Ruled Decision Ledger */}
        <div className="lg:col-span-7 divide-y divide-[#231F1B]/12 border-y border-[#231F1B]/12">
          {ARCHITECTURE_PRINCIPLES.map((item, idx) => (
            <EditorialReveal key={item.index} delay={idx * 0.05} className="py-8 space-y-3">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#8C6B4A] tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#231F1B]">
                  {item.theme}
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-[#524B43] leading-relaxed pl-8 max-w-[58ch]">
                {item.decision}
              </p>
              <div className="pt-1 pl-8">
                <DraftRule tone="light" />
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
