import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_MEDIA, SITE_CONFIG } from '../../data/siteConfig.js';
import { DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function ArchitectureEnquirySection() {
  return (
    <section
      aria-label="Architectural Consultation Enquiry"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <EditorialReveal className="lg:col-span-6">
          <div className="border border-[#231F1B]/14 overflow-hidden">
            <img
              src={GENERATED_MEDIA.architectureMasterplan}
              alt="Aerial architectural masterplanning context showing urban massing and green corridor"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[16/10] object-cover natural-plate"
            />
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.1} className="lg:col-span-6 space-y-6">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
            Commission Architectural Design
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
            <RevealLine>Begin with site reading</RevealLine>
            <RevealLine delay={0.07} className="italic text-[#6E563E]">
              and spatial clarity.
            </RevealLine>
          </h2>
          <p className="text-sm sm:text-base text-[#524B43] leading-relaxed max-w-[50ch]">
            Share your plot context, programme goals, and architectural ambitions for an initial feasibility and masterplanning conversation.
          </p>
          <DraftRule tone="light" />
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/contact?category=Architectural%20Design"
              className="group inline-flex items-center gap-2.5 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              Discuss an Architectural Brief
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <span className="font-mono text-xs text-[#6E655B]">
              {SITE_CONFIG.verifiedContact.email ?? SITE_CONFIG.verifiedContact.hours}
            </span>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
