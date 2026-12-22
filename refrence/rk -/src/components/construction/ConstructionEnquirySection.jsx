import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_MEDIA, SITE_CONFIG } from '../../data/siteConfig.js';
import { DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function ConstructionEnquirySection() {
  return (
    <section
      data-cinema-hero="true"
      aria-label="Construction Commission Enquiry"
      className="bg-[#12110F] text-[#FAF8F4] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <EditorialReveal className="lg:col-span-7 space-y-6">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
            Construction Enquiry
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#FAF8F4]">
            <RevealLine>Discuss your site,</RevealLine>
            <RevealLine delay={0.07} className="italic text-[#D8B792]">
              structure, and schedule.
            </RevealLine>
          </h2>
          <p className="text-sm sm:text-base text-[#C9C1B5] leading-relaxed max-w-[52ch]">
            Share site location, approximate footprint, and structural scope — whether residential execution, commercial core-and-shell, or turnkey delivery.
          </p>

          <DraftRule tone="dark" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-[11px] text-[#A89F92]">
            <div>
              <span className="block text-[#C69E73]">Site Location</span>
              <span>Topography &amp; access</span>
            </div>
            <div>
              <span className="block text-[#C69E73]">Footprint</span>
              <span>Approximate built area</span>
            </div>
            <div>
              <span className="block text-[#C69E73]">Target Stage</span>
              <span>Design-build or contracting</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Link
              to="/contact?category=Construction%20Enquiry"
              className="group inline-flex items-center gap-2.5 bg-[#FAF8F4] hover:bg-[#C69E73] text-[#12110F] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              Submit Construction Brief
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <span className="font-mono text-xs text-[#A89F92]">
              {SITE_CONFIG.verifiedContact.email ?? SITE_CONFIG.verifiedContact.hours}
            </span>
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.12} className="lg:col-span-5">
          <div className="border border-[#FAF8F4]/16 overflow-hidden bg-[#0A0908]">
            <img
              src={GENERATED_MEDIA.constructionDrawingsDesk}
              alt="Architectural structural elevation blueprint sheet prepared for construction review"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/3] object-cover natural-plate"
            />
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
