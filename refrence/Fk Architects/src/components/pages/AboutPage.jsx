import { useEffect, useRef, useState } from "react";
import { aboutPage as d } from "../../data/site";
import { fkCompany, fkProjects } from "../../data/fkStudioData";
import Contact from "../Contact";
import Reveal from "../Reveal";
import Hero from "../Hero";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - start) / 1400);
        setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function AboutPage() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <Hero
        isPageHero
        dayImage="/assets/studio-interior.png"
        eyebrow={`FK ARCHITECTS // INTEGRATED STUDIO SINCE ${fkCompany.foundedYear}`}
        title="Design. Craft. Build."
        description={fkCompany.aboutLead}
        bandTitle="FK ARCHITECTS"
        bandKicker="ARCHITECTURE • INTERIOR DESIGN • TURNKEY CONSTRUCTION"
        scrollLabel="SCROLL TO EXPLORE STUDIO"
        ctaLabel="OUR PRACTICE"
        ctaTargetId="about-heritage"
      />

      <section id="about-heritage" className="ab-intro is-under-hero">
        <Reveal as="h2" className="page-title">
          About FK Architects.
        </Reveal>
        <div className="ab-intro-text">
          <Reveal as="p" className="muted">
            {d.intro[0]}
          </Reveal>
          <Reveal as="p" delay={120}>
            {d.intro[1]}
          </Reveal>
          <p className="ab-trusted">
            THREE INTEGRATED DIVISIONS &amp; STANDARDS <span aria-hidden="true">↳</span>
          </p>
          <div className="supersil-certs-grid" style={{ marginTop: 18 }}>
            {d.certifications.map((cert) => (
              <div key={cert.code} className="supersil-cert-card">
                <span className="supersil-cert-code">{cert.code}</span>
                <strong>{cert.title}</strong>
                <span>{cert.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-banner">
        <img
          src={d.banner}
          alt="FK Architects contemporary limestone and timber villa architecture"
        />
        <p>FK ARCHITECTS</p>
      </section>

      <section className="ab-awards">
        <h2>Selected portfolio across architecture, interiors &amp; build.</h2>
        <ul>
          {fkProjects.map((proj, i) => (
            <li key={proj.slug} className={open === i ? "is-open" : ""}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span className="ab-plus" aria-hidden="true" />
                <span className="ab-award-name">{proj.name}</span>
                <span className="ab-award-proj">{proj.location}</span>
                <span className="ab-award-year">{proj.year}</span>
              </button>
              <div className="ab-award-body">
                <div>
                  <p>{proj.desc}</p>
                  <img src={proj.image} alt={proj.name} loading="lazy" />
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="ab-stats">
          {d.stats.map((s) => (
            <div key={s.label}>
              <p className="ab-stat-label">{s.label}</p>
              <p className="ab-stat-value">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="ab-team">
        <div className="ab-team-text">
          <div className="ab-team-sticky">
            <p className="label">STUDIO OFFICE &amp; DESIGN–BUILD DESKS</p>
            <h2>{fkCompany.legalName}</h2>
            <p className="ab-address">
              <strong>Studio Office:</strong> {fkCompany.studioOffice}
              <br />
              Tel: {fkCompany.studioTel} • Email: {fkCompany.email}
            </p>
            <p className="ab-address" style={{ marginTop: 12 }}>
              <strong>{fkCompany.designDeskTitle}:</strong> {fkCompany.designDeskDetail}
              <br />
              Email: {fkCompany.designDeskEmail}
            </p>
            <p className="ab-address" style={{ marginTop: 12 }}>
              <strong>{fkCompany.buildDeskTitle}:</strong> {fkCompany.buildDeskDetail}
              <br />
              Email: {fkCompany.buildDeskEmail}
            </p>
            <p className="muted" style={{ marginTop: 16 }}>
              <strong>Active Regions ({fkCompany.cities.length} Cities):</strong>{" "}
              {fkCompany.cities.join(" · ")}
            </p>
          </div>
        </div>
        <div className="ab-team-grid">
          {d.applications.slice(0, 6).map((app, idx) => (
            <figure key={app.name}>
              <img
                src={fkProjects[idx % fkProjects.length].image}
                alt={app.name}
                loading="lazy"
              />
              <figcaption>
                <p>
                  {app.code} — {app.name}
                </p>
                <p className="muted">{app.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="ab-closing">
        {d.closing.map((src) => (
          <img
            key={src}
            src={src}
            alt="FK Architects studio interior and structural construction craft"
            loading="lazy"
          />
        ))}
      </section>

      <Contact />
    </>
  );
}
