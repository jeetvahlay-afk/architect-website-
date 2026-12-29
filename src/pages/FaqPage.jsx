import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/divisions.css';

const EASE = [0.22, 1, 0.36, 1];

const FAQ_ITEMS = [
  {
    id: 'one-contract',
    question: 'Do you handle Architecture, Interior Design, and Construction under one contract?',
    answer:
      'Yes. You can engage JP build_tech for integrated Design + Build turnkey delivery under a single contract, or commission Architecture, Structural Engineering, or Interior Design as standalone scopes.',
    image: '/assets/faq-integrated-studio.jpg',
    alt: 'Architectural studio table with massing model, drawings, and material samples',
  },
  {
    id: 'pricing-boq',
    question: 'How do you structure project pricing and billing?',
    answer:
      'Every project begins with a transparent, line-item Bill of Quantities (BOQ) and milestone schedule. Payments are tied to verified site stages—such as plinth, slab pours, masonry, services, and finishing—with zero hidden escalations.',
    image: '/assets/arch-phase-02-zoning.webp',
    alt: 'Architectural planning and zoning documentation',
  },
  {
    id: 'views-materials',
    question: 'Will we see 3D views and material palettes before construction starts?',
    answer:
      'Yes. Before excavation or civil work begins, we deliver coordinated 3D massing, daylight studies, working drawings, and physical material boards (stone, timber, laminates, and lighting) at our Anand studio.',
    image: '/assets/arch-phase-03-massing.webp',
    alt: 'Architectural massing and daylight study model',
  },
  {
    id: 'rcc-qa',
    question: 'What quality checks happen during RCC and structural construction?',
    answer:
      'Our site engineers run mandatory QA hold-point inspections before every concrete pour—checking rebar spacing, cover blocks, shuttering plumb, slump/cube strength, waterproofing ponding tests, and MEP pressure tests.',
    image: '/assets/construction-rebar-cage.webp',
    alt: 'Structural steel reinforcement cage inspection',
  },
  {
    id: 'timeline',
    question: 'How long does a typical custom bungalow or commercial build take?',
    answer:
      'Design and working-drawing coordination typically takes 4–8 weeks. Turnkey construction for a custom residence generally spans 10–16 months depending on built-up area, basement scope, and bespoke interior finishes.',
    image: '/assets/construction-slab-pour.webp',
    alt: 'Concrete slab pour at active construction site',
  },
  {
    id: 'vastu-climate',
    question: 'Do you incorporate Vastu and passive climate design?',
    answer:
      'Yes. We balance Vastu orientation with Gujarat’s solar and wind logic—using deep overhangs, cross-ventilating courtyards, and thermal massing so spaces stay naturally cooler without compromising modern proportions.',
    image: '/assets/architecture-residence.webp',
    alt: 'Climate-responsive contemporary residence elevation',
  },
  {
    id: 'interiors',
    question: 'Are custom furniture, false ceilings, and lighting included in turnkey interiors?',
    answer:
      'Yes. Our interior scope covers space planning, custom modular and veneer joinery, stone/tile work, acoustic/gypsum ceilings, concealed electrical & HVAC coordination, and layered 2700K architectural lighting.',
    image: '/assets/studio-interior.webp',
    alt: 'Warm bespoke interior space with custom lighting',
  },
  {
    id: 'locations',
    question: 'Which locations does JP build_tech serve?',
    answer:
      'Our studio is based at Ganesh Chowkdi, Anand, Gujarat, and we deliver residential, township, and commercial projects across Anand, Vidyanagar, Nadiad, Vadodara, and nearby regions in Gujarat.',
    image: '/assets/justdial/jd-15.webp',
    alt: 'Brick and glass corner bungalow built in Anand, Gujarat',
  },
];

/**
 * Clean white FAQ page with label-free accordion and sticky side project image.
 */
export function FaqPage() {
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const activeItem = FAQ_ITEMS.find((item) => item.id === openId) || FAQ_ITEMS[0];

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? prev : id));
  };

  return (
    <div className="korda faq-clean-page">
      <section className="div-section faq-white-band" aria-label="Frequently Asked Questions">
        <div className="div-inner">
          <h1 className="faq-page-title">FAQ</h1>

          <div className="faq-clean-split">
            <div className="faq-clean-list">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <article
                    key={item.id}
                    className={`faq-clean-item${isOpen ? ' is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-clean-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span className="faq-clean-question">{item.question}</span>
                      <span className="faq-clean-icon" aria-hidden="true">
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
                          transition={{ duration: 0.26, ease: EASE }}
                          className="faq-answer-clip"
                        >
                          <p className="faq-clean-answer">{item.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>

            <div className="faq-side-media">
              <div className="faq-side-frame">
                <AnimatePresence initial={false} mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.alt}
                    decoding="async"
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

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
