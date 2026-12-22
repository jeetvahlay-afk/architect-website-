import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  ESTIMATOR_DISCIPLINES,
  ESTIMATOR_FINISH_TIERS,
  ESTIMATOR_PROJECT_TYPES,
  ESTIMATOR_SITE_COMPLEXITIES,
  MAX_AREA_SQFT,
  MIN_AREA_SQFT,
  calculateScopeEstimate,
} from '../../lib/estimator.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function ScopeEstimator() {
  const navigate = useNavigate();
  const [discipline, setDiscipline] = useState('Turnkey');
  const [projectType, setProjectType] = useState('Private Residence');
  const [areaSqFt, setAreaSqFt] = useState(4800);
  const [finishTier, setFinishTier] = useState('Refined Bespoke');
  const [siteComplexity, setSiteComplexity] = useState('Level / Open');

  const estimate = useMemo(
    () =>
      calculateScopeEstimate({
        discipline,
        projectType,
        areaSqFt,
        finishTier,
        siteComplexity,
      }),
    [discipline, projectType, areaSqFt, finishTier, siteComplexity],
  );

  const handleSendToConsultation = () => {
    const params = new URLSearchParams({
      category: estimate.suggestedCategory,
      brief: estimate.consultationBrief,
    });
    navigate(`/contact?${params.toString()}`);
  };

  return (
    <section
      id="scope-estimator"
      aria-label="Indicative project scope and timeline estimator"
      className="scroll-mt-[68px] bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-t border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Programme Estimator
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] tracking-[-0.02em] text-[#231F1B]">
              <RevealLine>Model your indicative</RevealLine>
              <RevealLine delay={0.08} className="italic text-[#6E563E]">
                build timeline.
              </RevealLine>
            </h2>
          </div>
          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Configure scope parameters for a transparent phase sequence. Outputs are indicative planning ranges pending geotechnical and statutory review.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E655B]">
                01. Discipline
              </p>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Select discipline">
                {ESTIMATOR_DISCIPLINES.map((item) => {
                  const active = item === discipline;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDiscipline(item)}
                      className={`min-h-[44px] px-4 py-3 text-xs font-semibold border transition-colors text-left cursor-pointer sm:whitespace-nowrap ${
                        active
                          ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                          : 'bg-[#FFFFFF] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <label
                htmlFor="estimator-typology"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E655B]"
              >
                02. Typology
              </label>
              <select
                id="estimator-typology"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full min-h-[46px] border border-[#231F1B]/16 bg-[#FFFFFF] px-4 py-3 text-base sm:text-sm text-[#231F1B] focus:border-[#8C6B4A] focus:outline-none"
              >
                {ESTIMATOR_PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="estimator-area"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E655B]"
                >
                  03. Built-Up Area
                </label>
                <span className="font-mono text-sm text-[#231F1B] font-medium tabular-nums">
                  {estimate.clampedAreaSqFt.toLocaleString('en-US')} sq ft
                </span>
              </div>
              <input
                id="estimator-area"
                type="range"
                min={MIN_AREA_SQFT}
                max={MAX_AREA_SQFT}
                step={200}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="rk-slider"
              />
              <div className="flex justify-between font-mono text-[11px] text-[#6E655B] tabular-nums">
                <span>{MIN_AREA_SQFT.toLocaleString('en-US')} sq ft</span>
                <span>{MAX_AREA_SQFT.toLocaleString('en-US')} sq ft</span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E655B]">
                04. Finish Standard
              </p>
              <div className="flex flex-col gap-2" role="group" aria-label="Select finish standard">
                {ESTIMATOR_FINISH_TIERS.map((tier) => {
                  const active = tier === finishTier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFinishTier(tier)}
                      className={`px-4 py-3 text-xs font-medium border flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                          : 'bg-[#FFFFFF] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                      }`}
                    >
                      <span>{tier}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                        {active ? 'Selected' : 'Select'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E655B]">
                05. Site Condition
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="group" aria-label="Select site condition">
                {ESTIMATOR_SITE_COMPLEXITIES.map((site) => {
                  const active = site === siteComplexity;
                  return (
                    <button
                      key={site}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSiteComplexity(site)}
                      className={`min-h-[44px] px-3 py-2.5 text-xs font-medium border transition-colors cursor-pointer sm:whitespace-nowrap ${
                        active
                          ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                          : 'bg-[#FFFFFF] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                      }`}
                    >
                      {site}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Computed Schedule Output */}
          <div
            aria-live="polite"
            className="lg:col-span-7 border border-[#231F1B]/12 bg-[#FFFFFF] p-6 sm:p-10 space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#231F1B]/10 pb-6">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                  Indicative Delivery Window
                </p>
                <p
                  data-testid="estimator-total-weeks"
                  className="font-display text-5xl sm:text-6xl font-light text-[#231F1B] tabular-nums leading-none"
                >
                  {estimate.totalWeeksMin}–{estimate.totalWeeksMax} wks
                </p>
              </div>
              <p className="font-mono text-xs text-[#524B43] tabular-nums">
                Approx. {estimate.totalMonthsLabel}
              </p>
            </div>

            <div className="space-y-6">
              {estimate.phases.map((phase) => (
                <div key={phase.index} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#8C6B4A] tabular-nums">
                        {phase.index}
                      </span>
                      <h3 className="font-display text-2xl font-light text-[#231F1B]">
                        {phase.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#524B43] tabular-nums shrink-0">
                      {phase.weeksMin}–{phase.weeksMax} wks · {phase.sharePercent}%
                    </span>
                  </div>

                  <div className="h-[2px] w-full bg-[#231F1B]/10 overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: phase.sharePercent / 100 }}
                      transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                      className="h-full w-full bg-[#8C6B4A] origin-left"
                    />
                  </div>

                  <p className="text-xs text-[#6E655B]">
                    {phase.deliverables.join(' · ')}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#231F1B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#6E655B] max-w-sm leading-relaxed">
                Timeline ranges exclude statutory permit queues and specialist long-lead fabrication.
              </p>
              <button
                type="button"
                onClick={handleSendToConsultation}
                className="group inline-flex items-center justify-center gap-2.5 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Send Scope to Consultation
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
