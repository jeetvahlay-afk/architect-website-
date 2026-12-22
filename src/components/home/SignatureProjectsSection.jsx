import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS_CATALOG } from '../../data/projects.js';
import {
  CurtainMedia,
  DraftRule,
  EditorialReveal,
  ParallaxFrame,
  RevealLine,
} from '../MotionPrimitives.jsx';

export function SignatureProjectsSection() {
  const leadStudy = PROJECTS_CATALOG.find((p) => p.slug === 'monolithic-pavilion-study') ?? PROJECTS_CATALOG[0];
  const courtyardStudy = PROJECTS_CATALOG.find((p) => p.slug === 'courtyard-sandstone-residence') ?? PROJECTS_CATALOG[1];
  const commercialStudy = PROJECTS_CATALOG.find((p) => p.slug === 'civic-concrete-office-block') ?? PROJECTS_CATALOG[2];
  const archiveRemainder = PROJECTS_CATALOG.filter(
    (p) =>
      p.slug !== leadStudy.slug &&
      p.slug !== courtyardStudy.slug &&
      p.slug !== commercialStudy.slug,
  );

  return (
    <section
      aria-label="Signature Architectural Studies"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-t border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-28">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                03 · Signature Studies
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.0] text-[#231F1B]">
              <RevealLine>Selected Architectural</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                Compositions
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="space-y-2 md:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E655B]">
              Curated typology studies · Sample edition
            </p>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#231F1B] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
            >
              View Complete Index ({PROJECTS_CATALOG.length})
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </EditorialReveal>
        </div>

        {/* Story 01 — Full-Span Dominant Composition */}
        <article className="space-y-8">
          <Link
            to={`/projects/${leadStudy.slug}`}
            data-cursor="OPEN"
            className="block group border border-[#231F1B]/12"
          >
            <CurtainMedia className="editorial-media">
              <ParallaxFrame offset={24} className="w-full aspect-[16/9] max-h-[680px]">
                <img
                  src={leadStudy.imageSrc}
                  alt={leadStudy.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover natural-plate"
                />
              </ParallaxFrame>
            </CurtainMedia>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
            <div className="lg:col-span-5 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                {leadStudy.category} · {leadStudy.location} · {leadStudy.status}
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-light text-[#231F1B] leading-[1.05]">
                <Link
                  to={`/projects/${leadStudy.slug}`}
                  className="hover:text-[#8C6B4A] transition-colors"
                >
                  {leadStudy.title}
                </Link>
              </h3>
            </div>
            <div className="lg:col-span-5 space-y-2">
              <p className="text-sm sm:text-[15px] text-[#524B43] leading-relaxed">
                {leadStudy.summary}
              </p>
              <p className="text-xs text-[#6E655B] leading-relaxed">
                {leadStudy.concept}
              </p>
            </div>
            <div className="lg:col-span-2 lg:text-right">
              <Link
                to={`/projects/${leadStudy.slug}`}
                className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#231F1B] border-b border-[#231F1B]/35 hover:border-[#8C6B4A] hover:text-[#8C6B4A] pb-1 transition-colors"
              >
                Inspect Study
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        <DraftRule tone="light" />

        {/* Story 02 — Asymmetric Left Narrative / Right Oversized Plate */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <EditorialReveal className="lg:col-span-5 space-y-5 order-2 lg:order-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
              {courtyardStudy.category} · {courtyardStudy.location} · {courtyardStudy.status}
            </p>
            <h3 className="font-display text-3xl sm:text-5xl font-light text-[#231F1B] leading-[1.05]">
              <Link
                to={`/projects/${courtyardStudy.slug}`}
                className="hover:text-[#8C6B4A] transition-colors"
              >
                {courtyardStudy.title}
              </Link>
            </h3>
            <p className="text-sm sm:text-[15px] text-[#524B43] leading-relaxed">
              {courtyardStudy.summary}
            </p>
            <p className="text-xs text-[#6E655B] leading-relaxed border-t border-[#231F1B]/12 pt-4">
              {courtyardStudy.concept}
            </p>
            <Link
              to={`/projects/${courtyardStudy.slug}`}
              className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#231F1B] border-b border-[#231F1B]/35 hover:border-[#8C6B4A] hover:text-[#8C6B4A] pb-1 transition-colors"
            >
              Inspect Study
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </EditorialReveal>

          <Link
            to={`/projects/${courtyardStudy.slug}`}
            data-cursor="OPEN"
            className="lg:col-span-7 order-1 lg:order-2 block border border-[#231F1B]/12"
          >
            <CurtainMedia className="editorial-media">
              <img
                src={courtyardStudy.imageSrc}
                alt={courtyardStudy.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover natural-plate"
              />
            </CurtainMedia>
          </Link>
        </article>

        <DraftRule tone="light" />

        {/* Story 03 — Reversed Asymmetric Plate / Right Narrative */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Link
            to={`/projects/${commercialStudy.slug}`}
            data-cursor="OPEN"
            className="lg:col-span-7 block border border-[#231F1B]/12"
          >
            <CurtainMedia className="editorial-media">
              <img
                src={commercialStudy.imageSrc}
                alt={commercialStudy.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover natural-plate"
              />
            </CurtainMedia>
          </Link>

          <EditorialReveal className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
              {commercialStudy.category} · {commercialStudy.location} · {commercialStudy.status}
            </p>
            <h3 className="font-display text-3xl sm:text-5xl font-light text-[#231F1B] leading-[1.05]">
              <Link
                to={`/projects/${commercialStudy.slug}`}
                className="hover:text-[#8C6B4A] transition-colors"
              >
                {commercialStudy.title}
              </Link>
            </h3>
            <p className="text-sm sm:text-[15px] text-[#524B43] leading-relaxed">
              {commercialStudy.summary}
            </p>
            <p className="text-xs text-[#6E655B] leading-relaxed border-t border-[#231F1B]/12 pt-4">
              {commercialStudy.concept}
            </p>
            <Link
              to={`/projects/${commercialStudy.slug}`}
              className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#231F1B] border-b border-[#231F1B]/35 hover:border-[#8C6B4A] hover:text-[#8C6B4A] pb-1 transition-colors"
            >
              Inspect Study
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </EditorialReveal>
        </article>

        {/* Remaining Studies Ruled Archive Index */}
        {archiveRemainder.length > 0 && (
          <div className="space-y-6 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E655B]">
              Additional Monograph Entries
            </p>
            <div className="divide-y divide-[#231F1B]/12 border-y border-[#231F1B]/12">
              {archiveRemainder.map((item) => (
                <Link
                  key={item.slug}
                  to={`/projects/${item.slug}`}
                  data-cursor="VIEW"
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-3 py-5 items-baseline hover:bg-[#FAF8F4]/55 px-2 -mx-2 transition-colors"
                >
                  <span className="sm:col-span-1 font-mono text-xs text-[#8C6B4A] tabular-nums">
                    {item.year}
                  </span>
                  <span className="sm:col-span-4 font-display text-2xl font-light text-[#231F1B] group-hover:translate-x-1.5 transition-transform">
                    {item.title}
                  </span>
                  <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E655B]">
                    {item.category} · {item.typology}
                  </span>
                  <span className="sm:col-span-3 flex items-center sm:justify-end gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#231F1B]">
                    {item.status}
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8C6B4A]" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
