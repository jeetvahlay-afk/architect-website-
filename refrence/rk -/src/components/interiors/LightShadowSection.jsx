import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LIGHTING_STUDIES } from '../../data/interiorsData.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function LightShadowSection() {
  const [activeId, setActiveId] = useState(LIGHTING_STUDIES[0].id);
  const current = LIGHTING_STUDIES.find((s) => s.id === activeId) ?? LIGHTING_STUDIES[0];

  return (
    <section
      data-cinema-hero="true"
      aria-label="Light and Shadow Experience"
      className="bg-[#12100E] text-[#FAF8F4] py-24 sm:py-32 border-b border-[#FAF8F4]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
                Light &amp; Shadow Experience
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#FAF8F4]">
              <RevealLine>Light as the quietest</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#D8B792]">
                architectural material.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#C9C1B5] max-w-md lg:ml-auto leading-relaxed">
              Compare how zenithal daylight, concealed cove washes, hearth glow, and raking side light transform interior atmosphere.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="dark" />

        {/* Lighting Condition Switcher */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2" role="tablist" aria-label="Select lighting study">
          {LIGHTING_STUDIES.map((study) => {
            const active = study.id === current.id;
            return (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(study.id)}
                className={`text-left border p-4 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FAF8F4] text-[#12100E] border-[#FAF8F4]'
                    : 'bg-[#191613] text-[#FAF8F4] border-[#FAF8F4]/16 hover:border-[#C69E73]'
                }`}
              >
                <p className={`font-mono text-[10px] uppercase tracking-[0.12em] ${active ? 'text-[#8C6B4A]' : 'text-[#C69E73]'}`}>
                  {study.category}
                </p>
                <p className="font-display text-xl sm:text-2xl font-normal mt-1">{study.label}</p>
              </button>
            );
          })}
        </div>

        {/* Large Atmospheric Comparison Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 relative overflow-hidden border border-[#FAF8F4]/16 bg-[#080706] aspect-[16/10]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.imageAlt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover cinema-plate"
              />
            </AnimatePresence>
          </div>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
            aria-live="polite"
            className="lg:col-span-4 space-y-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C69E73]">
              {current.category}
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#FAF8F4]">
              {current.label}
            </h3>
            <p className="text-sm text-[#C9C1B5] leading-relaxed">{current.summary}</p>
            <div className="border-t border-[#FAF8F4]/14 pt-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8E867B]">
                Spatial Effect
              </p>
              <p className="text-xs text-[#FAF8F4] mt-1">{current.mood}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
