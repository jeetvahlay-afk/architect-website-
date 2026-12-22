import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

export function PortfolioClosingSection() {
  return (
    <section
      aria-label="Continue Exploring RK Architect"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-28 border-t border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                08 · Further Exploration
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl font-light leading-[1.03] text-[#231F1B]">
              <RevealLine>Explore the disciplines behind</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                every architectural study.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              Enquire About a Project
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link
            to="/architecture"
            className="group border-t border-[#231F1B]/14 pt-5 space-y-2 hover:border-[#8C6B4A] transition-colors"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A]">
              Discipline
            </p>
            <p className="font-display text-3xl font-light text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
              Architecture &amp; Masterplanning →
            </p>
            <p className="text-xs text-[#524B43]">
              Interactive 3D site study, drawing library, and spatial planning.
            </p>
          </Link>

          <Link
            to="/interior-design"
            className="group border-t border-[#231F1B]/14 pt-5 space-y-2 hover:border-[#8C6B4A] transition-colors"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A]">
              Discipline
            </p>
            <p className="font-display text-3xl font-light text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
              Interior Architecture →
            </p>
            <p className="text-xs text-[#524B43]">
              Material palette exploration, lighting studies, and custom joinery.
            </p>
          </Link>

          <Link
            to="/construction"
            className="group border-t border-[#231F1B]/14 pt-5 space-y-2 hover:border-[#8C6B4A] transition-colors"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A]">
              Discipline
            </p>
            <p className="font-display text-3xl font-light text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
              Construction &amp; 3D Sequence →
            </p>
            <p className="text-xs text-[#524B43]">
              Exploded 5-stage 3D assembly, structural systems, and engineering sheets.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
