import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import { disciplines, type Discipline } from "@/data/disciplines";
import { getProject } from "@/data/site";
import ProjectCard from "./ProjectCard.jsx";

export default function DisciplinePage({ discipline }: { discipline: Discipline }) {
  const projects = discipline.projectSlugs
    .map(getProject)
    .filter((project) => project !== undefined);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("korda-video-ready"));
    }
  }, [discipline.slug]);

  return (
    <div className="discipline-page">
      <Hero
        key={discipline.slug}
        isPageHero
        dayImage={discipline.image}
        eyebrow={`FK ARCHITECTS // ${discipline.number} — PRACTICE DIVISION`}
        title={discipline.title}
        description={discipline.description}
        bandTitle={discipline.title.toUpperCase()}
        bandKicker={`${discipline.headline.toUpperCase()} // ${discipline.offerings.length} CORE CAPABILITIES`}
        scrollLabel="SCROLL TO EXPLORE"
        ctaLabel="EXPLORE CAPABILITIES"
        ctaTargetId="discipline-approach"
      />

      <nav className="discipline-nav" aria-label="FK Architects Divisions">
        {disciplines.map((item) => (
          <Link
            key={item.slug}
            to={item.to}
            aria-current={item.slug === discipline.slug ? "page" : undefined}
          >
            <span className="discipline-nav-num">{item.number}</span>
            <span>{item.title}</span>
          </Link>
        ))}
      </nav>

      <section id="discipline-approach" className="discipline-intro">
        <Reveal as="p" className="label">STUDIO METHODOLOGY</Reveal>
        <Reveal delay={90}>
          <h2>{discipline.headline}</h2>
          <p>{discipline.introduction}</p>
        </Reveal>
      </section>

      <section className="discipline-offerings">
        <div className="discipline-offerings-layout">
          <Reveal className="discipline-offerings-aside">
            <p className="label">SCOPE &amp; DELIVERABLES</p>
            <figure className="discipline-offerings-media">
              <div className="discipline-offerings-img-wrap">
                <img
                  src={discipline.gallery[0]?.image || discipline.image}
                  alt={discipline.gallery[0]?.alt || discipline.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                />
                <span className="discipline-offerings-badge">
                  {discipline.number} // {discipline.title.toUpperCase()}
                </span>
              </div>
              <figcaption>
                <strong>{discipline.gallery[0]?.title || discipline.title}</strong>
                <span>{discipline.headline}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="discipline-offerings-main">
            <Reveal as="h2" delay={80}>
              Precision-crafted from concept to handover.
            </Reveal>
            <div className="discipline-offerings-list">
              {discipline.offerings.map((offering, index) => (
                <Reveal as="article" key={offering.title} delay={index * 75}>
                  <span className="discipline-offering-idx">0{index + 1}</span>
                  <h3>{offering.title}</h3>
                  <p>{offering.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="discipline-gallery">
        <div className="discipline-section-head">
          <Reveal as="p" className="label">IN FOCUS</Reveal>
          <Reveal as="h2" delay={80}>{discipline.galleryTitle}</Reveal>
        </div>
        <div className="discipline-gallery-grid">
          {discipline.gallery.map((image, index) => (
            <Reveal as="figure" key={image.title} delay={index * 110}>
              <div>
                <img src={image.image} alt={image.alt} width={1536} height={1024} loading="lazy" />
              </div>
              <figcaption>
                <h3>{image.title}</h3>
                <p className="label">{image.caption}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="discipline-work">
        <div className="discipline-section-head">
          <Reveal as="p" className="label">SELECTED COMMISSIONS</Reveal>
          <Reveal as="h2" delay={80}>Featured projects in this division.</Reveal>
        </div>
        <div className="pgrid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} p={project} />
          ))}
        </div>
      </section>

      <section className="discipline-contact">
        <Reveal as="p" className="label">START A CONVERSATION</Reveal>
        <Reveal as="h2" delay={80}>Let&apos;s design and build your next space.</Reveal>
        <Button asChild variant="studio">
          <Link to="/" hash="contact">
            Book Consultation <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
