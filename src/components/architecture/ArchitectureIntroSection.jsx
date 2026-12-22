import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';
import { PlaceholderNotice } from '../PlaceholderNotice.jsx';

export function ArchitectureIntroSection() {
  const scrollToMasterplan = () => {
    const el = document.getElementById('masterplan-studio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Architectural Introduction"
      className="pt-[68px] bg-[#FAF8F4] text-[#231F1B] blueprint-grid-light border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#231F1B]/12 pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C6B4A]">
          <span>01 · Discipline — Architecture &amp; Masterplanning</span>
          <span className="text-[#6E655B]">Spatial Intelligence · Context · Proportion</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Offset Editorial Statement */}
          <div className="lg:col-span-5 space-y-7">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.35rem] font-light leading-[0.98] tracking-[-0.025em] text-[#231F1B]">
              <RevealLine immediate>Form shaped by</RevealLine>
              <RevealLine immediate delay={0.07} className="italic text-[#6E563E]">
                context, light &amp; void.
              </RevealLine>
            </h1>

            <p className="text-sm sm:text-[15.5px] text-[#524B43] leading-relaxed max-w-[46ch]">
              Architecture at RK Architect begins with reading the site — solar path, wind movement, street grain, and structural bay rhythm — so every wall, courtyard, and cantilever earns its position before surface materials are selected.
            </p>

            <DraftRule tone="light" />

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={scrollToMasterplan}
                className="group inline-flex items-center gap-2.5 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
              >
                Explore 3D Masterplan
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </button>
              <Link
                to="/contact?category=Architectural%20Design"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#231F1B] hover:text-[#8C6B4A] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
              >
                Discuss an Architectural Brief
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Oversized Concrete Courtyard Plate with Lower-Left Drawing Datum Overlay */}
          <div className="lg:col-span-7 relative">
            <CurtainMedia className="border border-[#231F1B]/14">
              <img
                src={GENERATED_MEDIA.architectureCourtyard}
                alt="Board-formed concrete courtyard with sharp diagonal sunlight, slate wall, planted trees, and wide sliding glass living threshold"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full aspect-[4/3] sm:aspect-[16/11] object-cover natural-plate"
              />
            </CurtainMedia>

            {/* Secondary Orthographic Courtyard Shadow Diagram inset */}
            <EditorialReveal
              delay={0.18}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-[#EFEBE3] border border-[#231F1B]/20 p-4 w-full sm:w-[270px]"
            >
              <svg
                viewBox="0 0 220 90"
                role="img"
                aria-label="Illustrative courtyard daylight section diagram"
                className="w-full h-auto mb-2"
              >
                <line x1="10" y1="75" x2="210" y2="75" stroke="#231F1B" strokeWidth="1.5" />
                <rect x="24" y="25" width="12" height="50" fill="#231F1B" />
                <rect x="128" y="34" width="66" height="41" fill="none" stroke="#231F1B" strokeWidth="1.5" />
                <line x1="114" y1="34" x2="194" y2="34" stroke="#231F1B" strokeWidth="3" />
                <line x1="36" y1="25" x2="128" y2="75" stroke="#8C6B4A" strokeWidth="1" strokeDasharray="4 3" />
                <text x="46" y="20" fill="#8C6B4A" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                  SUN ANGLE · COURTYARD VOID
                </text>
              </svg>
              <p className="font-mono text-[10.5px] text-[#524B43]">
                Diagonal courtyard shadow calibration — concrete thermal mass &amp; recessed opening.
              </p>
            </EditorialReveal>
          </div>
        </div>

        <div className="pt-4">
          <PlaceholderNotice tone="light" />
        </div>
      </div>
    </section>
  );
}
