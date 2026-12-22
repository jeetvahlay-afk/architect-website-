import { PHILOSOPHY_THEMES } from '../../data/homeData.js';
import {
  DraftRule,
  EditorialReveal,
  RevealLine,
} from '../ui/MotionPrimitives.jsx';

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
              Design Philosophy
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
