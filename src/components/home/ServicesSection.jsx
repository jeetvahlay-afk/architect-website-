import { useReducedMotion } from 'framer-motion';
import { SERVICES } from '../../data/studio.js';
import { useStudio } from '../../context/studioContextStore.js';
import { Reveal } from '../ui/Reveal.jsx';

const DESKTOP_BREAKPOINT = 960;

/**
 * Expandable integrated practice services accordion (hover + click on desktop, tap on mobile).
 */
export function ServicesSection() {
  const { openService, setOpenService, toggleService } = useStudio();
  const shouldReduceMotion = useReducedMotion();

  const handleSelectService = (idx) => {
    toggleService(idx);
  };

  return (
    <section
      id="services"
      data-section
      className="services"
    >
      <div className="services-sticky">
        <div className="services-inner">
          <div className="services-head">
            <div>
              <h2 className="services-title">
                Architecture, Interiors &amp; Turnkey Delivery.
              </h2>
            </div>
          </div>

          <ul className="service-list">
            {SERVICES.map((service, idx) => {
              const isOpen = openService === idx;
              return (
                <Reveal
                  as="li"
                  key={service.title}
                  className={`service ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="service-head"
                    onMouseEnter={() => {
                      if (window.innerWidth > DESKTOP_BREAKPOINT && !shouldReduceMotion) {
                        setOpenService(idx);
                      }
                    }}
                    onClick={() => handleSelectService(idx)}
                    aria-expanded={isOpen}
                  >
                    <h3>{service.title}</h3>
                    <span className="plus" aria-hidden="true" />
                  </button>

                  <div className="service-body">
                    <div className="service-body-inner">
                      <div>
                        <p className="service-desc">{service.desc}</p>
                      </div>
                      <img
                        src={service.image}
                        alt={service.title}
                        width={300}
                        height={224}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
