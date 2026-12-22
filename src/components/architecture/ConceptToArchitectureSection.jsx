import { useState } from 'react';
import { motion } from 'framer-motion';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const DEVELOPMENT_STEPS = [
  {
    index: '01',
    title: 'Site Understanding',
    summary:
      'Evaluating solar trajectory, wind direction, perimeter noise edges, drainage slopes, and contextual street heights.',
    drawingNote: 'Boundary datum, sun arc & wind vector study',
    image: GENERATED_MEDIA.architectureMasterplan,
    imageAlt: 'Aerial masterplan view illustrating site circulation and open-space corridors',
  },
  {
    index: '02',
    title: 'Initial Concept',
    summary:
      'Distilling client brief and site forces into a singular spatial idea — courtyard void, linear spine, or cantilevered horizon.',
    drawingNote: 'Primary parti diagram & section threshold',
    image: GENERATED_MEDIA.studioModel,
    imageAlt: 'Hand-built plaster and basswood massing model on studio desk',
  },
  {
    index: '03',
    title: 'Spatial Organization',
    summary:
      'Zoning public living/work volumes, quiet private wings, vertical cores, and sheltered outdoor courts.',
    drawingNote: 'Adjacency matrix & circulation spine',
    image: GENERATED_MEDIA.architectureCourtyard,
    imageAlt: 'Concrete courtyard residence balancing interior lounge and planted outdoor court',
  },
  {
    index: '04',
    title: 'Massing Development',
    summary:
      'Carving roof overhangs, upper terrace setbacks, and double-height light wells to balance solid thermal mass with transparency.',
    drawingNote: 'Physical scale massing & shadow study',
    image: GENERATED_MEDIA.archMassingModel,
    imageAlt: 'Layered white plaster and basswood volumetric architectural massing model testing courtyard cutouts',
  },
  {
    index: '05',
    title: 'Architectural Refinement',
    summary:
      'Calibrating window proportions, structural bay intervals, ceiling heights, and threshold transitions.',
    drawingNote: 'Orthographic plan & cross-section alignment',
    image: GENERATED_MEDIA.projectTwilightMasonry,
    imageAlt: 'Refined stone and cantilevered architecture at dusk with calibrated horizontal facade proportions',
  },
  {
    index: '06',
    title: 'Material & Facade Development',
    summary:
      'Developing precast spandrel bands, vertical solar louvres, tie-rod patterns, and recessed glazing channels.',
    drawingNote: '1:20 elevation bay & shading detail',
    image: GENERATED_MEDIA.envBoardConcrete,
    imageAlt: 'Board-formed architectural concrete exterior wall showing disciplined formwork grain and tie-cone datum',
  },
  {
    index: '07',
    title: 'Final Design Presentation',
    summary:
      'Synthesizing coordinated drawings, physical models, material boards, and photorealistic architectural studies for tender.',
    drawingNote: 'Complete design monograph & tender package',
    image: GENERATED_MEDIA.aboutFacadeCraft,
    imageAlt: 'Completed cantilevered concrete corner, black steel mullion glazing, and stepped stone plinth',
  },
];

export function ConceptToArchitectureSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewKind, setViewKind] = useState('render');
  const current = DEVELOPMENT_STEPS[activeIndex];

  return (
    <section
      aria-label="From Concept to Architecture"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                From Concept To Architecture
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Seven stages of spatial</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                design development.
              </RevealLine>
            </h2>
          </div>

          {/* Toggle between Rendered Study & Conceptual Diagram */}
          <div
            role="group"
            aria-label="Select presentation view"
            className="inline-flex border border-[#231F1B]/18 bg-[#FAF8F4] p-0.5 self-start lg:self-end"
          >
            <button
              type="button"
              aria-pressed={viewKind === 'render'}
              onClick={() => setViewKind('render')}
              className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                viewKind === 'render' ? 'bg-[#231F1B] text-[#FAF8F4]' : 'text-[#524B43]'
              }`}
            >
              Spatial Study
            </button>
            <button
              type="button"
              aria-pressed={viewKind === 'diagram'}
              onClick={() => setViewKind('diagram')}
              className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                viewKind === 'diagram' ? 'bg-[#231F1B] text-[#FAF8F4]' : 'text-[#524B43]'
              }`}
            >
              Concept Linework
            </button>
          </div>
        </div>

        <DraftRule tone="light" />

        {/* 7-Stage Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2" role="tablist" aria-label="Concept to architecture stages">
          {DEVELOPMENT_STEPS.map((step, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={step.index}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`text-left border p-3 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                    : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                }`}
              >
                <span className={`block font-mono text-[10.5px] ${active ? 'text-[#C69E73]' : 'text-[#8C6B4A]'}`}>
                  {step.index}
                </span>
                <span className="block text-xs font-medium mt-1 leading-snug">{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Synchronized Visual & Narrative Split */}
        <motion.div
          key={`${current.index}-${viewKind}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#231F1B]/14 bg-[#FFFFFF] p-6 sm:p-10"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6B4A]">
              Stage {current.index} / 07
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#231F1B]">
              {current.title}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#524B43] leading-relaxed">
              {current.summary}
            </p>
            <p className="font-mono text-[11px] text-[#6E655B] border-t border-[#231F1B]/10 pt-3">
              Study Output: {current.drawingNote}
            </p>
          </div>

          <div className="lg:col-span-7 overflow-hidden border border-[#231F1B]/12 bg-[#FAF8F4]">
            {viewKind === 'render' ? (
              <img
                src={current.image}
                alt={current.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover natural-plate"
              />
            ) : (
              <div className="relative w-full aspect-[16/10] bg-[#F4F0E8]">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover blueprint-paper-plate opacity-50"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 800 500"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                >
                  <g stroke="rgba(35,31,27,0.45)" strokeWidth="1">
                    <line x1="120" y1="0" x2="120" y2="500" strokeDasharray="5 5" />
                    <line x1="400" y1="0" x2="400" y2="500" strokeDasharray="5 5" />
                    <line x1="680" y1="0" x2="680" y2="500" strokeDasharray="5 5" />
                    <line x1="0" y1="140" x2="800" y2="140" />
                    <line x1="0" y1="360" x2="800" y2="360" />
                  </g>
                  <text x="24" y="34" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="13">
                    CONCEPT DIAGRAM · STAGE {current.index} · {current.drawingNote.toUpperCase()}
                  </text>
                </svg>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
