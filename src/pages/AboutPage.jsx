import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects.js';
import { CONTACT_CONTENT, STUDIO_INFO } from '../data/studio.js';
import '../styles/divisions.css';

const EASE = [0.22, 1, 0.36, 1];

const DISCIPLINES = [
  {
    num: '01',
    id: 'construction',
    label: 'Turnkey Construction',
    to: '/construction',
    tags: ['RCC & Steel', 'Site QA', 'Single Contract'],
    summary:
      'In-house RCC & steel framing, fair-face concrete, waterproofing QA, and single-point handover.',
    image: '/assets/construction-slab-pour.webp',
  },
  {
    num: '02',
    id: 'architecture',
    label: 'Architecture',
    to: '/architecture',
    tags: ['Masterplanning', 'Passive Climate', 'BIM Sets'],
    summary:
      'Site-responsive planning, passive climate logic, 3D massing, and clash-free working drawings.',
    image: '/assets/architecture-residence.webp',
  },
  {
    num: '03',
    id: 'interiors',
    label: 'Interior Design',
    to: '/interior-design',
    tags: ['Custom Joinery', 'Natural Stone', '2700K Light'],
    summary:
      'Custom timber joinery, natural stone palettes, acoustic ceilings, and layered 2700K lighting.',
    image:
      '/assets/ext/photo-1616137422495-1e9e46e2aa77.webp',
  },
];

const PHILOSOPHY_PILLARS = [
  {
    label: 'Vision',
    title: 'Architecture built as one continuous craft.',
    detail:
      'To redefine contemporary Indian residential and commercial environments by unifying architectural thinking, interior materiality, and civil engineering under one studio roof.',
  },
  {
    label: 'Mission',
    title: 'Zero gap between drawing board and job site.',
    detail:
      'To deliver climate-responsive, structurally honest, and finely detailed spaces with transparent BOQs, disciplined QA hold points, and single-point handover.',
  },
];

const JOURNEY_MILESTONES = [
  {
    year: '2014',
    title: 'Studio Founded in Anand',
    highlight: 'Architectural Practice',
    detail:
      'Established JP build_tech as an independent design studio focused on courtyard residences and climate-responsive spatial planning across Gujarat.',
  },
  {
    year: '2017',
    title: 'BIM & 3D Visualization Cell',
    highlight: 'Clash-Free Documentation',
    detail:
      'Integrated full-scope BIM modeling and photorealistic daylight simulation so structural, MEP, and interior millwork sets align before excavation.',
  },
  {
    year: '2020',
    title: 'In-House Turnkey Construction',
    highlight: 'Design–Build Model',
    detail:
      'Expanded into dedicated RCC, structural steel, and site QA supervision, giving clients a single contract from initial massing to final keys.',
  },
  {
    year: '2023',
    title: 'Expanded Residential & Interior Portfolio',
    highlight: 'Anand, Gujarat',
    detail:
      'Delivered custom bungalows, row-house societies, commercial elevations, and turnkey interiors across Anand and surrounding communities.',
  },
  {
    year: '2025',
    title: 'Ganesh Chowkdi Studio & Craft Lab',
    highlight: 'Integrated Material Library',
    detail:
      'Inaugurated our consolidated Anand studio at Devshikhar Commercial Complex featuring a live travertine, timber joinery, and 2700K architectural lighting mock-up lab.',
  },
];

const CORE_VALUES = [
  {
    num: '01',
    title: 'Precision',
    detail: 'Millimeter joinery tolerances, laser-plumbed RCC frames, and coordinated 1:5 construction details.',
  },
  {
    num: '02',
    title: 'Accountability',
    detail: 'One integrated team owns budget, milestone schedule, structural QA, and final handover.',
  },
  {
    num: '03',
    title: 'Material Honesty',
    detail: 'Natural stone, quarter-sawn timber, and fair-face concrete detailed to age gracefully without masking.',
  },
  {
    num: '04',
    title: 'Climate Logic',
    detail: 'Solar orientation, deep overhangs, and cross-ventilating courtyards engineered for Indian summers.',
  },
  {
    num: '05',
    title: 'Collaboration',
    detail: 'Architects, interior designers, structural engineers, and site supervisors working at one table.',
  },
  {
    num: '06',
    title: 'Enduring Craft',
    detail: 'Restraint over fleeting trends — spaces proportioned to stay relevant across decades.',
  },
];

