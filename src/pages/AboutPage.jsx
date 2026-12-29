import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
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
    summary:
      'In-house RCC & steel framing, fair-face concrete, waterproofing QA, and single-point handover.',
    image: '/assets/construction-slab-pour.webp',
  },
  {
    num: '02',
    id: 'architecture',
    label: 'Architecture',
    to: '/architecture',
    summary:
      'Site-responsive planning, passive climate logic, 3D massing, and clash-free working drawings.',
    image: '/assets/architecture-residence.webp',
  },
  {
    num: '03',
    id: 'interiors',
    label: 'Interior Design',
    to: '/interior-design',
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [journeyIndex, setJourneyIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: plateRef,
    offset: ['start end', 'end start'],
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

  const activeDiscipline = DISCIPLINES[activeIndex];
  const activeMilestone = JOURNEY_MILESTONES[journeyIndex];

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

      {/* 4. Core Values */}
      <section className="div-section" aria-label="Core Values">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Core Values.</h2>
            </div>
          </div>

          <div className="about-values-grid">
            {CORE_VALUES.map((val, idx) => (
              <motion.article
                key={val.num}
                className="about-value-card"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: EASE,
                }}
              >
                <span className="about-value-num">{val.num}</span>
                <h3>{val.title}</h3>
                <p>{val.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Three Disciplines. One Studio. */}
      <section className="div-section is-dark" aria-label="Three Disciplines">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Three Disciplines. One Studio.</h2>
            </div>
          </div>

          <div className="about-discipline-split">
            <div className="about-discipline-list" role="tablist" aria-label="Studio disciplines">
              {DISCIPLINES.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`about-discipline-row ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="about-discipline-num">{item.num}</span>
                    <div className="about-discipline-text">
                      <h3>{item.label}</h3>
                      {active && <p>{item.summary}</p>}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="about-discipline-preview">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={activeDiscipline.id}
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE }}
                >
                  <div className="about-pillar-media">
                    <img
                      src={activeDiscipline.image}
                      alt={activeDiscipline.label}
                      loading="lazy"
                    />
                  </div>
                  <Link to={activeDiscipline.to} className="about-pillar-link">
                    <span>Explore {activeDiscipline.label}</span>
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Studio & Presence */}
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
