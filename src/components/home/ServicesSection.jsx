import { Link } from 'react-router-dom';
import { SERVICES } from '../../data/studio.js';
import { useStudio } from '../../context/studioContextStore.js';
import { Reveal } from '../ui/Reveal.jsx';

/**
 * Expandable integrated practice services accordion with unified section header.
 */
export function ServicesSection() {
  const { openService, toggleService } = useStudio();

  return (
    <section id="services" data-section className="services">
      <div className="services-inner">
        <div className="services-head">
          <div>
            <h2 className="services-title">
              Architecture, Interiors &amp; Turnkey Delivery.
            </h2>
          </div>
          <p className="services-subtitle">
            One accountable studio across concept design, bespoke interior fit-outs, and ground-up civil execution.
          </p>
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
                  onClick={() => toggleService(idx)}
                  aria-expanded={isOpen}
                >
                  <h3>{service.title}</h3>
                  <span className="plus" aria-hidden="true" />
                </button>

                <div className="service-body">
                  <div className="service-body-inner">
                    <div>
                      <p className="service-desc">{service.desc}</p>
                      <div className="service-actions-row">
                        <p className="service-price">
                          <span>DISCIPLINE</span>
                          {service.price}
                        </p>
                        {service.routeTo && (
                          <Link to={service.routeTo} className="service-link-btn">
                            <span>{service.routeLabel}</span>
                            <span aria-hidden="true">↗</span>
                          </Link>
                        )}
                      </div>
                    </div>
                    <img src={service.image} alt={service.title} loading="lazy" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
