import { useState } from 'react';
import { motion } from 'framer-motion';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const INTERIOR_STAGES = [
  {
    index: '01',
    title: 'Understanding Requirements',
    summary:
      'Daily living patterns, acoustic privacy needs, art/storage inventory, and desired sensory atmosphere are mapped before spatial sketching.',
    visualMode: 'Brief & Spatial Audit',
    image: GENERATED_MEDIA.studioModel,
  },
  {
    index: '02',
    title: 'Space Planning',
    summary:
      'Furniture clearances, circulation sightlines, kitchen ergonomics, and threshold sequences are blocked out across scaled floor plans.',
    visualMode: 'Zoning & Movement Study',
    image: GENERATED_MEDIA.architectureCourtyard,
  },
  {
    index: '03',
    title: 'Concept Development',
    summary:
      'Establishing the architectural mood — ceiling rhythm, primary volume contrasts, and natural material hierarchy.',
    visualMode: 'Spatial Volume Study',
    image: GENERATED_MEDIA.interiorTimberHall,
  },
  {
    index: '04',
    title: 'Material Selection',
    summary:
      'Physical stone, timber, plaster, metal, and textile samples are tested together under actual project daylight orientation.',
    visualMode: 'Tactile Material Board',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
  },
  {
    index: '05',
    title: 'Lighting Development',
    summary:
      'Reflected ceiling plans coordinate recessed coves, wall-washing slots, stair tread lights, and warm task dimming circuits.',
    visualMode: 'Illumination Hierarchy',
    image: GENERATED_MEDIA.interiorSculpturalStair,
  },
  {
    index: '06',
    title: 'Furniture & Millwork Coordination',
    summary:
      'Custom cabinetry elevations, concealed door hardware, kitchen islands, and loose furniture scales are locked in.',
    visualMode: 'Joinery & Piece Layout',
    image: GENERATED_MEDIA.interiorTimberHall,
  },
  {
    index: '07',
    title: 'Technical Detailing',
    summary:
      '1:5 junction drawings resolve stone-to-wood shadow gaps, concealed curtain pockets, and skirting-free wall terminations.',
    visualMode: 'Construction Shop Drawings',
    image: GENERATED_MEDIA.atriumInterior,
  },
  {
    index: '08',
    title: 'Final Interior Execution',
    summary:
      'Site installation supervision, dry-lay stone sign-offs, fixture aiming, and final tactile styling before handover.',
    visualMode: 'Completed Spatial Handover',
    image: GENERATED_MEDIA.atriumInterior,
  },
];

export function InteriorDevelopmentSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = INTERIOR_STAGES[activeIdx];

  return (
    <section
      aria-label="Interior Design Development Sequence"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                07 · Interior Design Development
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Eight methodical steps from</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                raw shell to inhabited room.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Step through our interior workflow connecting spatial layout, tactile samples, lighting plans, and site joinery.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 divide-y divide-[#231F1B]/12 border-y border-[#231F1B]/12">
            {INTERIOR_STAGES.map((stage, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={stage.index}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left py-3.5 px-3 -mx-3 transition-colors cursor-pointer ${
                    active ? 'bg-[#EFEBE3]' : 'hover:bg-[#EFEBE3]/50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#8C6B4A] tabular-nums">{stage.index}</span>
                      <span className={`font-display text-2xl font-light ${active ? 'text-[#231F1B]' : 'text-[#524B43]'}`}>
                        {stage.title}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E655B]">
                      {active ? 'Active' : ''}
                    </span>
                  </div>
                  {active && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                      className="text-xs sm:text-sm text-[#524B43] leading-relaxed pl-7 pt-2"
                    >
                      {stage.summary}
                    </motion.p>
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-[104px] space-y-3">
            <div className="overflow-hidden border border-[#231F1B]/14 bg-[#EFEBE3]">
              <motion.img
                key={current.index}
                src={current.image}
                alt={`${current.title} — ${current.visualMode}`}
                initial={{ opacity: 0.45, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover natural-plate"
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#6E655B]">
              <span className="text-[#231F1B]">
                Stage {current.index} / 08 · {current.title}
              </span>
              <span>{current.visualMode}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
