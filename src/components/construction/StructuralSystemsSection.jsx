import { useState } from 'react';
import { motion } from 'framer-motion';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const STRUCTURAL_SYSTEMS = [
  {
    id: 'foundation',
    code: 'SYS-01',
    title: 'Foundation & Substructure',
    elements: 'Isolated pad footings, raft slabs, grade tie beams, perimeter retaining walls',
    loadBehavior:
      'Collects concentrated column and shear-core loads and distributes bearing pressures evenly into competent soil strata while resisting hydrostatic lateral pressure.',
    coordinationNote:
      'Excavation shoring, waterproofing membranes, and starter-bar alignments are set prior to ground slab closure.',
    diagramRegion: 'foundation',
  },
  {
    id: 'concrete-core',
    code: 'SYS-02',
    title: 'Reinforced Concrete & Shear Cores',
    elements: 'Cast-in-place RC columns, stair/lift shear cores, moment-resisting edge beams',
    loadBehavior:
      'Provides primary vertical gravity capacity and lateral wind/seismic stiffness through monolithic core walls anchored into the mat footing.',
    coordinationNote:
      'Formwork tie-rod grids and pour joints are coordinated with architectural elevations when concrete remains exposed.',
    diagramRegion: 'core',
  },
  {
    id: 'steel-framing',
    code: 'SYS-03',
    title: 'Structural Steel & Cantilevers',
    elements: 'Wide-flange roof girders, cylindrical steel transfer columns, bolted moment plates',
    loadBehavior:
      'Achieves long column-free spans and crisp cantilevered roof overhangs with minimal structural depth compared to conventional concrete beams.',
    coordinationNote:
      'Embedded steel baseplates are cast accurately into concrete cores to receive shop-fabricated steel members cleanly.',
    diagramRegion: 'steel',
  },
  {
    id: 'slabs-load-transfer',
    code: 'SYS-04',
    title: 'Floor Slabs & Load Transfer',
    elements: 'Two-way RC slabs, recessed soffit drop bands, perimeter thermal edge breaks',
    loadBehavior:
      'Acts as rigid horizontal diaphragms tying perimeter columns back to the central shear core so lateral forces redistribute safely.',
    coordinationNote:
      'MEP penetrations and recessed lighting channels are boxed out before rebar inspection and concrete placement.',
    diagramRegion: 'slab',
  },
];

