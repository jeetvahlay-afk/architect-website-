import { useState } from 'react';
import { motion } from 'framer-motion';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const MATERIALS_CATALOG = [
  {
    id: 'natural-stone',
    name: 'Natural Stone',
    finishA: 'Honed Matte',
    finishB: 'Split / Bush-Hammered',
    description:
      'Porous travertine and sedimentary limestone provide warm mineral texture, acoustic softness, and timeless patina across walls and floors.',
    applications: 'Feature walls, plinths, fireplace surrounds, bathroom wet zones',
    detailNote: 'Open-pore travertine left unfilled or subtly grouted to preserve mineral depth.',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
    crop: 'object-[50%_50%] scale-[1.32]',
  },
  {
    id: 'marble',
    name: 'Marble',
    finishA: 'Honed Satin',
    finishB: 'Leather / Brushed',
    description:
      'Dark veined marble and light crystalline slabs articulate monolithic stair treads, vanity blocks, and kitchen island monoliths.',
    applications: 'Curved stair treads, plinths, kitchen islands, threshold bands',
    detailNote: 'Mitred 45-degree edge returns align veining cleanly around corners.',
    image: GENERATED_MEDIA.interiorSculpturalStair,
    crop: 'object-[32%_72%] scale-[1.38]',
  },
  {
    id: 'concrete',
    name: 'Concrete',
    finishA: 'Board-Formed',
    finishB: 'Troweled Micro-Finish',
    description:
      'Exposed structural concrete ceilings and seamless troweled floor screeds deliver continuous, joint-free calm underfoot.',
    applications: 'Floors, sculptural stairs, coffered ceilings, hearth bases',
    detailNote: 'Neutral mineral sealers protect porosity without introducing plastic gloss.',
    image: GENERATED_MEDIA.interiorTimberHall,
    crop: 'object-[50%_88%] scale-[1.35]',
  },
  {
    id: 'timber',
    name: 'Timber',
    finishA: 'Quarter-Sawn Matte Oil',
    finishB: 'Fluted Vertical Slat',
    description:
      'Warm walnut and white oak bring acoustic absorption and human warmth to joinery walls, ceiling joists, and built-in cabinetry.',
    applications: 'Acoustic slat walls, ceiling beams, concealed doors, millwork',
    detailNote: 'Book-matched vertical grain continuity across concealed flush door leaves.',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
    crop: 'object-[88%_50%] scale-[1.45]',
  },
  {
    id: 'metal',
    name: 'Metal',
    finishA: 'Brushed Bronze',
    finishB: 'Blackened Steel',
    description:
      'Hand-rubbed bronze and matte blackened steel define slender handrails, stair stringers, shadow-gap trims, and hardware.',
    applications: 'Balustrades, stair stringers, door levers, lighting channels',
    detailNote: 'Unlacquered or waxed finishes deepen naturally in high-touch zones.',
    image: GENERATED_MEDIA.interiorSculpturalStair,
    crop: 'object-[68%_45%] scale-[1.42]',
  },
  {
    id: 'glass',
    name: 'Glass',
    finishA: 'Low-Iron Clear',
    finishB: 'Smoked / Fluted',
    description:
      'Laminated low-iron partitions and lightly smoked balustrade panels maintain visual depth while separating acoustic zones.',
    applications: 'Stair guardrails, sliding room dividers, skylight apertures',
    detailNote: 'Base shoes recessed below finished stone floor level for frameless edges.',
    image: GENERATED_MEDIA.interiorSculpturalStair,
    crop: 'object-[22%_46%] scale-[1.35]',
  },
  {
    id: 'plaster',
    name: 'Plaster',
    finishA: 'Mineral Limewash',
    finishB: 'Marmorino Smooth',
    description:
      'Breathable mineral lime plaster softens upper wall planes, catching indirect skylight and grazing linear washes with subtle tonal drift.',
    applications: 'Double-height walls, ceiling coves, bedroom sanctuaries',
    detailNote: 'Hand-troweled mineral pigment avoids flat synthetic paint sheen.',
    image: GENERATED_MEDIA.interiorTimberHall,
    crop: 'object-[45%_32%] scale-[1.38]',
  },
  {
    id: 'textiles',
    name: 'Textiles',
    finishA: 'Heavy Wool Bouclé',
    finishB: 'Raw Linen Weave',
    description:
      'Tactile natural upholstery and woven area rugs dampen room echo and invite physical rest against stone and timber architecture.',
    applications: 'Low lounge seating, acoustic drapery, bedroom textiles',
    detailNote: 'Undyed neutral yarns complement stone mineral variation.',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
    crop: 'object-[14%_50%] scale-[1.45]',
  },
  {
    id: 'ceramic',
    name: 'Ceramic',
    finishA: 'Matte Glaze',
    finishB: 'Ribbed Kiln-Fired',
    description:
      'Hand-pressed matte ceramic tiles provide durable, non-porous surfaces for wet rooms, kitchen splashbacks, and utility walls.',
    applications: 'Bathrooms, powder rooms, kitchen work zones',
    detailNote: 'Narrow 2mm color-matched grout joints preserve quiet surface planes.',
    image: GENERATED_MEDIA.atriumInterior,
    crop: 'object-[14%_50%] scale-[1.42]',
  },
  {
    id: 'terrazzo',
    name: 'Terrazzo',
    finishA: 'Honed Aggregate',
    finishB: 'Fine Marble Chip',
    description:
      'In-situ or precast stone-aggregate terrazzo combines mineral longevity with tailored neutral fleck scale across high-traffic floors.',
    applications: 'Arrival foyers, kitchen counters, dining terraces',
    detailNote: 'Brass divider strips mark structural expansion bays cleanly.',
    image: GENERATED_MEDIA.atriumInterior,
    crop: 'object-[50%_88%] scale-[1.4]',
  },
];

