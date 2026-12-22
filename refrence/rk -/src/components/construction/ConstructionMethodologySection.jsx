import { useState } from 'react';
import { motion } from 'framer-motion';
import { METHODOLOGY_STEPS } from '../../data/constructionData.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function ConstructionMethodologySection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = METHODOLOGY_STEPS[selectedIndex];

  return (
    <section
      aria-label="Eight-Stage Construction Methodology"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Construction Methodology
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Eight disciplined phases</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                from soil to handover.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Every site stage advances only after documented verification of the preceding structural or services gate.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        {/* Horizontal Phase Bar + Detailed Engineering Readout */}
        <div className="space-y-8">
          <div
            role="tablist"
            aria-label="Construction methodology phases"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2"
          >
            {METHODOLOGY_STEPS.map((step, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={step.index}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(idx)}
                  className={`text-left border p-3.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                      : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#C69E73]' : 'text-[#8C6B4A]'
                    }`}
                  >
                    {step.index}
                  </span>
                  <span className="block text-xs font-medium mt-1 leading-snug">
                    {step.phase}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={current.index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            aria-live="polite"
            className="border border-[#231F1B]/14 bg-[#FFFFFF] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6B4A] tabular-nums">
                Phase {current.index} / 08
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-[#231F1B]">
                {current.phase}
              </h3>
              <p className="text-sm sm:text-[15.5px] text-[#524B43] leading-relaxed max-w-[56ch]">
                {current.summary}
              </p>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#231F1B]/12 pt-6 lg:pt-0 lg:pl-8 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E655B]">
                Key Site Verification Gates
              </p>
              <ul className="divide-y divide-[#231F1B]/10 text-sm text-[#231F1B]">
                {current.checkpoints.map((cp) => (
                  <li key={cp} className="py-2.5">
                    {cp}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
