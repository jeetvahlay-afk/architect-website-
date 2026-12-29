import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, Minus, Phone, Plus, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studio.js';
import '../styles/divisions.css';

const EASE = [0.22, 1, 0.36, 1];

const FAQ_CATEGORIES = [
  'All',
  'Architecture',
  'Construction',
  'Interiors',
  'Process & Pricing',
];

const FAQ_ITEMS = [
  {
    num: '01',
    category: 'Architecture',
    question: 'Do you handle Architecture, Interior Design, and Construction under one contract?',
    answer:
      'Yes. You can engage JP build_tech for integrated Design + Build turnkey delivery under a single contract, or commission Architecture, Structural Engineering, or Interior Design as standalone scopes.',
  },
  {
    num: '02',
    category: 'Process & Pricing',
    question: 'How do you structure project pricing and billing?',
    answer:
      'Every project begins with a transparent, line-item Bill of Quantities (BOQ) and milestone schedule. Payments are tied to verified site stages—such as plinth, slab pours, masonry, services, and finishing—with zero hidden escalations.',
  },
  {
    num: '03',
    category: 'Architecture',
    question: 'Will we see 3D views and material palettes before construction starts?',
    answer:
      'Yes. Before excavation or civil work begins, we deliver coordinated 3D massing, daylight studies, working drawings, and physical material boards (stone, timber, laminates, and lighting) at our Anand studio.',
  },
  {
    num: '04',
    category: 'Construction',
    question: 'What quality checks happen during RCC and structural construction?',
    answer:
      'Our site engineers run mandatory QA hold-point inspections before every concrete pour—checking rebar spacing, cover blocks, shuttering plumb, slump/cube strength, waterproofing ponding tests, and MEP pressure tests.',
  },
  {
    num: '05',
    category: 'Construction',
    question: 'How long does a typical custom bungalow or commercial build take?',
    answer:
      'Design and working-drawing coordination typically takes 4–8 weeks. Turnkey construction for a custom residence generally spans 10–16 months depending on built-up area, basement scope, and bespoke interior finishes.',
  },
  {
    num: '06',
    category: 'Architecture',
    question: 'Do you incorporate Vastu and passive climate design?',
    answer:
      'Yes. We balance Vastu orientation with Gujarat’s solar and wind logic—using deep overhangs, cross-ventilating courtyards, and thermal massing so spaces stay naturally cooler without compromising modern proportions.',
  },
  {
    num: '07',
    category: 'Interiors',
    question: 'Are custom furniture, false ceilings, and lighting included in turnkey interiors?',
    answer:
      'Yes. Our interior scope covers space planning, custom modular and veneer joinery, stone/tile work, acoustic/gypsum ceilings, concealed electrical & HVAC coordination, and layered 2700K architectural lighting.',
  },
  {
    num: '08',
    category: 'Process & Pricing',
    question: 'Which locations does JP build_tech serve?',
    answer:
      'Our studio is based at Ganesh Chowkdi, Anand, Gujarat, and we deliver residential, township, and commercial projects across Anand, Vidyanagar, Nadiad, Vadodara, and nearby regions in Gujarat.',
  },
];

const FAQ_STATS = [
  { value: '8', label: 'Direct Answers' },
  { value: '4', label: 'Practice Scopes' },
  { value: '1', label: 'Single Contract' },
];

/**
 * Architectural FAQ page matching the redesigned AboutPage language:
 * hairline ledger metrics, sliding underline rail, dark sticky-rail accordion,
 * and rising elevation closing matrix.
 */