const FACTS = [
  { target: STUDIO_INFO.foundedYear, label: 'Founded' },
  { target: PROJECTS.length, label: 'Featured Works' },
  { target: 3, label: 'Disciplines' },
  { target: 1, label: 'Single Contract' },
];

const STUDIO_PROCESS = [
  {
    step: '01',
    title: 'Site & Brief',
    detail: 'Plot survey, Vastu & solar orientation, budget range, and spatial program alignment.',
    deliverables: ['Plot Survey', 'Vastu Study', 'Budget Baseline'],
    image: '/assets/arch-phase-01-site.webp',
  },
  {
    step: '02',
    title: '3D & BIM',
    detail: 'Massing studies, structural + MEP clash resolution, and photorealistic daylight renders.',
    deliverables: ['3D Massing', 'Clash-Free BIM', 'Material Boards'],
    image: '/assets/arch-phase-04-bim.webp',
  },
  {
    step: '03',
    title: 'Structural QA',
    detail: 'Mandatory rebar, concrete cube, waterproofing, and plumb hold-point checks on site.',
    deliverables: ['Rebar Sign-Off', 'Cube Strength', 'Waterproof Test'],
    image: '/assets/construction-rebar-cage.webp',
  },
  {
    step: '04',
    title: 'Turnkey Handover',
    detail: 'Bespoke timber joinery, 2700K lighting commissioning, snag sign-off, and key handover.',
    deliverables: ['Joinery Install', 'Lighting Tune', 'Final Keys'],
    image: '/assets/about-turnkey-handover.jpg',
  },
];

const MATERIAL_LAB = [
  {
    title: 'Fair-Face RCC & Lime Plaster',
    note: 'Breathable mineral surfaces & crisp board-formed concrete.',
    image: '/assets/mat-lime-plaster.webp',
  },
  {
    title: 'Natural Travertine Stone',
    note: 'Honed sedimentary slabs detailed with flush shadow gaps.',
    image: '/assets/mat-travertine.webp',
  },
  {
    title: 'Quarter-Sawn Burma Teak',
    note: 'Precision CNC & hand-rubbed joinery built to age warmly.',
    image: '/assets/mat-burma-teak.webp',
  },
  {
    title: 'Bronze Steel & 2700K Lighting',
    note: 'Slim anodized profiles paired with glare-free architectural light.',
    image: '/assets/mat-bronze-steel.webp',
  },
];

function CountUpNumber({ target, shouldReduceMotion }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion || !inView) return;
    let rafId = 0;
    const duration = 850;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target, shouldReduceMotion]);

  return <span ref={ref}>{value}</span>;
}

/**
 * Minimal, high-craft About / Studio page: Our Story, Three Disciplines, and Studio Presence.
 */
