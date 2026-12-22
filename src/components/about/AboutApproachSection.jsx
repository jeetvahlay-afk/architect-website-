import { CurtainMedia, DraftRule, EditorialReveal } from '../MotionPrimitives.jsx';
import { ResilientImage } from '../ResilientImage.jsx';
import { GENERATED_MEDIA, PROCESS_STEPS } from '../../data/siteConfig.js';

export function AboutApproachSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#EFEBE3] text-[#231F1B]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-2">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
                Working Methodology
              </p>
              <h2 className="font-display text-3xl sm:text-5xl leading-tight">
                From First Site Reading to Final Commissioning
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-[#524B43] leading-relaxed">
              Every commission progresses through five sequential gates — connecting architectural
              feasibility directly to structural fabrication and site verification.
            </p>
          </div>
        </div>

        {/* Continuous Ruled Sequence (Desktop 5-col horizon / Mobile left-ruled spine) */}
        <ol className="grid lg:grid-cols-5 gap-8 lg:gap-6 border-l-2 lg:border-l-0 lg:border-t-2 border-[#231F1B]/25 pl-6 lg:pl-0 lg:pt-8">
          {PROCESS_STEPS.map((step, idx) => (
            <EditorialReveal key={step.index} delay={idx * 0.05}>
              <li className="space-y-3 relative">
                <span className="font-mono text-xs text-[#8C6B4A] tracking-[0.22em] font-semibold">
                  PHASE {step.index}
                </span>
                <h3 className="font-display text-2xl text-[#231F1B] leading-snug">{step.title}</h3>
                <p className="text-sm text-[#524B43] leading-relaxed">{step.description}</p>
              </li>
            </EditorialReveal>
          ))}
        </ol>

        <DraftRule tone="light" />

        {/* Design-to-Execution Diptych */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6B4A] font-semibold">
              Design-to-Execution Link
            </p>
            <h3 className="font-display text-3xl text-[#231F1B] leading-snug">
              Volumetric studies verified against structural reality.
            </h3>
            <p className="text-sm text-[#524B43] leading-relaxed">
              Left: plaster and basswood physical study model calibrating spatial bays. Right:
              reinforced concrete and upper steel truss bays coordinated on site.
            </p>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            <CurtainMedia>
              <figure className="space-y-2.5">
                <ResilientImage
                  src={GENERATED_MEDIA.studioModel}
                  alt="Architectural massing model on studio drafting table"
                  containerClassName="aspect-[4/3]"
                  className="natural-plate w-full h-full object-cover"
                />
                <figcaption className="text-xs text-[#524B43]">
                  01 — Physical Massing Verification (Illustrative Study)
                </figcaption>
              </figure>
            </CurtainMedia>

            <CurtainMedia delay={0.08}>
              <figure className="space-y-2.5">
                <ResilientImage
                  src={GENERATED_MEDIA.constructionSteelFrame}
                  alt="Exposed concrete column grid and upper steel framing beside tower crane"
                  containerClassName="aspect-[4/3]"
                  className="natural-plate w-full h-full object-cover"
                />
                <figcaption className="text-xs text-[#524B43]">
                  02 — Structural Frame Realization (Illustrative Study)
                </figcaption>
              </figure>
            </CurtainMedia>
          </div>
        </div>
      </div>
    </section>
  );
}
