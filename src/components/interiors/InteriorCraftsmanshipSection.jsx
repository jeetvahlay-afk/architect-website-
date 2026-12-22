import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { CurtainMedia, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const CRAFTSMANSHIP_DETAILS = [
  {
    index: '01',
    title: 'Stone-to-Timber Flush Junctions',
    note: 'Recessed vertical reveal aligning open-pore limestone masonry cleanly against oiled walnut cabinetry without overlapping trim.',
    image: GENERATED_MEDIA.interiorTimberHall,
    crop: 'object-[16%_62%] scale-[1.28]',
  },
  {
    index: '02',
    title: 'Sculptural Curved Stair & Under-Tread Light',
    note: 'Veined marble treads cantilevered from curved brushed-bronze stringers with concealed linear warm edge illumination.',
    image: GENERATED_MEDIA.interiorSculpturalStair,
    crop: 'object-[26%_68%] scale-[1.34]',
  },
  {
    index: '03',
    title: 'Travertine, Bouclé & Walnut Dialogue',
    note: 'Raw tactile contrast pairing hand-woven upholstery yarns with open-pore travertine mineral pockets and satin walnut.',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
    crop: 'object-[50%_50%] scale-[1.18]',
  },
  {
    index: '04',
    title: 'Skylight Plaster Aperture & Oak Slats',
    note: 'Crisp knife-edge plaster ceiling skylight washing rhythmically spaced solid oak acoustic baffles and concrete stair handrail.',
    image: GENERATED_MEDIA.atriumInterior,
    crop: 'object-[52%_36%] scale-[1.28]',
  },
];

export function InteriorCraftsmanshipSection() {
  return (
    <section
      aria-label="Interior Details and Craftsmanship"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                08 · Interior Details &amp; Craftsmanship
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Quiet precision where</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                two surfaces meet.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Macro craftsmanship studies focusing on stone joints, stair connections, lighting recesses, and timber finishes.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        {/* Staggered Two-Row Macro Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {CRAFTSMANSHIP_DETAILS.map((item, idx) => (
            <article
              key={item.index}
              className={`space-y-4 ${idx % 2 === 1 ? 'md:mt-12' : ''}`}
            >
              <CurtainMedia delay={idx * 0.08} className="border border-[#231F1B]/14 bg-[#FAF8F4]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full aspect-[4/3] object-cover ${item.crop} natural-plate`}
                />
              </CurtainMedia>
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A] tabular-nums">
                  Detail {item.index}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-light text-[#231F1B]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#524B43] leading-relaxed max-w-[48ch]">{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
