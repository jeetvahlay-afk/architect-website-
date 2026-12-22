import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const TYPOLOGY_STUDIES = [
  {
    index: '01',
    title: 'Private Residences & Courtyard Villas',
    status: 'Residential Typology',
    description:
      'Inward-looking dwellings shaped around shaded central courts, sheltered outdoor dining thresholds, and natural cross-ventilation.',
    considerations:
      'Privacy from street edges, passive afternoon glare control, and quiet continuity between interior living rooms and garden planes.',
    image: GENERATED_MEDIA.envStoneCladding,
    imageAlt: 'Sandstone and concrete private residence enclosing a planted courtyard',
    projectPath: '/projects/courtyard-sandstone-residence',
    projectLabel: 'Courtyard Stone Residence',
    align: 'left',
  },
  {
    index: '02',
    title: 'Commercial & Institutional Buildings',
    status: 'Commercial Typology',
    description:
      'Multi-story workplace and civic blocks governed by rational structural column bays, repeating precast spandrel bands, and vertical solar fins.',
    considerations:
      'Daylight depth across deep floor plates, modular facade buildability, and legible street-level arrival thresholds.',
    image: GENERATED_MEDIA.civicConcrete,
    imageAlt: 'Five-story commercial building with precast spandrel bands and vertical shading fins',
    projectPath: '/projects/civic-concrete-office-block',
    projectLabel: 'Precast Commercial Block',
    align: 'right',
  },
  {
    index: '03',
    title: 'Landscape-Integrated Pavilions',
    status: 'Pavilion Typology',
    description:
      'Low horizontal concrete and stone volumes anchored to water basins, coastal horizons, or stepped terrain with minimal site disturbance.',
    considerations:
      'Long-span cantilevers framing panoramic vistas, low-iron corner glazing, and dark basalt water planes moderating microclimate.',
    image: GENERATED_MEDIA.envWaterproofingPool,
    imageAlt: 'Cantilevered architectural pavilion hovering above a calm reflecting water basin',
    projectPath: '/projects/monolithic-pavilion-study',
    projectLabel: 'Cantilevered Concrete Pavilion',
    align: 'left',
  },
];

export function ArchitecturalTypologiesSection() {
  return (
    <section
      aria-label="Architectural Typologies"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Architectural Typologies
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Typologies shaped by</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                programme and site.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Representative architectural typologies explored across studio commissions and pre-construction studies.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="space-y-20">
          {TYPOLOGY_STUDIES.map((item) => {
            const isLeft = item.align === 'left';
            return (
              <article
                key={item.index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-7 ${isLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                  <CurtainMedia className="editorial-media border border-[#231F1B]/14">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[16/10] object-cover natural-plate"
                    />
                  </CurtainMedia>
                </div>

                <EditorialReveal
                  className={`lg:col-span-5 space-y-5 ${isLeft ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                    {item.index} · {item.status}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-light text-[#231F1B] leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#524B43] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="border-t border-[#231F1B]/12 pt-4 space-y-1">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E655B]">
                      Key Architectural Considerations
                    </p>
                    <p className="text-xs sm:text-sm text-[#231F1B] leading-relaxed">
                      {item.considerations}
                    </p>
                  </div>
                  <Link
                    to={item.projectPath}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#231F1B] border-b border-[#231F1B]/35 hover:border-[#8C6B4A] hover:text-[#8C6B4A] pb-1 transition-colors"
                  >
                    Study: {item.projectLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </EditorialReveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