export function StructuralSystemsSection() {
  const [activeId, setActiveId] = useState(STRUCTURAL_SYSTEMS[0].id);
  const activeSystem =
    STRUCTURAL_SYSTEMS.find((s) => s.id === activeId) ?? STRUCTURAL_SYSTEMS[0];

  return (
    <section
      aria-label="Structural Systems and Load Transfer"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 blueprint-grid-light border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                03 · Structural Systems
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Primary load paths and</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                hybrid framing logic.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Select a structural subsystem to highlight how gravity and lateral loads travel from roof overhang to bearing strata.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Interactive Load-Path Diagram */}
          <div className="lg:col-span-6 space-y-4">
            <div className="border border-[#231F1B]/16 bg-[#EFEBE3] p-5 sm:p-8">
              <svg
                viewBox="0 0 640 420"
                role="img"
                aria-label="Illustrative structural load transfer diagram from steel roof framing through slabs and shear core to pad footings"
                className="w-full h-auto"
              >
                {/* Datum Grid */}
                <g stroke="rgba(35,31,27,0.12)" strokeWidth="1">
                  <line x1="80" y1="30" x2="80" y2="390" strokeDasharray="4 4" />
                  <line x1="240" y1="30" x2="240" y2="390" strokeDasharray="4 4" />
                  <line x1="400" y1="30" x2="400" y2="390" strokeDasharray="4 4" />
                  <line x1="560" y1="30" x2="560" y2="390" strokeDasharray="4 4" />
                </g>

                {/* Roof Steel Transfer Girders */}
                <g
                  onClick={() => setActiveId('steel-framing')}
                  className="cursor-pointer"
                >
                  <rect
                    x="70"
                    y="72"
                    width="510"
                    height="20"
                    fill={activeId === 'steel-framing' ? '#8C6B4A' : '#231F1B'}
                  />
                  <line
                    x1="480"
                    y1="92"
                    x2="480"
                    y2="205"
                    stroke={activeId === 'steel-framing' ? '#8C6B4A' : '#231F1B'}
                    strokeWidth="6"
                  />
                </g>

                {/* Cantilever Floor Slabs */}
                <g
                  onClick={() => setActiveId('slabs-load-transfer')}
                  className="cursor-pointer"
                >
                  <rect
                    x="80"
                    y="205"
                    width="440"
                    height="22"
                    fill={activeId === 'slabs-load-transfer' ? '#8C6B4A' : '#8A8175'}
                  />
                  <rect
                    x="80"
                    y="310"
                    width="340"
                    height="18"
                    fill={activeId === 'slabs-load-transfer' ? '#8C6B4A' : '#8A8175'}
                  />
                </g>

                {/* RC Shear Core & Columns */}
                <g
                  onClick={() => setActiveId('concrete-core')}
                  className="cursor-pointer"
                >
                  <rect
                    x="150"
                    y="92"
                    width="74"
                    height="220"
                    fill={activeId === 'concrete-core' ? '#8C6B4A' : '#524B43'}
                  />
                  <rect
                    x="392"
                    y="92"
                    width="18"
                    height="220"
                    fill={activeId === 'concrete-core' ? '#8C6B4A' : '#524B43'}
                  />
                </g>

                {/* Pad Footings & Grade Beams */}
                <g
                  onClick={() => setActiveId('foundation')}
                  className="cursor-pointer"
                >
                  <rect
                    x="118"
                    y="328"
                    width="138"
                    height="28"
                    fill={activeId === 'foundation' ? '#8C6B4A' : '#231F1B'}
                  />
                  <rect
                    x="366"
                    y="328"
                    width="72"
                    height="28"
                    fill={activeId === 'foundation' ? '#8C6B4A' : '#231F1B'}
                  />
                  <rect
                    x="452"
                    y="328"
                    width="58"
                    height="24"
                    fill={activeId === 'foundation' ? '#8C6B4A' : '#231F1B'}
                  />
                  <line
                    x1="120"
                    y1="340"
                    x2="510"
                    y2="340"
                    stroke={activeId === 'foundation' ? '#8C6B4A' : '#524B43'}
                    strokeWidth="6"
                  />
                </g>

                {/* Load Path Direction Arrows */}
                <g stroke="#8C6B4A" strokeWidth="1.5" fill="none">
                  <line x1="535" y1="98" x2="535" y2="188" strokeDasharray="3 3" />
                  <line x1="187" y1="120" x2="187" y2="322" strokeDasharray="3 3" />
                  <line x1="401" y1="120" x2="401" y2="322" strokeDasharray="3 3" />
                </g>

                {/* Technical Labels */}
                <g fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">
                  <text x="86" y="60">ROOF STEEL CANTILEVER</text>
                  <text x="234" y="160">RC SHEAR CORE</text>
                  <text x="494" y="160">STEEL TRANSFER COL</text>
                  <text x="90" y="196">UPPER SUSPENDED SLAB</text>
                  <text x="90" y="380">BEARING STRATA &amp; GRADE TIE BEAMS</text>
                </g>
              </svg>
            </div>
            <p className="font-mono text-[11px] text-[#6E655B]">
              Illustrative structural section study — click diagram regions or subsystem rows to inspect load behavior. Project-specific structural engineering is issued per site.
            </p>
          </div>

          {/* Right Subsystem Selector & Detail Readout */}
          <div className="lg:col-span-6 space-y-6">
            <div className="divide-y divide-[#231F1B]/12 border-y border-[#231F1B]/12">
              {STRUCTURAL_SYSTEMS.map((sys) => {
                const isActive = sys.id === activeSystem.id;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(sys.id)}
                    className={`w-full text-left py-5 px-3 -mx-3 transition-colors cursor-pointer ${
                      isActive ? 'bg-[#EFEBE3]' : 'hover:bg-[#EFEBE3]/50'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#8C6B4A] tabular-nums">
                          {sys.code}
                        </span>
                        <h3 className="font-display text-2xl font-normal text-[#231F1B]">
                          {sys.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6E655B]">
                        {isActive ? 'Active' : 'Inspect'}
                      </span>
                    </div>

                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                        className="mt-3 pl-14 space-y-2.5 text-sm text-[#524B43]"
                      >
                        <p className="font-mono text-[11px] text-[#231F1B]">
                          Components: {sys.elements}
                        </p>
                        <p className="leading-relaxed">{sys.loadBehavior}</p>
                        <p className="text-xs text-[#6E655B] border-t border-[#231F1B]/10 pt-2">
                          Coordination: {sys.coordinationNote}
                        </p>
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
