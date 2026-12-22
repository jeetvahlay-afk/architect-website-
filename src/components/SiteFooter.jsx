import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { DraftRule, EditorialReveal } from './MotionPrimitives.jsx';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#EFEBE3] text-[#231F1B] border-t border-[#231F1B]/12 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-12 lg:pt-28 lg:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          <EditorialReveal className="md:col-span-5 space-y-5">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#231F1B]">
              Construction · Architecture · Interiors
            </p>
            <p className="text-sm text-[#524B43] max-w-sm leading-relaxed">
              An integrated studio delivering site-cast structure, disciplined spatial planning, and warm architectural interiors from a single coordinated drawing set.
            </p>
            <p className="text-xs font-mono text-[#6E655B] pt-1">
              Sample edition pending final studio sign-off
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="md:col-span-2 space-y-3.5">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E655B]">
              Disciplines
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/construction" className="text-[#231F1B] hover:text-[#8C6B4A] transition-colors">
                  Construction
                </Link>
              </li>
              <li>
                <Link to="/architecture" className="text-[#524B43] hover:text-[#231F1B] transition-colors">
                  Architecture
                </Link>
              </li>
              <li>
                <Link to="/interior-design" className="text-[#524B43] hover:text-[#231F1B] transition-colors">
                  Interior Design
                </Link>
              </li>
            </ul>
          </EditorialReveal>

          <EditorialReveal delay={0.14} className="md:col-span-2 space-y-3.5">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E655B]">
              Studio
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#524B43] hover:text-[#231F1B] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-[#524B43] hover:text-[#231F1B] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#524B43] hover:text-[#231F1B] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#524B43] hover:text-[#231F1B] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </EditorialReveal>

          <EditorialReveal delay={0.2} className="md:col-span-3 space-y-3.5">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E655B]">
              Enquiries
            </h2>
            <div className="space-y-2 text-sm text-[#231F1B]">
              <p>{SITE_CONFIG.contactPlaceholder.email}</p>
              <p className="text-[#6E655B]">{SITE_CONFIG.contactPlaceholder.phone}</p>
              <p className="text-[#6E655B]">{SITE_CONFIG.contactPlaceholder.address}</p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 mt-2 text-sm font-medium text-[#231F1B] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
            >
              Commission a Brief
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />
        <EditorialReveal y={36} className="py-10 sm:py-14">
          <Link
            to="/"
            className="block font-display text-[clamp(2.75rem,11.5vw,10.5rem)] leading-[0.88] font-light tracking-[-0.03em] text-[#231F1B] hover:text-[#8C6B4A] transition-colors select-none"
          >
            {SITE_CONFIG.brandName}
          </Link>
        </EditorialReveal>
        <DraftRule tone="light" />

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E655B]">
          <p>{currentYear} {SITE_CONFIG.brandName}. Monograph edition.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-[#231F1B] transition-colors">
              Edition Notes
            </Link>
            <Link to="/contact" className="hover:text-[#231F1B] transition-colors">
              Consultation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
