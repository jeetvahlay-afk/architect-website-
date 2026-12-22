import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_MEDIA, SITE_CONFIG } from '../../data/siteConfig.js';
import { DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function InteriorEnquirySection() {
  return (
    <section
      data-cinema-hero="true"
      aria-label="Interior Commission Enquiry"
      className="bg-[#1C1814] text-[#FAF8F4] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <EditorialReveal className="lg:col-span-6 space-y-6">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
            Interior Architecture Commission
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#FAF8F4]">
            <RevealLine>Shape interiors of</RevealLine>
            <RevealLine delay={0.07} className="italic text-[#D8B792]">
              calm material depth.
            </RevealLine>
          </h2>
          <p className="text-sm sm:text-base text-[#C9C1B5] leading-relaxed max-w-[50ch]">
            Discuss residential interiors, spatial fit-outs, custom millwork packages, or unified architectural-and-interior commissions with our studio.
          </p>
          <DraftRule tone="dark" />
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/contact?category=Interior%20Design"
              className="group inline-flex items-center gap-2.5 bg-[#FAF8F4] hover:bg-[#C69E73] text-[#1C1814] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              Enquire About Interiors
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <span className="font-mono text-xs text-[#A89F92]">
              {SITE_CONFIG.verifiedContact.email ?? SITE_CONFIG.verifiedContact.hours}
            </span>
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.12} className="lg:col-span-6">
          <div className="border border-[#FAF8F4]/16 overflow-hidden">
            <img
              src={GENERATED_MEDIA.interiorMaterialTriptych}
              alt="Woven natural textile, porous honed travertine, and oiled walnut material sample study"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
