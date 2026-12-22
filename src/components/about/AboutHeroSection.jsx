import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { MagneticAction } from '../ArchitecturalCursor.jsx';
import {
  CurtainMedia,
  DraftRule,
  EditorialReveal,
  RevealLine,
} from '../MotionPrimitives.jsx';
import { PlaceholderNotice } from '../PlaceholderNotice.jsx';
import { ResilientImage } from '../ResilientImage.jsx';
import { GENERATED_MEDIA, SITE_CONFIG } from '../../data/siteConfig.js';

export function AboutHeroSection() {
  return (
    <section className="pt-[104px] pb-16 lg:pb-24 bg-[#FAF8F4] text-[#231F1B]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Identity Stack */}
          <div className="lg:col-span-6 space-y-8 lg:pt-6">
            <EditorialReveal>
              <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.26em] text-[#8C6B4A] font-semibold">
                <span>Practice Profile</span>
                <span aria-hidden="true" className="opacity-35">
                  /
                </span>
                <span className="text-[#524B43]">Architecture · Engineering · Build</span>
              </div>
            </EditorialReveal>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-light leading-[0.95] tracking-[-0.025em] text-[#231F1B]">
              <RevealLine immediate>{SITE_CONFIG.brandName}</RevealLine>
              <RevealLine immediate delay={0.08} className="italic text-[#6E563E]">
                Practice & Studio
              </RevealLine>
            </h1>

            <EditorialReveal delay={0.14}>
              <p className="text-lg sm:text-xl leading-relaxed text-[#524B43] max-w-xl">
                An integrated architectural practice bridging early spatial modeling, structural
                engineering coordination, and disciplined site construction under one accountable roof.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <MagneticAction strength={0.16}>
                  <Link
                    to="/projects"
                    className="group inline-flex items-center gap-2.5 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                  >
                    Explore Portfolio
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </MagneticAction>
                <a
                  href="#studio-manifesto"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#524B43] hover:text-[#231F1B] transition-colors"
                >
                  Practice Narrative
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </EditorialReveal>

            <div className="pt-4">
              <PlaceholderNotice
                tone="light"
                message="Sample edition pending studio sign-off — founding history, named team principals, statutory license numbers, and verified built credentials await formal RK Architect publication."
              />
            </div>
          </div>

          {/* Right Vertical Architectural Passage Plate */}
          <div className="lg:col-span-6">
            <CurtainMedia delay={0.1}>
              <figure className="space-y-3">
                <ResilientImage
                  src={GENERATED_MEDIA.aboutStudioGallery}
                  alt="Daylit architectural passage featuring board-formed concrete wall, louvered glazing, and dark oak library joinery"
                  loading="eager"
                  containerClassName="aspect-[4/4] sm:aspect-[16/12] lg:aspect-[5/6]"
                  className="natural-plate w-full h-full object-cover"
                  fallbackTitle="RK Architect Spatial Study"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E655B]">
                  <span>
                    Illustrative spatial study — board-formed concrete, louvered light, and integrated library millwork.
                  </span>
                  <span className="font-mono uppercase tracking-[0.18em] text-[10px] text-[#8C6B4A]">
                    STUDIO MONOGRAPH
                  </span>
                </figcaption>
              </figure>
            </CurtainMedia>
          </div>
        </div>

        <DraftRule className="mt-16" tone="light" />
      </div>
    </section>
  );
}
