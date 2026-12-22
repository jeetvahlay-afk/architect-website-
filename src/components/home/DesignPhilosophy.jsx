import {
  DraftRule,
  EditorialReveal,
  RevealLine,
} from '../MotionPrimitives.jsx';

const PHILOSOPHY_THEMES = [
  {
    index: '01',
    title: 'Spatial Clarity',
    statement:
      'Circulation axes, threshold compression, and sightlines are established on a clear structural module so rooms feel intuitive before signage or furniture is introduced.',
  },
  {
    index: '02',
    title: 'Material Honesty',
    statement:
      'Board-formed concrete, natural sandstone, honed travertine, and anodized steel carry their own grain and weathering character without synthetic veneer.',
  },
  {
    index: '03',
    title: 'Environmental Responsiveness',
    statement:
      'Deep roof overhangs, vertical solar brise-soleil fins, and inward planted courtyards temper harsh sun and invite cross-ventilation passively.',
  },
  {
    index: '04',
    title: 'Structural Integrity',
    statement:
      'Columns, shear cores, and cantilevered slabs are proportioned honestly with structural engineers from schematic massing onward, avoiding hidden structural compromises.',
  },
  {
    index: '05',
    title: 'Light, Shadow & Human Scale',
    statement:
      'Zenithal skylights, recessed glazing reveals, and calibrated ceiling heights turn shifting daylight into a quiet measure of time across the interior.',
  },
];

export function DesignPhilosophy() {
  return (
    <section
      aria-label="Architectural Design Philosophy"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-t border-[#231F1B]/12 blueprint-grid-light"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-5">
          <EditorialReveal>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
              05 · Design Philosophy
            </p>
          </EditorialReveal>
          <h2 className="font-display text-4xl sm:text-5xl font-light leading-[1.03] text-[#231F1B]">
            <RevealLine>Principles that govern</RevealLine>
            <RevealLine delay={0.07} className="italic text-[#6E563E]">
              every drawing line.
            </RevealLine>
          </h2>
          <EditorialReveal delay={0.12}>
            <p className="text-sm text-[#524B43] leading-relaxed">
              Every architectural decision is tested against longevity, thermal calm, and constructability on site.
            </p>
          </EditorialReveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 divide-y divide-[#231F1B]/12 border-y border-[#231F1B]/12">
          {PHILOSOPHY_THEMES.map((item, idx) => (
            <EditorialReveal key={item.index} delay={idx * 0.05} className="py-8 space-y-2.5">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#8C6B4A] tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#231F1B]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-[#524B43] leading-relaxed pl-8 max-w-[56ch]">
                {item.statement}
              </p>
              <div className="pt-2 pl-8">
                <DraftRule tone="light" />
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
