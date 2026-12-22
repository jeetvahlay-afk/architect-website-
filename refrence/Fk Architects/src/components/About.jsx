import { about, aboutLeft, aboutRight } from "../data/websiteData";
import {
  fkSectors,
  fkAdvantages,
  fkCertifications,
  fkCompany,
} from "../data/fkStudioData";
import Reveal from "./Reveal";

function Column({ images, dir }) {
  const list = [...images, ...images];
  return (
    <div className={`about-col ${dir}`}>
      <div className="about-track">
        {list.map((src, i) => (
          <img key={i} src={src} alt="" loading="lazy" />
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" data-section className="about">
      <Column images={aboutLeft} dir="up" />
      <div className="about-text">
        <Reveal as="p" className="label">
          ABOUT FK ARCHITECTS // SINCE {fkCompany.foundedYear}
        </Reveal>
        {about.map((t, i) => (
          <Reveal as="h4" key={i} delay={i * 120}>
            {t}
          </Reveal>
        ))}

        <div className="supersil-certs-strip">
          <p className="label">THREE DIVISIONS &amp; STUDIO STANDARDS</p>
          <div className="supersil-certs-grid">
            {fkCertifications.map((cert) => (
              <div key={cert.code} className="supersil-cert-card">
                <span className="supersil-cert-code">{cert.code}</span>
                <strong>{cert.title}</strong>
                <span>{cert.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="supersil-why-wrap">
          <p className="label">12 REASONS CLIENTS CHOOSE FK ARCHITECTS</p>
          <div className="supersil-why-chips">
            {fkAdvantages.map((item) => (
              <span key={item} className="supersil-why-chip">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="supersil-apps-wrap">
          <p className="label">
            PROJECT SECTORS &amp; PRESENCE ({fkCompany.cities.length} CITIES)
          </p>
          <div className="supersil-apps-grid">
            {fkSectors.map((app) => (
              <div key={app.name} className="supersil-app-item">
                <span className="supersil-app-code">{app.code}</span>
                <strong>{app.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Column images={aboutRight} dir="down" />
    </section>
  );
}
