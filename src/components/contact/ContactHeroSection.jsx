import { ArrowDown } from 'lucide-react';
import { CurtainMedia, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';
import { ResilientImage } from '../ResilientImage.jsx';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';

export function ContactHeroSection() {
  return (
    <section className="pt-8 sm:pt-10 pb-10 lg:pb-12 bg-[#191613] text-[#FAF8F4]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <EditorialReveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C5A482]">
                Project Consultation Desk
              </p>
            </EditorialReveal>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.8rem] font-light leading-[0.97] tracking-[-0.02em] text-[#FAF8F4]">
              <RevealLine immediate>Begin a Studio</RevealLine>
              <RevealLine immediate delay={0.08} className="italic text-[#C5A482]">
                Conversation
              </RevealLine>
            </h1>

            <EditorialReveal delay={0.14}>
              <p className="text-base sm:text-lg text-[#FAF8F4]/78 leading-relaxed max-w-xl">
                Share your site context, spatial brief, or execution requirements directly with RK
                Architect. Every enquiry is validated server-side and assigned a trackable reference
                identifier.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="pt-2">
                <a
                  href="#enquiry-desk"
                  className="inline-flex items-center gap-2.5 bg-[#FAF8F4] text-[#191613] hover:bg-[#C5A482] hover:text-[#141210] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                >
                  Open Project Brief
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-6">
            <CurtainMedia delay={0.1}>
              <figure className="space-y-3">
                <ResilientImage
                  src={GENERATED_MEDIA.contactThresholdArrival}
                  alt="Minimalist architectural entrance steps framed by warm cove lighting and deep glazed threshold"
                  loading="eager"
                  containerClassName="aspect-[16/11]"
                  className="natural-plate w-full h-full object-cover"
                  fallbackTitle="RK Architect Threshold Study"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAF8F4]/55">
                  <span>
                    Illustrative arrival sequence — stone threshold steps and deep glazed sightline.
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C5A482]">
                    CONSULTATION INTAKE
                  </span>
                </figcaption>
              </figure>
            </CurtainMedia>
          </div>
        </div>
      </div>
    </section>
  );
}