export function AboutPage() {
  const shouldReduceMotion = useReducedMotion();
  const plateRef = useRef(null);
  const deliverTrackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [processIndex, setProcessIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: plateRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: deliverProgress } = useScroll({
    target: deliverTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(deliverProgress, 'change', (latest) => {
    const nextIdx = Math.min(
      STUDIO_PROCESS.length - 1,
      Math.max(0, Math.floor(latest * STUDIO_PROCESS.length))
    );
    setProcessIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1.07, 1]
  );
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['-3%', '3%']
  );

  const activeMilestone = JOURNEY_MILESTONES[journeyIndex];
  const activeProcess = STUDIO_PROCESS[processIndex];

  return (
    <div className="korda">
      {/* 1. Our Story */}
      <section className="div-hero-light" aria-label="Our Story">
        <div className="div-inner">
          <div className="about-story-grid">
            <div>
              <div className="about-page-title-mask">
                <motion.h1
                  className="div-hero-h1"
                  style={{ marginTop: 0 }}
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, ease: EASE }}
                >
                  Our Story.
                </motion.h1>
              </div>

              <motion.p
                className="about-story-lead"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
              >
                {STUDIO_INFO.aboutLead}
              </motion.p>

              <motion.p
                className="about-story-body"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
              >
                {STUDIO_INFO.aboutBody}
              </motion.p>

              <div className="about-simple-facts">
                {FACTS.map((fact) => (
                  <div key={fact.label}>
                    <p className="about-fact-num">
                      <CountUpNumber
                        target={fact.target}
                        shouldReduceMotion={Boolean(shouldReduceMotion)}
                      />
                    </p>
                    <p className="about-fact-label">{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div ref={plateRef} className="about-story-plate">
              <motion.img
                src="/assets/ext/photo-1631679706909-1844bbd07221.webp"
                alt="JP build_tech studio interior space with arched limestone threshold"
                style={{ scale: imageScale, y: imageY }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Philosophy: Vision & Mission */}
      <section className="div-section is-tinted" aria-label="Our Philosophy">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Our Philosophy.</h2>
            </div>
          </div>

          <div className="about-philosophy-grid">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.label}
                className="about-philosophy-card"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: EASE,
                }}
              >
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Journey: Interactive Milestone Timeline */}
      <section className="div-section is-dark" aria-label="Our Journey">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Our Journey.</h2>
            </div>
          </div>

          <div className="about-journey-tabs" role="tablist" aria-label="Studio milestones">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isSelected = idx === journeyIndex;
              return (
                <button
                  key={milestone.year}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`about-journey-tab${isSelected ? ' is-active' : ''}`}
                  onClick={() => setJourneyIndex(idx)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="aboutJourneyBg"
                      className="about-journey-tab-bg"
                      transition={{ duration: 0.3, ease: EASE }}
                    />
                  )}
                  <span className="about-journey-year">{milestone.year}</span>
                </button>
              );
            })}
          </div>

          <div className="about-journey-stage" role="tabpanel">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={activeMilestone.year}
                className="about-journey-card"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE }}
              >
                <div className="about-journey-num">{activeMilestone.year}</div>
                <div className="about-journey-copy">
                  <h3>{activeMilestone.title}</h3>
                  <p>{activeMilestone.detail}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. Core Values — Seamless Architectural Elevation Ledger */}
      <section className="div-section" aria-label="Core Values">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Core Values.</h2>
            </div>
            <p className="div-subtitle">
              Six non-negotiable standards governing every drawing, structural joint, and finished room.
            </p>
          </div>

          <div className="about-values-matrix">
            {CORE_VALUES.map((val, idx) => (
              <motion.article
                key={val.num}
                className="about-value-cell"
                tabIndex={0}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                  ease: EASE,
                }}
              >
                <div className="about-value-cell-top">
                  <h3>{val.title}</h3>
                </div>
                <p>{val.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. Studio Process — Scroll-Driven Phase Track (Horizontal PC / Right Rail Mobile) */}
      <section
        ref={deliverTrackRef}
        className="about-deliver-scroll-track"
        aria-label="Studio Process"
      >
        <div className="about-deliver-sticky">
          <div className="div-inner">
            <div className="div-head">
              <div>
                <h2 className="div-title">How We Deliver.</h2>
              </div>
              <div className="about-process-nav">
                <span className="about-process-counter">
                  Step {processIndex + 1} of {STUDIO_PROCESS.length}
                </span>
                <span className="about-process-scroll-hint">Scroll to explore</span>
              </div>
            </div>

            {/* Desktop Horizontal Progress Rail */}
            <div className="about-track-wrap" aria-hidden="true">
              <div className="about-track-rail">
                <motion.div
                  className="about-track-fill"
                  style={{
                    transformOrigin: 'left center',
                    scaleX: shouldReduceMotion ? 1 : deliverProgress,
                  }}
                />
              </div>

              <div className="about-track-nodes">
                {STUDIO_PROCESS.map((item, idx) => {
                  const isActive = idx === processIndex;
                  const isDone = idx <= processIndex;
                  return (
                    <div
                      key={item.step}
                      className={`about-track-node${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                    >
                      <span className="about-track-dot" />
                      <span className="about-track-label">{item.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stage Card + Mobile Right-Side Vertical Progress Rail */}
            <div className="about-deliver-body-row">
              <div className="about-stage-card">
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={activeProcess.step}
                    className="about-stage-inner"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE }}
                  >
                    <div className="about-stage-media">
                      <img
                        src={activeProcess.image}
                        alt={activeProcess.title}
                        decoding="async"
                      />
                    </div>
                    <div className="about-stage-body">
                      <h3>{activeProcess.title}</h3>
                      <p>{activeProcess.detail}</p>
                      <div className="about-stage-tags">
                        {activeProcess.deliverables.map((tag) => (
                          <span key={tag} className="about-stage-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile Right-Side Vertical Progress Bar */}
              <div className="about-mobile-rail" aria-hidden="true">
                <div className="about-mobile-rail-line">
                  <motion.div
                    className="about-mobile-rail-fill"
                    style={{
                      transformOrigin: 'top center',
                      scaleY: shouldReduceMotion ? 1 : deliverProgress,
                    }}
                  />
                </div>
                <div className="about-mobile-rail-dots">
                  {STUDIO_PROCESS.map((item, idx) => {
                    const isActive = idx === processIndex;
                    const isDone = idx <= processIndex;
                    return (
                      <span
                        key={item.step}
                        className={`about-mobile-dot${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Three Disciplines. One Studio. — Dark Expanding Architectural Triptych */}
      <section className="div-section is-dark" aria-label="Three Disciplines">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Three Disciplines. One Studio.</h2>
            </div>
            <p className="div-subtitle">
              One integrated practice across civil engineering, architecture, and interior craft.
            </p>
          </div>

          <div className="about-triptych" role="list" aria-label="Studio disciplines">
            {DISCIPLINES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  role="listitem"
                  className={`about-triptych-panel${active ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  tabIndex={0}
                  aria-expanded={active}
                >
                  <img
                    src={item.image}
                    alt={item.label}
                    decoding="async"
                    className="about-triptych-img"
                  />
                  <div className="about-triptych-scrim" aria-hidden="true" />

                  <div className="about-triptych-content">
                    <div className="about-triptych-info">
                      <h3>{item.label}</h3>
                      <div className="about-triptych-expand">
                        <p>{item.summary}</p>
                        <div className="about-triptych-tags">
                          {item.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        <Link
                          to={item.to}
                          className="about-triptych-cta"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>Explore {item.label}</span>
                          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Ganesh Chowkdi Material & Craft Lab */}
      <section className="div-section" aria-label="Material and Craft Lab">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Material &amp; Craft Lab.</h2>
            </div>
          </div>

          <div className="about-materials-strip">
            {MATERIAL_LAB.map((mat) => (
              <article key={mat.title} className="about-material-card">
                <img src={mat.image} alt={mat.title} decoding="async" />
                <div className="about-material-scrim" aria-hidden="true" />
                <div className="about-material-meta">
                  <h3>{mat.title}</h3>
                  <p>{mat.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Studio & Presence */}
      <section className="div-section is-tinted" aria-label="Studio Location and Enquiry">
        <div className="div-inner">
          <div className="about-studio-band">
            <div className="about-studio-info">
              <span className="about-studio-eyebrow">
                <MapPin size={13} aria-hidden="true" />
                <span>Anand, Gujarat</span>
              </span>
              <h2 className="div-title" style={{ marginTop: 8 }}>Visit the Studio.</h2>
              <p className="about-studio-address">{STUDIO_INFO.studioOffice}</p>
              <a
                href={CONTACT_CONTENT.mapHref}
                target="_blank"
                rel="noreferrer"
                className="about-studio-map-link"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <div className="about-studio-actions">
              <div className="about-studio-contact-list">
                <a
                  href={`tel:${STUDIO_INFO.studioTel.replace(/\s+/g, '')}`}
                  className="about-desk-mail"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{STUDIO_INFO.studioTel}</span>
                </a>
                <a href={`mailto:${STUDIO_INFO.email}`} className="about-desk-mail">
                  <Mail size={15} aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </div>
              <Link to="/contact" className="div-btn-primary about-studio-cta">
                <span>Enquire With Studio</span>
                <ArrowUpRight size={14} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
