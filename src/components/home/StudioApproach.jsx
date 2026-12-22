import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_STANDARDS } from '../../data/siteConfig.js';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const CLIENT_APPROACH_STEPS = [
  {
    index: '01',
    phase: 'Understanding Client Requirements',
    explanation:
      'Programme priorities, operational flow, budget boundaries, and long-term maintenance expectations are established in candid initial consultations.',
  },
  {
    index: '02',
    phase: 'Site & Contextual Assessment',
    explanation:
      'Topography, setbacks, solar path, access constraints, and adjoining street grain are studied before massing begins.',
  },
  {
    index: '03',
    phase: 'Concept Development',
    explanation:
      'Physical scale models, spatial diagrams, and preliminary structural bays test proportion and daylight honestly.',
  },
  {
    index: '04',
    phase: 'Design Coordination',
    explanation:
      'Architectural intent is aligned early with structural framing and MEP service routes to prevent late site compromises.',
  },
  {
    index: '05',
    phase: 'Technical Development',
    explanation:
      'Working drawings, material schedules, and tender documentation specify assemblies clearly for transparent pricing.',
  },
  {
    index: '06',
    phase: 'Construction Coordination',
    explanation:
      'Site visits, sample approvals, tolerance checks, and sequence governance safeguard drawing quality during execution.',
  },
  {
    index: '07',
    phase: 'Project Delivery',
    explanation:
      'Disciplined snagging walkthroughs, systems commissioning, and clean as-built documentation close every commission.',
  },
];

export function StudioApproach() {
  return (
    <section
      aria-label="Studio Approach and Working Methodology"
      className="bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-t border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                08 · Studio Approach
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>How we collaborate from</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                first brief to handover.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#231F1B] hover:text-[#8C6B4A] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
            >
              Read Full Studio Methodology
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        {/* Structured Ruled Methodology Table */}
        <div className="divide-y divide-[#231F1B]/12 border-b border-[#231F1B]/12">
          {CLIENT_APPROACH_STEPS.map((row, idx) => (
            <EditorialReveal
              key={row.index}
              delay={idx * 0.04}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 items-baseline"
            >
              <span className="md:col-span-1 font-mono text-xs text-[#8C6B4A] tabular-nums">
                {row.index}
              </span>
              <h3 className="md:col-span-4 font-display text-2xl font-normal text-[#231F1B]">
                {row.phase}
              </h3>
              <p className="md:col-span-7 text-sm text-[#524B43] leading-relaxed">
                {row.explanation}
              </p>
            </EditorialReveal>
          ))}
        </div>

        {/* Studio Standards Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
          {STUDIO_STANDARDS.map((item, idx) => (
            <EditorialReveal key={item.label} delay={idx * 0.05} className="space-y-1">
              <p className="font-display text-4xl sm:text-5xl font-light text-[#231F1B] tabular-nums">
                {item.value}
              </p>
              <p className="text-sm font-medium text-[#231F1B]">{item.label}</p>
              <p className="text-xs text-[#6E655B]">{item.note}</p>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
