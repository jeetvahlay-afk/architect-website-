import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ChevronDown } from 'lucide-react';
import { CurtainMedia, EditorialReveal } from '../MotionPrimitives.jsx';
import { ResilientImage } from '../ResilientImage.jsx';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';

const NEXT_STEPS = [
  {
    index: '01',
    title: 'Server Brief Recording',
    description:
      'Your submitted brief is validated, sanitized against spam or control input, and assigned a unique RKA reference code immediately.',
  },
  {
    index: '02',
    title: 'Feasibility & Scope Review',
    description:
      'Once connected to verified studio notification channels in production, the team reviews site location, discipline fit, and stage readiness.',
  },
  {
    index: '03',
    title: 'Initial Discussion Scheduling',
    description:
      'Relevant projects progress to an initial conversation to confirm statutory scope, drawing requirements, and next steps.',
  },
];

const CONSULTATION_FAQS = [
  {
    question: 'What details help make an initial enquiry useful?',
    answer:
      'Include the city or site context, target discipline (Architecture, Construction, Interior Design, or Turnkey), current readiness stage, and a brief note on spatial goals or approximate footprint.',
  },
  {
    question: 'Can I enquire while a site is still in the planning or acquisition stage?',
    answer:
      'Yes. Early feasibility discussions are supported and can be selected directly under Current Project Stage in the consultation brief.',
  },
  {
    question: 'How do I share site photographs, survey files, or existing floor plans?',
    answer:
      'This intake validates structured JSON briefs cleanly without storing unauthenticated public file uploads. Save your generated RKA reference ID so drawings and photos can be shared directly once consultation correspondence begins.',
  },
  {
    question: 'Can one enquiry combine Architecture, Construction, and Interior Design?',
    answer:
      'Yes. Select Turnkey Project or note integrated scope inside the Project Requirements field — RK Architect coordinates across disciplines from one studio workflow.',
  },
];

export function ContactExpectationsAndFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      {/* Section 03 — What Happens Next */}
      <section className="py-16 lg:py-24 bg-[#EFEBE3] text-[#231F1B]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid lg:grid-cols-12 gap-6 items-end border-b border-[#231F1B]/15 pb-6">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
                Consultation Workflow
              </p>
              <h2 className="font-display text-3xl sm:text-5xl">What Happens After Submitting</h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-xs text-[#524B43]">
                Structured intake process without unverified SLA promises or hidden steps.
              </p>
            </div>
          </div>

          <ol className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {NEXT_STEPS.map((step, idx) => (
              <EditorialReveal key={step.index} delay={idx * 0.06}>
                <li className="border-t-2 border-[#231F1B] pt-5 space-y-2.5">
                  <span className="font-mono text-xs text-[#8C6B4A] tracking-[0.22em]">
                    STEP {step.index}
                  </span>
                  <h3 className="font-display text-2xl text-[#231F1B]">{step.title}</h3>
                  <p className="text-sm text-[#524B43] leading-relaxed">{step.description}</p>
                </li>
              </EditorialReveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 04 — Concise FAQ */}
      <section className="py-16 lg:py-24 bg-[#FAF8F4] text-[#231F1B]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
                Common Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl leading-tight">
                Preparing Your Project Brief
              </h2>
              <p className="text-sm text-[#524B43] leading-relaxed">
                Clarifications grounded strictly in currently supported studio intake procedures.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#231F1B]/15 border-y border-[#231F1B]/15">
              {CONSULTATION_FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="py-2">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-xl sm:text-2xl text-[#231F1B]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#8C6B4A] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm sm:text-base text-[#524B43] leading-relaxed max-w-3xl">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 05 — Dusk Monolith Visual Closing */}
      <section className="py-16 lg:py-24 bg-[#141210] text-[#FAF8F4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <EditorialReveal>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A482] font-semibold">
                  Archive & Studio Exploration
                </p>
                <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] text-[#FAF8F4]">
                  Prefer to review typological studies before submitting?
                </h2>
                <p className="text-sm sm:text-base text-[#FAF8F4]/72 leading-relaxed">
                  Browse completed conceptual studies in the Projects Archive or return directly to the
                  brief intake form above.
                </p>
              </EditorialReveal>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact#enquiry-desk"
                  className="inline-flex items-center gap-2 bg-[#FAF8F4] text-[#141210] hover:bg-[#C5A482] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                >
                  Open Brief Form
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 border border-white/25 text-[#FAF8F4] hover:border-[#C5A482] hover:text-[#C5A482] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                >
                  Browse Projects Archive
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CurtainMedia>
                <ResilientImage
                  src={GENERATED_MEDIA.contactDuskMonolith}
                  alt="Pierced masonry facade pavilion glowing warmly across gravel court and shallow reflecting pool at dusk"
                  containerClassName="aspect-[16/10]"
                  className="natural-plate w-full h-full object-cover"
                />
              </CurtainMedia>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