export function MaterialExplorerSection() {
  const [selectedId, setSelectedId] = useState(MATERIALS_CATALOG[0].id);
  const [finishMode, setFinishMode] = useState('A');
  const active = MATERIALS_CATALOG.find((m) => m.id === selectedId) ?? MATERIALS_CATALOG[0];

  return (
    <section
      id="material-explorer"
      aria-label="Material and Texture Exploration"
      className="scroll-mt-[68px] bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                04 · Material &amp; Texture Exploration
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Ten tactile palettes,</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                inspected up close.
              </RevealLine>
            </h2>
          </div>
          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Select a material family and surface treatment to inspect its texture study and architectural application.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Material Selector */}
          <div className="lg:col-span-4 space-y-6">
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Select interior material category">
              {MATERIALS_CATALOG.map((mat) => {
                const activeMat = mat.id === active.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    aria-pressed={activeMat}
                    onClick={() => {
                      setSelectedId(mat.id);
                      setFinishMode('A');
                    }}
                    className={`px-3.5 py-2.5 text-left text-xs font-medium border transition-colors cursor-pointer ${
                      activeMat
                        ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                        : 'bg-[#FFFFFF] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                    }`}
                  >
                    {mat.name}
                  </button>
                );
              })}
            </div>

            {/* Finish Comparison Toggle */}
            <div className="border border-[#231F1B]/14 bg-[#EFEBE3] p-5 space-y-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                Surface Finish Comparison
              </p>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Compare surface finishes">
                <button
                  type="button"
                  aria-pressed={finishMode === 'A'}
                  onClick={() => setFinishMode('A')}
                  className={`px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    finishMode === 'A'
                      ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                      : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14'
                  }`}
                >
                  {active.finishA}
                </button>
                <button
                  type="button"
                  aria-pressed={finishMode === 'B'}
                  onClick={() => setFinishMode('B')}
                  className={`px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    finishMode === 'B'
                      ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                      : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14'
                  }`}
                >
                  {active.finishB}
                </button>
              </div>
            </div>
          </div>

          {/* Center Large Macro Texture Preview */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#231F1B]/14 bg-[#EFEBE3] aspect-[4/4]">
              <motion.img
                key={`${active.id}-${finishMode}`}
                src={active.image}
                alt={`${active.name} architectural surface study`}
                initial={{ opacity: 0.5 }}
                animate={{
                  opacity: 1,
                  filter: finishMode === 'A' ? 'contrast(1.02) saturate(1.02)' : 'contrast(1.1) brightness(0.95)',
                }}
                transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover ${active.crop}`}
              />
            </div>
          </div>

          {/* Right Application & Detail Notes */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            aria-live="polite"
            className="lg:col-span-3 space-y-6 border-t lg:border-t-0 lg:border-l border-[#231F1B]/12 pt-6 lg:pt-0 lg:pl-8"
          >
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A]">
                Selected Material · {finishMode === 'A' ? active.finishA : active.finishB}
              </p>
              <h3 className="font-display text-3xl font-light text-[#231F1B]">
                {active.name}
              </h3>
              <p className="text-sm text-[#524B43] leading-relaxed">{active.description}</p>
            </div>

            <div className="space-y-1.5 border-t border-[#231F1B]/12 pt-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E655B]">
                Interior Applications
              </p>
              <p className="text-xs text-[#231F1B] leading-relaxed">{active.applications}</p>
            </div>

            <div className="space-y-1.5 border-t border-[#231F1B]/12 pt-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E655B]">
                Architectural Detail
              </p>
              <p className="text-xs text-[#524B43] leading-relaxed">{active.detailNote}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
