import { useState } from 'react';
import { motion } from 'framer-motion';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { ARCHITECTURAL_EASE, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const DETAIL_STUDIES = [
  {
    id: 'concrete-formwork',
    index: '01',
    title: 'Board-Formed Concrete & Tie Rhythm',
    material: 'Cast-in-place architectural concrete',
    specification: 'Vertical timber-grain imprint · Recessed tie-cone datum',
    role: 'Primary structural shell resisting weathering without applied cladding.',
    image: GENERATED_MEDIA.heroFallback,
    imageAlt: 'Board-formed architectural concrete wall meeting cantilevered soffit and glazing',
    cropClass: 'object-[32%_35%] scale-[1.22]',
  },
  {
    id: 'stone-oak-junction',
    index: '02',
    title: 'Honed Travertine & Timber Baffle Junction',
    material: 'Honed travertine, vertical white oak, blackened steel',
    specification: 'Shadow-gap perimeter reveal · Concealed handrail anchorage',
    role: 'Absorbs acoustic reverberation while guiding zenithal daylight downward.',
    image: GENERATED_MEDIA.atriumInterior,
    imageAlt: 'Honed travertine wall meeting vertical oak timber slats and sculpted concrete stair',
    cropClass: 'object-[68%_46%] scale-[1.24]',
  },
  {
    id: 'curtain-wall-corner',
    index: '03',
    title: 'Anodized Mullion & Corner Glazing',
    material: 'Matte anodized aluminum & low-iron insulated glass',
    specification: 'Mitred structural silicone corner · Recessed floor channel',
    role: 'Eliminates corner column visual obstruction while holding thermal continuity.',
    image: '/assets/images/image_a28c41c8.webp',
    imageAlt: 'Detail of black anodized curtain-wall corner framing double-height interior light',
    cropClass: 'object-[60%_34%] scale-[1.35]',
  },
  {
    id: 'precast-solar-fins',
    index: '04',
    title: 'Precast Spandrels & Vertical Solar Louvres',
    material: 'Honed precast concrete & vertical brise-soleil fins',
    specification: 'Repeating horizontal slab bands · Deep recessed window reveals',
    role: 'Cuts low-angle afternoon solar gain across commercial elevations.',
    image: GENERATED_MEDIA.civicConcrete,
    imageAlt: 'Detail of precast concrete spandrel bands and vertical solar shading fins',
    cropClass: 'object-[56%_32%] scale-[1.26]',
  },
];

export function ArchitecturalDetails() {
  const [selectedId, setSelectedId] = useState(DETAIL_STUDIES[0].id);
  const activeDetail =
    DETAIL_STUDIES.find((item) => item.id === selectedId) ?? DETAIL_STUDIES[0];

  return (
    <section
      data-cinema-hero="true"
      aria-label="Selected Architectural Details"
      className="bg-[#141210] text-[#FAF8F4] py-24 sm:py-32 border-t border-[#FAF8F4]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
                07 · Architectural Details
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#FAF8F4]">
              <RevealLine>Material junctions built</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#D8B792]">
                for close inspection.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#C9C1B5] max-w-md lg:ml-auto leading-relaxed">
              Select a material study to inspect its structural composition and detailing role below the frame.
            </p>
          </EditorialReveal>
        </div>

        {/* 4 Clean Unobscured Material Plates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DETAIL_STUDIES.map((detail) => {
            const isSelected = detail.id === activeDetail.id;
            return (
              <button
                key={detail.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(detail.id)}
                onMouseEnter={() => setSelectedId(detail.id)}
                className={`group text-left space-y-3 cursor-pointer focus:outline-none ${
                  isSelected ? 'opacity-100' : 'opacity-65 hover:opacity-95'
                } transition-opacity duration-200`}
              >
                <div
                  className={`overflow-hidden border transition-colors duration-200 aspect-[4/5] bg-[#0A0908] ${
                    isSelected ? 'border-[#C69E73]' : 'border-[#FAF8F4]/14'
                  }`}
                >
                  <img
                    src={detail.image}
                    alt={detail.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${detail.cropClass} transition-transform duration-700 ease-out group-hover:scale-[1.32]`}
                  />
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#C69E73] tabular-nums">
                    {detail.index} · {isSelected ? 'Inspecting' : 'Select'}
                  </p>
                  <h3 className="font-display text-xl font-normal text-[#FAF8F4]">
                    {detail.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Below-Frame Technical Specification Readout (Never Covers Imagery) */}
        <motion.div
          key={activeDetail.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
          aria-live="polite"
          className="border-t border-[#FAF8F4]/16 pt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
        >
          <div className="md:col-span-4 space-y-1">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8E867B]">
              Primary Assembly
            </p>
            <p className="text-sm font-medium text-[#FAF8F4]">{activeDetail.material}</p>
          </div>
          <div className="md:col-span-4 space-y-1">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8E867B]">
              Joint &amp; Tolerance
            </p>
            <p className="text-sm text-[#DDD6C8]">{activeDetail.specification}</p>
          </div>
          <div className="md:col-span-4 space-y-1">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8E867B]">
              Architectural Role
            </p>
            <p className="text-sm text-[#C9C1B5]">{activeDetail.role}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