export function FaqPage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [openNum, setOpenNum] = useState('01');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  const toggleItem = (num) => {
    setOpenNum((prev) => (prev === num ? '' : num));
  };

  return (
    <div className="korda">
      {/* 1. Editorial Hero + Hairline Index Metrics */}
      <section className="div-hero-light faq-hero-section" aria-label="Frequently Asked Questions">
        <div className="div-inner">
          <div className="faq-hero-layout">
            <div className="faq-hero-main">
              <div className="about-page-title-mask">
                <motion.h1
                  className="div-hero-h1"
                  style={{ marginTop: 0 }}
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, ease: EASE }}
                >
                  Questions, Answered.
                </motion.h1>
              </div>

              <motion.p
                className="about-story-lead"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              >
                Direct answers on turnkey construction, architectural design, interior
                execution, timelines, and transparent BOQ billing.
              </motion.p>

              <label className="faq-search-field">
                <Search size={16} strokeWidth={1.9} aria-hidden="true" />
                <input
                  id="faq-search"
                  name="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pricing, timelines, Vastu, RCC QA..."
                  aria-label="Search frequently asked questions"
                />
              </label>
            </div>

            <div className="faq-metric-ledger" aria-label="FAQ overview">
              {FAQ_STATS.map((stat) => (
                <div key={stat.label} className="faq-metric-cell">
                  <span className="faq-metric-value">{stat.value}</span>
                  <span className="faq-metric-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sliding Underline Category Rail */}
          <div className="faq-tab-rail" role="tablist" aria-label="FAQ categories">
            <div className="faq-tab-list">
              {FAQ_CATEGORIES.map((category) => {
                const active = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`faq-tab-btn${active ? ' is-active' : ''}`}
                    onClick={() => {
                      setActiveCategory(category);
                      const firstMatch =
                        category === 'All'
                          ? FAQ_ITEMS[0]
                          : FAQ_ITEMS.find((i) => i.category === category);
                      if (firstMatch) setOpenNum(firstMatch.num);
                    }}
                  >
                    <span>{category}</span>
                    {active && (
                      <motion.span
                        layoutId="faqActiveRule"
                        className="faq-tab-indicator"
                        transition={{ duration: 0.3, ease: EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="faq-tab-count">
              {filteredFaqs.length} {filteredFaqs.length === 1 ? 'result' : 'results'}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Dark Accordion + Sticky Studio Desk Rail */}
      <section className="div-section is-dark faq-dark-band" aria-label="FAQ list">
        <div className="div-inner">
          <div className="faq-body-split">
            <div className="faq-list">
              {filteredFaqs.length === 0 ? (
                <div className="faq-empty-state">
                  <p>No questions match &ldquo;{query.trim()}&rdquo;.</p>
                  <button
                    type="button"
                    className="faq-reset-btn"
                    onClick={() => {
                      setQuery('');
                      setActiveCategory('All');
                    }}
                  >
                    Show all questions
                  </button>
                </div>
              ) : (
                filteredFaqs.map((item) => {
                  const isOpen = openNum === item.num;
                  return (
                    <article
                      key={item.num}
                      className={`faq-item${isOpen ? ' is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(item.num)}
                      >
                        <span className="faq-q-wrap">
                          <span className="faq-question">{item.question}</span>
                          <span className="faq-cat">{item.category}</span>
                        </span>
                        <span className="faq-icon" aria-hidden="true">
                          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="answer"
                            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE }}
                            className="faq-answer-clip"
                          >
                            <p className="faq-answer">{item.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  );
                })
              )}
            </div>

            <aside className="faq-desk-rail" aria-label="Direct studio contact">
              <h3>Still have a plot-specific question?</h3>
              <p>
                Speak directly with our Anand studio team for scope review, timelines, or
                preliminary budget clarity.
              </p>
              <div className="faq-desk-links">
                <a href={`tel:${STUDIO_INFO.studioTel.replace(/\s+/g, '')}`}>
                  <Phone size={15} aria-hidden="true" />
                  <span>{STUDIO_INFO.studioTel}</span>
                </a>
                <a href={`mailto:${STUDIO_INFO.email}`}>
                  <Mail size={15} aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </div>
              <Link to="/contact" className="faq-desk-cta">
                <span>Ask Our Studio</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Seamless 2-Column Closing Elevation Matrix */}
      <section className="div-section" aria-label="Next steps">
        <div className="div-inner">
          <div className="faq-next-matrix">
            <Link to="/contact" className="about-value-cell faq-next-cell">
              <div className="about-value-cell-top">
                <h3>Book a Studio Visit</h3>
              </div>
              <p>
                Meet us at Ganesh Chowkdi, Anand to review drawings, BOQs, and material
                boards in person.
              </p>
              <span className="faq-next-action">
                <span>Schedule consultation</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>

            <Link to="/projects" className="about-value-cell faq-next-cell">
              <div className="about-value-cell-top">
                <h3>Explore Built Works</h3>
              </div>
              <p>
                Browse completed residences, commercial facades, and turnkey interior
                projects across Gujarat.
              </p>
              <span className="faq-next-action">
                <span>View portfolio</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
