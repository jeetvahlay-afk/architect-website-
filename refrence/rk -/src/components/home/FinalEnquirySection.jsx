import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig.js';
import { EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function FinalEnquirySection() {
  return (
    <section
      data-cinema-hero="true"
      aria-label="Project Enquiry Closing Invitation"
      className="relative bg-[#000000] text-[#FAF8F4] py-28 sm:py-36 lg:py-44 overflow-hidden border-t border-[#FAF8F4]/12"
    >
      {/* Full-Bleed Architectural Twilight Backdrop */}
      <img
        src="/assets/images/image_55e7d420.webp"
        alt="Cantilevered architectural residence illuminated quietly against deep evening sky"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[56%_56%] opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000000]/94 via-[#000000]/74 to-[#000000]/32"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-7 space-y-6">
          <EditorialReveal>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
              Commission A Project
            </p>
          </EditorialReveal>

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[0.98] tracking-[-0.02em] text-[#FAF8F4]">
            <RevealLine>Begin with structural</RevealLine>
            <RevealLine delay={0.08} className="italic text-[#D8B792]">
              clarity and quietude.
            </RevealLine>
          </h2>

          <EditorialReveal delay={0.14}>
            <p className="text-sm sm:text-base text-[#DDD6C8]/90 max-w-[46ch] leading-relaxed">
              Whether commissioning a ground-up residence, commercial structure, or interior transformation, share your site parameters for an initial architectural review.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.18} className="flex flex-wrap items-center gap-6 pt-2">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 bg-[#FAF8F4] hover:bg-[#C69E73] text-[#0A0908] px-8 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              Schedule a Consultation
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/projects"
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#FAF8F4]/85 hover:text-[#C69E73] border-b border-[#FAF8F4]/35 hover:border-[#C69E73] pb-1 transition-colors"
            >
              Browse Study Archive
            </Link>
          </EditorialReveal>
        </div>

        <EditorialReveal delay={0.2} className="lg:col-span-5 lg:text-right space-y-2 text-xs font-mono text-[#C9C1B5]">
          <p className="uppercase tracking-[0.16em] text-[#8E867B]">Studio Correspondence</p>
          <p className="text-sm text-[#FAF8F4]">
            {SITE_CONFIG.verifiedContact.email ? (
              <a href={`mailto:${SITE_CONFIG.verifiedContact.email}`} className="hover:text-[#C69E73] transition-colors">
                {SITE_CONFIG.verifiedContact.email}
              </a>
            ) : (
              'Direct Consultation Desk'
            )}
          </p>
          <p>{SITE_CONFIG.verifiedContact.hours}</p>
          {SITE_CONFIG.verifiedContact.address && (
            <p className="text-[#8E867B]">{SITE_CONFIG.verifiedContact.address}</p>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
