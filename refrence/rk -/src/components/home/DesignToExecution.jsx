import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EXECUTION_STAGES } from '../../data/homeData.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function DesignToExecution() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = EXECUTION_STAGES[activeIndex];

  return (
    <section
      aria-label="Design to Execution Progression"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-t border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Design To Execution
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>One continuous thread from</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                sketch to poured concrete.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Select any stage in our seven-step progression to inspect how architectural thinking translates directly into site execution.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 7-Stage Vertical Sequence */}
          <div className="lg:col-span-6 divide-y divide-[#231F1B]/12 border-y border-[#231F1B]/12">
            {EXECUTION_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.index}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left py-4 sm:py-5 px-2 -mx-2 transition-colors cursor-pointer ${
                    isActive ? 'bg-[#FAF8F4]' : 'hover:bg-[#FAF8F4]/55'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'text-[#8C6B4A] font-semibold' : 'text-[#6E655B]'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <div className="space-y-1.5 flex-1">
                      <h3
                        className={`font-display text-2xl sm:text-[1.7rem] font-light transition-transform duration-200 ${
                          isActive ? 'text-[#231F1B] translate-x-1' : 'text-[#524B43]'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                          className="text-xs sm:text-sm text-[#524B43] leading-relaxed max-w-[48ch]"
                        >
                          {stage.summary}
                        </motion.p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Sticky Stage Plate */}
          <div className="lg:col-span-6 lg:sticky lg:top-[104px] space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#231F1B]/12 bg-[#FAF8F4]">
              <AnimatePresence initial={false} mode="wait">
                <motion.img
                  key={activeStage.index}
                  src={activeStage.image}
                  alt={activeStage.imageAlt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover natural-plate"
                />
              </AnimatePresence>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-[#6E655B]">
              <span className="uppercase tracking-[0.14em] text-[#231F1B]">
                Stage {activeStage.index} / 07 · {activeStage.title}
              </span>
              <span>{activeStage.artifact}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
