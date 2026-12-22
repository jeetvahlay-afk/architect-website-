import { useState } from 'react';
import { motion } from 'framer-motion';
import { ENVELOPE_TOPICS } from '../../data/constructionData.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function EnvelopeMaterialsSection() {
  const [selectedId, setSelectedId] = useState(ENVELOPE_TOPICS[0].id);
  const active = ENVELOPE_TOPICS.find((t) => t.id === selectedId) ?? ENVELOPE_TOPICS[0];

  return (
    <section
      aria-label="Building Envelope and Materials"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Building Envelope &amp; Materials
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Assemblies engineered for</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                weathering and permanence.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Explore the ten core material and envelope assemblies used across RK Architect projects. Exact specifications are issued per project climate and code.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        {/* 10-Topic Selector + Visual Detail Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-wrap gap-2" role="group" aria-label="Select building material or envelope system">
            {ENVELOPE_TOPICS.map((topic) => {
              const isSelected = topic.id === active.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(topic.id)}
                  className={`px-4 py-2.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                      : 'bg-[#FFFFFF] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                  }`}
                >
                  {topic.name}
                </button>
              );
            })}

            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
              aria-live="polite"
              className="w-full mt-4 border border-[#231F1B]/14 bg-[#EFEBE3] p-6 sm:p-8 space-y-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                {active.category}
              </p>
              <h3 className="font-display text-3xl font-light text-[#231F1B]">
                {active.name}
              </h3>
              <p className="text-sm text-[#524B43] leading-relaxed">{active.summary}</p>
              <div className="pt-3 border-t border-[#231F1B]/12">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E655B]">
                  Typical Application
                </p>
                <p className="text-xs font-medium text-[#231F1B] mt-1">{active.application}</p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="overflow-hidden border border-[#231F1B]/14 bg-[#EFEBE3]">
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.imageAlt}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover natural-plate"
              />
            </div>

            {/* Wall & Roof Envelope Layering Reference Strip */}
            <div className="border border-[#231F1B]/12 bg-[#FFFFFF] p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[11px]">
              <div>
                <p className="text-[#8C6B4A] uppercase">Outer Skin</p>
                <p className="text-[#231F1B] mt-0.5">Precast / Stone / Glass</p>
              </div>
              <div>
                <p className="text-[#8C6B4A] uppercase">Cavity Break</p>
                <p className="text-[#231F1B] mt-0.5">Ventilated Air &amp; Drip</p>
              </div>
              <div>
                <p className="text-[#8C6B4A] uppercase">Thermal Layer</p>
                <p className="text-[#231F1B] mt-0.5">Continuous Insulation</p>
              </div>
              <div>
                <p className="text-[#8C6B4A] uppercase">Vapor &amp; Shell</p>
                <p className="text-[#231F1B] mt-0.5">Waterproofed RC Core</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
