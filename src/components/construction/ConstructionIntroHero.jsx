import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

export function ConstructionIntroHero() {
  const navigate = useNavigate();
  const [showOverlayGrid, setShowOverlayGrid] = useState(true);

  const scrollToAssembly = () => {
    const el = document.getElementById('construction-visualizer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/construction/3d-assembly');
    }
  };

  return (
    <section
      data-cinema-hero="true"
      aria-label="Structural Introduction"
      className="bg-[#12110F] text-[#FAF8F4] border-b border-[#FAF8F4]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24 space-y-12">
        {/* Top Coordinate Rule */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FAF8F4]/14 pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C69E73]">
          <span>01 · Construction &amp; Structural Execution</span>
          <span className="text-[#8E867B]">Engineering Monograph · Design-to-Site Continuity</span>
        </div>

        {/* Asymmetric Technical Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-7">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-light leading-[0.98] tracking-[-0.025em] text-[#FAF8F4]">
              <RevealLine immediate>Where drawings become</RevealLine>
              <RevealLine immediate delay={0.07} className="italic text-[#D8B792]">
                load-bearing truth.
              </RevealLine>
            </h1>

            <p className="text-sm sm:text-[15.5px] text-[#C9C1B5] leading-relaxed max-w-[46ch]">
              Construction at RK Architect is treated as structural authorship, not subcontracted guesswork. Substructure geometry, concrete pour cycles, hybrid steel transfers, and building envelopes are resolved from one coordinated engineering set.
            </p>

            <DraftRule tone="dark" />

            <dl className="grid grid-cols-2 gap-6 text-xs">
              <div className="space-y-1">
                <dt className="font-mono uppercase tracking-[0.14em] text-[#C69E73]">
                  Structural Philosophy
                </dt>
                <dd className="text-[#DDD6C8] leading-relaxed">
                  Clear primary load paths, disciplined slab edges, and zero hidden structural clutter.
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono uppercase tracking-[0.14em] text-[#C69E73]">
                  Site Coordination
                </dt>
                <dd className="text-[#DDD6C8] leading-relaxed">
                  Direct sequencing from excavation datums through steel erection and facade sealing.
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={scrollToAssembly}
                className="group inline-flex items-center gap-2.5 bg-[#FAF8F4] hover:bg-[#C69E73] text-[#12110F] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
              >
                Explore 3D Building Assembly
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </button>
              <Link
                to="/contact?category=Construction%20Enquiry"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#FAF8F4] hover:text-[#C69E73] border-b border-[#FAF8F4]/35 hover:border-[#C69E73] pb-1 transition-colors"
              >
                Submit Project Brief
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Technical Frame Photograph + Toggleable Structural Grid Overlay */}
          <EditorialReveal delay={0.1} className="lg:col-span-7 space-y-3">
            <div className="relative overflow-hidden border border-[#FAF8F4]/18 bg-[#0A0908]">
              <img
                src={GENERATED_MEDIA.constructionSteelFrame}
                alt="Cast-in-place reinforced concrete column grid supporting structural steel roof I-beams beside a tower crane"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full aspect-[16/11] object-cover object-[50%_42%] natural-plate"
              />
              {showOverlayGrid && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1200 825"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <g stroke="rgba(250, 248, 244, 0.34)" strokeWidth="1">
                    <line x1="286" y1="0" x2="286" y2="825" strokeDasharray="5 5" />
                    <line x1="560" y1="0" x2="560" y2="825" strokeDasharray="5 5" />
                    <line x1="870" y1="0" x2="870" y2="825" strokeDasharray="5 5" />
                    <line x1="0" y1="210" x2="1200" y2="210" />
                    <line x1="0" y1="470" x2="1200" y2="470" />
                  </g>
                  <g fill="#FAF8F4" fontFamily="IBM Plex Mono, monospace" fontSize="12">
                    <text x="296" y="42">AX-01 · CRANE MAST</text>
                    <text x="570" y="42">AX-02 · HYBRID STEEL BAY</text>
                    <text x="24" y="198">+ROOF STEEL TRANSFER</text>
                    <text x="24" y="458">+RC FRAME SLAB EDGE</text>
                  </g>
                </svg>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#A89F92]">
              <span>Fig. 01 — Hybrid RC frame &amp; structural steel roof beams (illustrative site study)</span>
              <button
                type="button"
                aria-pressed={showOverlayGrid}
                onClick={() => setShowOverlayGrid((prev) => !prev)}
                className="border border-[#FAF8F4]/25 px-3 py-1 text-[#FAF8F4] hover:border-[#C69E73] hover:text-[#C69E73] transition-colors cursor-pointer"
              >
                {showOverlayGrid ? 'Hide Structural Grid' : 'Show Structural Grid'}
              </button>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
