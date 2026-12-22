import { useState } from 'react';
import { motion } from 'framer-motion';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const METHODOLOGY_STEPS = [
  {
    index: '01',
    phase: 'Site Assessment',
    summary:
      'Geotechnical soil investigation, boundary and level survey, groundwater table verification, and adjacent structure dilapidation checks before excavation drawings are finalized.',
    checkpoints: ['Topographic & benchmark survey', 'Soil bearing capacity review', 'Site access & crane logistics'],
  },
  {
    index: '02',
    phase: 'Planning & Coordination',
    summary:
      'Clash review between architectural drawings, structural bar-bending schedules, and primary service sleeves paired with critical-path pour sequencing.',
    checkpoints: ['Issued-for-construction drawing set', 'Long-lead procurement schedule', 'Formwork & staging plan'],
  },
  {
    index: '03',
    phase: 'Foundation Development',
    summary:
      'Shoring installation, excavation to bearing datum, blinding concrete, waterproofing membrane protection, footing reinforcement checks, and continuous grade tie beams.',
    checkpoints: ['Excavation level verification', 'Rebar cover & lap inspection', 'Substructure waterproofing'],
  },
  {
    index: '04',
    phase: 'Structural Execution',
    summary:
      'Vertical shear core pours, column alignment checks, suspended slab shoring, post-tensioning or rebar sign-offs, and bolted structural steel frame erection.',
    checkpoints: ['Plumb & level datum checks', 'Concrete slump & cube sampling', 'Steel weld & bolt torque logs'],
  },
  {
    index: '05',
    phase: 'Building Envelope',
    summary:
      'Masonry/precast closure, facade thermal insulation, curtain-wall subframes, low-iron glazing installation, roof parapet flashing, and skylight weatherproofing.',
    checkpoints: ['Facade anchor alignment', 'Watertightness & flashing check', 'Glazing gasket continuity'],
  },
  {
    index: '06',
    phase: 'MEP Coordination',
    summary:
      'First-fix electrical conduits, chilled-water or HVAC duct routing, acoustic isolation sleeves, and drainage pressure testing concealed cleanly prior to wall closure.',
    checkpoints: ['Hydrostatic pipe pressure test', 'Ceiling plenum clash check', 'Earthing & distribution rough-in'],
  },
  {
    index: '07',
    phase: 'Interior & Exterior Finishing',
    summary:
      'Screed leveling, honed stone laying, acoustic timber baffle installation, bespoke millwork fitting, recessed architectural lighting, and exterior court paving.',
    checkpoints: ['Shadow-gap & joint tolerances', 'Joinery & stone dry-lay review', 'Lighting aiming & dimming test'],
  },
  {
    index: '08',
    phase: 'Inspection & Handover',
    summary:
      'Systematic room-by-room snagging, MEP commissioning records, maintenance manuals, and consolidated as-built architectural and structural archive delivery.',
    checkpoints: ['Commissioning & load tests', 'Snag closure verification', 'As-built archive handover'],
  },
];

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
                04 · Construction Methodology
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
