import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import {
  CurtainMedia,
  DraftRule,
  EditorialReveal,
  RevealLine,
} from '../MotionPrimitives.jsx';
import { PlaceholderNotice } from '../PlaceholderNotice.jsx';

export function StudioIntroduction() {
  return (
    <section
      id="studio-introduction"
      aria-label="Studio Introduction"
      className="scroll-mt-[68px] bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 blueprint-grid-light"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <EditorialReveal>
          <PlaceholderNotice tone="light" />
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrow Left Editorial Margin */}
          <EditorialReveal className="lg:col-span-2 space-y-2 pt-2">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
              02 · The Practice
            </p>
            <p className="text-xs text-[#6E655B] leading-relaxed">
              Architecture, Structural Engineering &amp; Construction
            </p>
          </EditorialReveal>

          {/* Center-Left Editorial Manifesto */}
          <div className="lg:col-span-6 space-y-7">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-light leading-[1.03] tracking-[-0.02em] text-[#231F1B]">
              <RevealLine>Architecture begins in the</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                ground, not on the facade.
              </RevealLine>
            </h2>

            <EditorialReveal delay={0.12} className="space-y-4 text-sm sm:text-[15.5px] text-[#524B43] leading-relaxed max-w-[54ch]">
              <p>
                RK Architect operates as an integrated design-and-build practice where spatial planning, structural grids, and site execution share one continuous line of authorship.
              </p>
              <p>
                Rather than separating concept sketches from engineering reality, our studio tests massing proportions through physical models, resolves load paths early, and oversees pours, envelopes, and interior finishes with equal rigor.
              </p>
            </EditorialReveal>

            <DraftRule tone="light" delay={0.16} />

            <EditorialReveal delay={0.2} className="flex flex-wrap items-center gap-6 pt-1">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#231F1B] hover:text-[#8C6B4A] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
              >
                Read Studio Profile
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/construction#construction-visualizer"
                className="text-sm text-[#524B43] hover:text-[#231F1B] transition-colors"
              >
                Inspect 5-Stage 3D Sequence
              </Link>
            </EditorialReveal>
          </div>

          {/* Right Offset Physical Model Plate */}
          <div className="lg:col-span-4 lg:pt-14 space-y-3">
            <CurtainMedia delay={0.12} className="editorial-media border border-[#231F1B]/12">
              <img
                src={GENERATED_MEDIA.studioModel}
                alt="Hand-built architectural scale model in plaster and basswood resting beside drafting rulers and rolled plans"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] lg:aspect-[5/4] object-cover natural-plate"
              />
            </CurtainMedia>
            <p className="font-mono text-[11px] text-[#6E655B] leading-snug">
              Fig. 01 — Volumetric basswood &amp; plaster massing study used to coordinate column bays before tendering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
