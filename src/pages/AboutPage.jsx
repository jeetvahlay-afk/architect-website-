import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studio.js';
import '../styles/divisions.css';

const EASE = [0.22, 1, 0.36, 1];

const DISCIPLINES = [
  {
    num: '01',
    id: 'architecture',
    label: 'Architecture',
    to: '/architecture',
    summary:
      'Site-responsive planning, passive climate logic, 3D massing, and clash-free working drawings.',
    image: '/assets/architecture-residence.jpg',
  },
  {
    num: '02',
    id: 'interiors',
    label: 'Interior Design',
    to: '/interior-design',
    summary:
      'Custom timber joinery, natural stone palettes, acoustic ceilings, and layered 2700K lighting.',
    image: '/assets/hero-ceiling-night.jpg',
  },
  {
    num: '03',
    id: 'construction',
    label: 'Turnkey Construction',
    to: '/construction',
    summary:
      'In-house RCC & steel framing, fair-face concrete, waterproofing QA, and single-point handover.',
    image: '/assets/construction-craft.jpg',
  },
];

const FACTS = [
  { target: STUDIO_INFO.foundedYear, label: 'Founded' },
  { target: STUDIO_INFO.cities.length, label: 'Cities' },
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
                src="/assets/studio-interior.png"
                alt="FK Architects studio interior space with arched limestone threshold"
                style={{ scale: imageScale, y: imageY }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Disciplines. One Studio. */}
      <section className="div-section is-dark" aria-label="Three Disciplines">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Three Disciplines. One Studio.</h2>
            </div>
            <p className="div-subtitle">
              Design and execution under one roof removes handoff gaps between drawing and site.
            </p>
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
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDiscipline.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE }}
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
            <div>
              <h2 className="div-title">Ahmedabad &amp; Beyond.</h2>
              <p className="about-studio-address">{STUDIO_INFO.studioOffice}</p>
              <p className="about-studio-cities">{STUDIO_INFO.cities.join(' · ')}</p>
            </div>

            <div className="about-studio-actions">
              <a href={`mailto:${STUDIO_INFO.email}`} className="about-desk-mail">
                <Mail size={15} aria-hidden="true" />
                <span>{STUDIO_INFO.email}</span>
              </a>
              <Link to="/#contact" className="div-btn-primary">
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
