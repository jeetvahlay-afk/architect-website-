import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS_CATALOG } from '../../data/projects.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

export function FeaturedProjectSpotlight() {
  const featured =
    PROJECTS_CATALOG.find((p) => p.slug === 'monolithic-pavilion-study') ?? PROJECTS_CATALOG[0];
  const secondaryPlate = featured.gallery?.[1];

  return (
    <section
      aria-label="Featured Study Spotlight"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-t border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                04 · Editorial Selection · {featured.status}
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>{featured.title}</RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.1} className="lg:col-span-5 lg:text-right">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6E655B]">
              {featured.id} · {featured.category} · {featured.location}
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        {/* Oversized Full-Width Lead Image */}
        <Link
          to={`/projects/${featured.slug}`}
          data-cursor="OPEN"
          className="block border border-[#231F1B]/14"
        >
          <CurtainMedia className="editorial-media">
            <img
              src={featured.imageSrc}
              alt={featured.imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[16/9] max-h-[660px] object-cover natural-plate"
            />
          </CurtainMedia>
        </Link>

        {/* Supporting Narrative + Complementary Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-5">
            <p className="text-base sm:text-lg text-[#231F1B] leading-relaxed">
              {featured.summary}
            </p>
            <p className="text-sm text-[#524B43] leading-relaxed">
              {featured.concept}
            </p>

            {featured.materials && (
              <div className="border-y border-[#231F1B]/12 py-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-[#6E655B]">
                {featured.materials.map((mat) => (
                  <span key={mat}>{mat}</span>
                ))}
              </div>
            )}

            <Link
              to={`/projects/${featured.slug}`}
              className="group inline-flex items-center gap-2.5 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              Read Complete Study
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </EditorialReveal>

          {secondaryPlate && (
            <div className="lg:col-span-6 space-y-2.5">
              <CurtainMedia delay={0.1} className="border border-[#231F1B]/14">
                <img
                  src={secondaryPlate.src}
                  alt={secondaryPlate.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover natural-plate"
                />
              </CurtainMedia>
              <p className="font-display italic text-sm text-[#6E655B]">
                {secondaryPlate.caption}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
