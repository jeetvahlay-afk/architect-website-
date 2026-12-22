import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { BlueprintSlider } from '../BlueprintSlider.jsx';
import {
  CurtainMedia,
  DraftRule,
  EditorialReveal,
  ParallaxFrame,
  RevealLine,
} from '../MotionPrimitives.jsx';

export function DisciplinesShowcase() {
  const [showStructuralDatum, setShowStructuralDatum] = useState(true);

  return (
    <section aria-label="Core Architectural Disciplines">
      {/* Discipline 01: Construction — Darkroom Structural Datum Composition */}
      <div
        data-cinema-hero="true"
        className="bg-[#141210] text-[#FAF8F4] py-24 sm:py-32 border-t border-[#FAF8F4]/12"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="relative overflow-hidden border border-[#FAF8F4]/16 bg-[#0A0908]">
              <img
                src={GENERATED_MEDIA.constructionExecution}
                alt="Multi-bay reinforced concrete shear core and structural steel roof frame during site execution"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover natural-plate"
              />
              {showStructuralDatum && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1200 750"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <g stroke="rgba(250, 248, 244, 0.34)" strokeWidth="1">
                    <line x1="220" y1="0" x2="220" y2="750" strokeDasharray="6 6" />
                    <line x1="560" y1="0" x2="560" y2="750" strokeDasharray="6 6" />
                    <line x1="910" y1="0" x2="910" y2="750" strokeDasharray="6 6" />
                    <line x1="0" y1="190" x2="1200" y2="190" />
                    <line x1="0" y1="430" x2="1200" y2="430" />
                  </g>
                  <g
                    fill="#FAF8F4"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="12"
                  >
                    <text x="230" y="38">BAY A · RC CORE</text>
                    <text x="570" y="38">BAY B · STEEL ROOF</text>
                    <text x="28" y="178">ROOF TRUSS DATUM</text>
                    <text x="28" y="418">TRANSFER SLAB</text>
                  </g>
                </svg>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#B8B0A4]">
              <span>Structural frame &amp; shear core coordination study</span>
              <button
                type="button"
                aria-pressed={showStructuralDatum}
                onClick={() => setShowStructuralDatum((prev) => !prev)}
                className="border border-[#FAF8F4]/25 px-3 py-1 text-[#FAF8F4] hover:border-[#C69E73] hover:text-[#C69E73] transition-colors cursor-pointer"
              >
                {showStructuralDatum ? 'Hide Datum Grid' : 'Show Datum Grid'}
              </button>
            </div>
          </div>

          <EditorialReveal className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
              04A · Discipline — Construction
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-light leading-[1.03] text-[#FAF8F4]">
              <RevealLine>Structural Execution &amp;</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#D8B792]">
                Site Governance
              </RevealLine>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#C9C1B5] leading-relaxed">
              From shored substructures and cast-in-place concrete shear cores to hybrid steel cantilevers, construction is led directly from coordinated working drawings.
            </p>
            <ul className="divide-y divide-[#FAF8F4]/12 border-y border-[#FAF8F4]/12 text-xs font-mono uppercase tracking-[0.12em] text-[#DDD6C8]">
              <li className="py-3">Substructure &amp; Retaining Systems</li>
              <li className="py-3">RC Shear Cores &amp; Hybrid Steel Framing</li>
              <li className="py-3">Five-Stage Interactive CAD Sequencing</li>
            </ul>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                to="/construction"
                className="group inline-flex items-center gap-2 bg-[#FAF8F4] hover:bg-[#C69E73] text-[#141210] px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                Explore Construction
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to="/construction#construction-visualizer"
                className="text-xs font-mono uppercase tracking-[0.14em] text-[#C69E73] hover:text-[#FAF8F4] border-b border-[#C69E73]/50 pb-1 transition-colors"
              >
                Open 3D Sequence
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </div>

      {/* Discipline 02: Architecture — Interactive Drafting-to-Built Comparison */}
      <div className="relative">
        <BlueprintSlider />
        <div className="bg-[#EFEBE3] text-[#231F1B] pb-16 border-b border-[#231F1B]/12">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#524B43] max-w-xl">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6B4A] mr-3">
                04B · Architecture
              </span>
              Solar orientation, structural bay rhythm, and daylight apertures translated cleanly from schematic grid to built pavilion.
            </p>
            <Link
              to="/architecture"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#231F1B] hover:text-[#8C6B4A] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 whitespace-nowrap shrink-0 transition-colors"
            >
              Explore Architecture
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Discipline 03: Interior Design — Atmospheric Asymmetric Spatial Spread */}
      <div className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <CurtainMedia className="border border-[#231F1B]/12">
              <ParallaxFrame offset={24} className="w-full aspect-[4/5] sm:aspect-[4/4]">
                <img
                  src={GENERATED_MEDIA.atriumInterior}
                  alt="Double-height honed travertine atrium with fluted oak wall slats and sculptural concrete stair under skylight"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover natural-plate"
                />
              </ParallaxFrame>
            </CurtainMedia>
          </div>

          <EditorialReveal className="lg:col-span-6 lg:col-start-7 space-y-6">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
              04C · Discipline — Interior Design
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-light leading-[1.03] text-[#231F1B]">
              <RevealLine>Tactile stillness shaped</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                by stone and oak.
              </RevealLine>
            </h2>
            <p className="text-sm sm:text-[15.5px] text-[#524B43] leading-relaxed max-w-[50ch]">
              Interior architecture continues the discipline of the primary shell — pairing honed travertine planes, vertical oak timber baffles, blackened steel reveals, and zenithal daylight without applied ornament.
            </p>
            <DraftRule tone="light" />
            <div className="grid grid-cols-2 gap-6 text-xs">
              <div className="space-y-1">
                <p className="font-mono uppercase tracking-[0.14em] text-[#8C6B4A]">Materiality</p>
                <p className="text-[#524B43]">Honed stone, raw oak, cast concrete</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono uppercase tracking-[0.14em] text-[#8C6B4A]">Illumination</p>
                <p className="text-[#524B43]">Zenithal wash &amp; shadow-gap linear light</p>
              </div>
            </div>
            <Link
              to="/interior-design"
              className="group inline-flex items-center gap-2 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors w-fit"
            >
              Explore Interior Design
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
