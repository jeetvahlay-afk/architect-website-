import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { CurtainMedia, DraftRule, EditorialReveal, ParallaxFrame, RevealLine } from '../MotionPrimitives.jsx';
import { PlaceholderNotice } from '../PlaceholderNotice.jsx';
import { ResilientImage } from '../ResilientImage.jsx';

const QUALITY_PILLARS = [
  {
    term: 'Design Coordination',
    detail:
      'Architectural, structural, and MEP sets are cross-checked prior to site mobilization so slab openings, sleeves, and soffit drops align accurately.',
  },
  {
    term: 'Material Consistency',
    detail:
      'Aggregate samples, formwork finishes, precast panels, and stone batches are reviewed against approved mockups before bulk installation.',
  },
  {
    term: 'Structural Coordination',
    detail:
      'Reinforcement placement, cover blocks, embedded steel baseplates, and pour joints are checked sequentially against engineering schedules.',
  },
  {
    term: 'Construction Detailing',
    detail:
      'Drip grooves, expansion joints, waterproofing upstands, and window flashing junctions are executed from 1:5 construction details.',
  },
  {
    term: 'Site Documentation',
    detail:
      'Stage-by-stage photographic logs, inspection checklists, and redline drawing markups preserve an accurate record of concealed works.',
  },
  {
    term: 'Quality Inspection',
    detail:
      'Sequential hold-point sign-offs link substructure, framing, envelope closure, and interior finishes without skipping verification gates.',
  },
];

export function QualityExecutionSection() {
  return (
    <section
      aria-label="Quality and Execution Standards"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <PlaceholderNotice
          tone="light"
          message="Sample edition pending studio sign-off — documented quality procedures reflect studio methodology; verified statutory licenses and formal QA manuals are published upon approval."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5">
            <CurtainMedia className="w-full h-full border border-[#231F1B]/12">
              <ParallaxFrame offset={22} className="w-full aspect-[4/3] lg:aspect-auto lg:h-full editorial-media">
                <ResilientImage
                  src={GENERATED_MEDIA.constructionExecution}
                  alt="Organized multi-story reinforced concrete and structural steel frame under crane supervision"
                  containerClassName="w-full h-full"
                  fallbackTitle="Quality and Execution"
                />
              </ParallaxFrame>
            </CurtainMedia>
          </div>

          <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
            <div className="space-y-3">
              <EditorialReveal>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                  08 · Quality &amp; Execution
                </p>
              </EditorialReveal>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-[#231F1B]">
                <RevealLine>Accountability across every</RevealLine>
                <RevealLine delay={0.07} className="italic text-[#6E563E]">
                  structural hold-point.
                </RevealLine>
              </h2>
            </div>

            <DraftRule tone="light" />

            <dl className="divide-y divide-[#231F1B]/12 border-b border-[#231F1B]/12">
              {QUALITY_PILLARS.map((row, idx) => (
                <EditorialReveal key={row.term} delay={idx * 0.05}>
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <dt className="sm:col-span-4 text-sm font-semibold text-[#231F1B]">
                      {row.term}
                    </dt>
                    <dd className="sm:col-span-8 text-sm text-[#524B43] leading-relaxed">
                      {row.detail}
                    </dd>
                  </div>
                </EditorialReveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
