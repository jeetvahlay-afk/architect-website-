import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EXECUTION_HEADER, EXECUTION_STAGES } from '../../data/executionStages.js';

const STAGE_EASE = [0.22, 1, 0.36, 1];

/**
 * Interactive 7-stage Design To Execution progression paired with a sticky stage image plate.
 */
export function DesignToExecutionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = EXECUTION_STAGES[activeIndex] || EXECUTION_STAGES[0];

  return (
    <section
      id="execution"
      aria-label="Design to Execution Progression"
      className="exec-section"
    >
      <div className="exec-inner">
        <div className="exec-head">
          <div>
            <h2 className="exec-title">{EXECUTION_HEADER.title}</h2>
          </div>
          <p className="exec-subtitle">{EXECUTION_HEADER.subtitle}</p>
        </div>

        <div className="exec-rule" aria-hidden="true" />

        <div className="exec-grid">
          <div className="exec-list" role="tablist" aria-label="Execution stages">
            {EXECUTION_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`exec-item ${isActive ? 'is-active' : ''}`}
                >
                  <span className="exec-item-num">{stage.index}</span>
                  <div className="exec-item-body">
                    <h3 className="exec-item-title">{stage.title}</h3>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: STAGE_EASE }}
                        className="exec-item-summary"
                      >
                        {stage.summary}
                      </motion.p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="exec-plate-col">
            <div className="exec-stage-plate">
              <AnimatePresence initial={false} mode="wait">
                <motion.img
                  key={activeStage.index}
                  src={activeStage.image}
                  alt={activeStage.imageAlt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: STAGE_EASE }}
                  loading="lazy"
                  decoding="async"
                  className="exec-stage-img"
                />
              </AnimatePresence>
            </div>

            <div className="exec-plate-meta">
              <span className="exec-plate-stage">
                Stage {activeStage.index} / 07 · {activeStage.title}
              </span>
              <span className="exec-plate-artifact">{activeStage.artifact}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
