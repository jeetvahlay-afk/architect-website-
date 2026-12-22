import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { ARCHITECTURAL_EASE, DraftRule, RevealLine } from '../MotionPrimitives.jsx';
import { PlaceholderNotice } from '../PlaceholderNotice.jsx';

const INTERIOR_PLATES = [
  {
    id: 'timber-limestone-hall',
    label: '01 · Timber & Limestone Hall',
    caption: 'Double-height timber beam ceiling, limewash plaster, and monolithic walnut stair joinery.',
    image: GENERATED_MEDIA.interiorTimberHall,
    imageAlt:
      'Double-height architectural interior with timber beam ceiling, limestone walls, limewash plaster, and sculptural walnut staircase',
  },
  {
    id: 'travertine-skylight-atrium',
    label: '02 · Travertine Skylight Atrium',
    caption: 'Honed travertine masonry, vertical oak slats, and zenithal daylight over cast concrete stair.',
    image: GENERATED_MEDIA.atriumInterior,
    imageAlt:
      'Sunlit double-height travertine atrium featuring vertical oak slats and sculptural concrete staircase',
  },
];

export function InteriorIntroHero() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = INTERIOR_PLATES[activeIdx];

  const scrollToMaterials = () => {
    const el = document.getElementById('material-explorer');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      aria-label="Atmospheric Interior Introduction"
      className="pt-[68px] bg-[#FAF8F4] text-[#231F1B] border-b border-[#231F1B]/12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#231F1B]/12 pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C6B4A]">
          <span>01 · Discipline — Interior Architecture</span>
          <span className="text-[#6E655B]">Atmosphere · Materiality · Tactile Restraint</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-4 space-y-7">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.1rem] font-light leading-[0.98] tracking-[-0.025em] text-[#231F1B]">
              <RevealLine immediate>Rooms shaped by</RevealLine>
              <RevealLine immediate delay={0.07} className="italic text-[#6E563E]">
                stone, timber &amp; stillness.
              </RevealLine>
            </h1>

            <p className="text-sm sm:text-[15.5px] text-[#524B43] leading-relaxed max-w-[40ch]">
              Interior architecture at RK Architect extends the structural shell inward — stripping away surface ornament in favor of natural light, tactile materials, acoustic calm, and millimetric joinery.
            </p>

            <DraftRule tone="light" />

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={scrollToMaterials}
                className="group inline-flex items-center gap-2 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
              >
                Explore Material Library
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </button>
              <Link
                to="/contact?category=Interior%20Design"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#231F1B] hover:text-[#8C6B4A] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
              >
                Enquire
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col gap-2 pt-2" role="tablist" aria-label="Featured interior atmosphere">
              {INTERIOR_PLATES.map((plate, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIdx(idx)}
                    className={`text-left font-mono text-[11px] uppercase tracking-[0.14em] py-1.5 border-l-2 pl-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#8C6B4A] text-[#231F1B] font-medium'
                        : 'border-transparent text-[#6E655B] hover:text-[#231F1B]'
                    }`}
                  >
                    {plate.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Large Atmospheric Canvas with Gentle Push-In */}
          <div className="lg:col-span-8 space-y-3">
            <div className="relative overflow-hidden border border-[#231F1B]/12 bg-[#EFEBE3] aspect-[4/3] sm:aspect-[16/11]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.01, x: '-0.8%' }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1.07, x: '0.8%' }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.75, ease: ARCHITECTURAL_EASE },
                    scale: { duration: 10, ease: 'linear' },
                    x: { duration: 10, ease: 'linear' },
                  }}
                  className="w-full h-full object-cover natural-plate will-change-transform"
                />
              </AnimatePresence>
            </div>
            <p className="font-mono text-[11px] text-[#6E655B]">{current.caption}</p>
          </div>
        </div>

        <PlaceholderNotice tone="light" />
      </div>
    </section>
  );
}
