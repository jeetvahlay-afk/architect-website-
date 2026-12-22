import { useState } from 'react';
import { motion } from 'framer-motion';
import { MATERIALS_CATALOG } from '../../data/interiorsData.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function MaterialExplorerSection() {
  const [selectedId, setSelectedId] = useState(MATERIALS_CATALOG[0].id);
  const [finishMode, setFinishMode] = useState('A');
  const active = MATERIALS_CATALOG.find((m) => m.id === selectedId) ?? MATERIALS_CATALOG[0];

  return (
    <section
      id="material-explorer"
      aria-label="Material and Texture Exploration"
      className="scroll-mt-[68px] bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Material &amp; Texture Exploration
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Ten tactile palettes,</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                inspected up close.
              </RevealLine>
            </h2>
          </div>
          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Select a material family and surface treatment to inspect its texture study and architectural application.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Material Selector */}
          <div className="lg:col-span-4 space-y-6">
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Select interior material category">
              {MATERIALS_CATALOG.map((mat) => {
                const activeMat = mat.id === active.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    aria-pressed={activeMat}
                    onClick={() => {
                      setSelectedId(mat.id);
                      setFinishMode('A');
                    }}
                    className={`px-3.5 py-2.5 text-left text-xs font-medium border transition-colors cursor-pointer ${
                      activeMat
                        ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                        : 'bg-[#FFFFFF] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                    }`}
                  >
                    {mat.name}
                  </button>
                );
              })}
            </div>

            {/* Finish Comparison Toggle */}
            <div className="border border-[#231F1B]/14 bg-[#EFEBE3] p-5 space-y-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                Surface Finish Comparison
              </p>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Compare surface finishes">
                <button
                  type="button"
                  aria-pressed={finishMode === 'A'}
                  onClick={() => setFinishMode('A')}
                  className={`px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    finishMode === 'A'
                      ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                      : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14'
                  }`}
                >
                  {active.finishA}
                </button>
                <button
                  type="button"
                  aria-pressed={finishMode === 'B'}
                  onClick={() => setFinishMode('B')}
                  className={`px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    finishMode === 'B'
                      ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                      : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14'
                  }`}
                >
                  {active.finishB}
                </button>
              </div>
            </div>
          </div>

          {/* Center Large Macro Texture Preview */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#231F1B]/14 bg-[#EFEBE3] aspect-[4/4]">
              <motion.img
                key={`${active.id}-${finishMode}`}
                src={active.image}
                alt={`${active.name} architectural surface study`}
                initial={{ opacity: 0.5 }}
                animate={{
                  opacity: 1,
                  filter: finishMode === 'A' ? 'contrast(1.02) saturate(1.02)' : 'contrast(1.1) brightness(0.95)',
                }}
                transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover ${active.crop}`}
              />
            </div>
          </div>

          {/* Right Application & Detail Notes */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            aria-live="polite"
            className="lg:col-span-3 space-y-6 border-t lg:border-t-0 lg:border-l border-[#231F1B]/12 pt-6 lg:pt-0 lg:pl-8"
          >
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A]">
                Selected Material · {finishMode === 'A' ? active.finishA : active.finishB}
              </p>
              <h3 className="font-display text-3xl font-light text-[#231F1B]">
                {active.name}
              </h3>
              <p className="text-sm text-[#524B43] leading-relaxed">{active.description}</p>
            </div>

            <div className="space-y-1.5 border-t border-[#231F1B]/12 pt-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E655B]">
                Interior Applications
              </p>
              <p className="text-xs text-[#231F1B] leading-relaxed">{active.applications}</p>
            </div>

            <div className="space-y-1.5 border-t border-[#231F1B]/12 pt-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E655B]">
                Architectural Detail
              </p>
              <p className="text-xs text-[#524B43] leading-relaxed">{active.detailNote}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
