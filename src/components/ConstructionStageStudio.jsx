import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ConstructionScene3D } from './ConstructionScene3D.jsx';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from './MotionPrimitives.jsx';
import {
  CONSTRUCTION_STAGES,
  getStageSpec,
  stepStage,
} from '../lib/construction.js';

const STAGE_TO_ASSEMBLY = {
  1: 'foundation',
  2: 'frame',
  3: 'envelope',
  4: 'finish',
  5: 'all',
};

export function ConstructionStageStudio({ stageId, onStageChange }) {
  const [isExploded, setIsExploded] = useState(false);
  const [highlightAssembly, setHighlightAssembly] = useState(
    () => STAGE_TO_ASSEMBLY[stageId] ?? 'all',
  );
  const [showAnnotations, setShowAnnotations] = useState(true);

  const currentStage = getStageSpec(stageId);

  const handleSelectStage = (nextStageId) => {
    onStageChange(nextStageId);
    setHighlightAssembly(STAGE_TO_ASSEMBLY[nextStageId] ?? 'all');
  };

  return (
    <section
      id="construction-visualizer"
      data-cinema-hero="true"
      aria-label="Interactive 3D Building Assembly"
      className="scroll-mt-[68px] bg-[#0A0908] text-[#FAF8F4] py-20 sm:py-24 border-b border-[#FAF8F4]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
                02 · Interactive 3D Building Assembly
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-[#FAF8F4] leading-[1.02]">
              <RevealLine>Five-Stage Structural</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#D8B792]">
                Assembly Sequence
              </RevealLine>
            </h2>
          </div>

          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8E867B] lg:text-right">
            Orbit · Zoom · Pan · Explode · Select Stage 01–05 to Focus Layer
          </p>
        </div>

        <DraftRule tone="dark" />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          <div className="xl:col-span-8 flex flex-col min-h-[380px] sm:min-h-[500px] xl:min-h-[560px]">
            <ConstructionScene3D
              stageId={stageId}
              onStageChange={handleSelectStage}
              isExploded={isExploded}
              onExplodedChange={setIsExploded}
              highlightAssembly={highlightAssembly}
              onHighlightChange={setHighlightAssembly}
              showAnnotations={showAnnotations}
              onAnnotationsChange={setShowAnnotations}
              embedded
            />
          </div>

          <aside
            aria-live="polite"
            className="xl:col-span-4 border border-[#FAF8F4]/14 bg-[#11100E] p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#FAF8F4]/12 pb-3">
                <span className="font-mono text-xs text-[#FAF8F4] font-medium tabular-nums">
                  STAGE {currentStage.code} / 05
                </span>
                <span className="font-mono text-xs text-[#B8B0A4] tabular-nums">
                  {currentStage.completionPercent}% Assembly
                </span>
              </div>

              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                className="space-y-2"
              >
                <h3 className="font-display text-2xl sm:text-3xl font-light text-[#FAF8F4] leading-tight">
                  {currentStage.title}
                </h3>
                <p className="text-[13px] text-[#C9C1B5] leading-relaxed">
                  {currentStage.summary}
                </p>
              </motion.div>

              <div
                className="w-full h-[2px] bg-[#FAF8F4]/14 overflow-hidden"
                role="progressbar"
                aria-valuenow={currentStage.completionPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Illustrative construction sequence progress"
              >
                <motion.div
                  initial={false}
                  animate={{ scaleX: currentStage.completionPercent / 100 }}
                  transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                  className="h-full bg-[#C69E73] origin-left"
                />
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8E867B]">
                  Primary Structural Focus
                </p>
                <p className="text-[13px] font-medium text-[#FAF8F4]">
                  {currentStage.structuralFocus}
                </p>
              </div>

              <div className="space-y-1.5 pt-2.5 border-t border-[#FAF8F4]/12">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8E867B]">
                  Active Structural Elements
                </p>
                <ul className="space-y-1.5">
                  {currentStage.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[12.5px] text-[#C9C1B5] leading-snug">
                      <Check className="w-3.5 h-3.5 text-[#C69E73] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-[#FAF8F4]/12">
              <div className="grid grid-cols-5 gap-1" role="group" aria-label="Select stage and highlight structural layer">
                {CONSTRUCTION_STAGES.map((stage) => {
                  const isActive = stage.id === stageId;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectStage(stage.id)}
                      title={`${stage.code}. ${stage.shortLabel}`}
                      className={`relative min-h-[46px] py-2 px-1 flex flex-col items-center justify-center text-center font-mono transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#0A0908] font-semibold'
                          : 'bg-[#191714] text-[#B8B0A4] hover:text-[#FAF8F4]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="construction-stage-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-[#FAF8F4]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 block text-xs tabular-nums">{stage.code}</span>
                      <span className="relative z-10 hidden sm:block text-[9px] tracking-[0.04em] opacity-80 truncate">
                        {stage.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  disabled={stageId === 1}
                  onClick={() => handleSelectStage(stepStage(stageId, -1))}
                  className="inline-flex items-center gap-1.5 border border-[#FAF8F4]/22 px-3.5 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#191714] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={stageId === 5}
                  onClick={() => handleSelectStage(stepStage(stageId, 1))}
                  className="inline-flex items-center gap-1.5 bg-[#FAF8F4] hover:bg-[#C69E73] text-[#0A0908] px-3.5 py-2 text-xs font-semibold disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Next Stage
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <Link
                to="/contact?category=Construction%20Enquiry"
                className="block text-center border border-[#FAF8F4]/18 hover:border-[#C69E73] py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C69E73] transition-colors"
              >
                Request Structural Consultation
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
