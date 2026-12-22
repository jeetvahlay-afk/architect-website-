import { Link } from "@tanstack/react-router";
import { useGlobal } from "../context/GlobalContext";
import { services } from "../data/websiteData";
import Reveal from "./Reveal";

export default function Services() {
  const { openService, toggleService } = useGlobal();
  return (
    <section id="services" data-section className="services">
      <div className="services-inner">
        <p className="label">INTEGRATED PRACTICE</p>
        <ul className="service-list">
          {services.map((s, i) => {
            const open = openService === i;
            return (
              <Reveal as="li" key={s.title} className={`service ${open ? "is-open" : ""}`}>
                <button
                  className="service-head"
                  onClick={() => toggleService(i)}
                  aria-expanded={open}
                >
                  <h3>{s.title}</h3>
                  <span className="plus" aria-hidden="true" />
                </button>
                <div className="service-body">
                  <div className="service-body-inner">
                    <div>
                      <p className="service-desc">{s.desc}</p>
                      <div className="service-actions-row">
                        <p className="service-price">
                          <span>DISCIPLINE</span>
                          {s.price}
                        </p>
                        {s.routeTo && (
                          <Link to={s.routeTo} className="service-link-btn">
                            <span>{s.routeLabel}</span>
                            <span aria-hidden="true">↗</span>
                          </Link>
                        )}
                      </div>
                    </div>
                    <img src={s.image} alt={s.title} loading="lazy" />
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
