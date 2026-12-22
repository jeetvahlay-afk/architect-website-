import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { allProjects, getProject } from "../../data/site";
import { useGlobal } from "../../context/GlobalContext";
import ProjectCard from "./ProjectCard";
import Reveal from "../Reveal";
import Hero from "../Hero";
import TechnicalDrawings from "../TechnicalDrawings";

function Missing({ what, to, label }) {
  return (
    <section className="page missing">
      <h1 className="page-title">{what} not found.</h1>
      <Link to={to} className="text-link">
        {label}
      </Link>
    </section>
  );
}

export default function ProjectDetail({ slug }) {
  const { setEnquirySystem } = useGlobal();
  const p = getProject(slug);
  if (!p) return <Missing what="Project" to="/projects" label="← ALL PROJECTS" />;

  const { prevProject, nextProject, moreProjects } = useMemo(() => {
    const currentIndex = allProjects.findIndex((item) => item.slug === slug);
    const total = allProjects.length;
    const prev = allProjects[(currentIndex - 1 + total) % total];
    const next = allProjects[(currentIndex + 1) % total];

    const related = p.more
      ? p.more.map(getProject).filter(Boolean)
      : allProjects.filter((item) => item.slug !== slug).slice(0, 3);

    return {
      prevProject: prev,
      nextProject: next,
      moreProjects:
        related.length > 0
          ? related
          : allProjects.filter((item) => item.slug !== slug).slice(0, 3),
    };
  }, [slug, p]);

  const primaryCategory =
    (p.categories && p.categories[0]) || "Architecture";
  const drawingSlug =
    primaryCategory === "Interior Design"
      ? "interior-design"
      : primaryCategory === "Construction"
        ? "construction"
        : "architecture";

  return (
    <article className="page-project-detail is-with-hero">
      <Hero
        key={p.slug}
        isPageHero
        dayImage={p.image}
        eyebrow={`FK ARCHITECTS // ${p.code} — ${primaryCategory.toUpperCase()}`}
        title={p.name}
        description={p.desc}
        bandTitle={(p.shortName || p.name).toUpperCase()}
        bandKicker={`${p.subtitle.toUpperCase()} // ${p.size.toUpperCase()}`}
        scrollLabel="SCROLL FOR BRIEF & SPECS"
        ctaLabel="VIEW PROJECT DETAILS"
        ctaTargetId="pd-details"
      />

      <div id="pd-details" className="pd-top-bar">
        <Link
          to="/projects"
          className="pd-back-btn"
          aria-label="Back to all projects"
        >
          <span className="pd-back-arrow" aria-hidden="true">
            ←
          </span>
          <span>ALL PROJECTS</span>
        </Link>

        <div className="pd-pager">
          <Link
            to="/projects/$slug"
            params={{ slug: prevProject.slug }}
            className="pd-pager-link"
            aria-label={`Previous project: ${prevProject.name}`}
          >
            <span>PREV</span>
          </Link>
          <span className="pd-pager-sep">/</span>
          <Link
            to="/projects/$slug"
            params={{ slug: nextProject.slug }}
            className="pd-pager-link"
            aria-label={`Next project: ${nextProject.name}`}
          >
            <span>NEXT</span>
          </Link>
        </div>
      </div>

      <div className="pd-editorial-grid">
        <aside className="pd-sticky-sidebar">
          <div className="pd-sidebar-inner">
            <div className="pd-meta-tag">
              <span className="pd-tag-label">
                {primaryCategory.toUpperCase()}
              </span>
              {p.year && <span className="pd-tag-year">{p.year}</span>}
            </div>

            <h2 className="pd-project-title">{p.name}</h2>

            {p.desc && <p className="pd-project-desc">{p.desc}</p>}

            <dl className="pd-specs">
              {p.specs &&
                p.specs.map((sp) => (
                  <div key={sp.label} className="pd-spec-item">
                    <dt>{sp.label.toUpperCase()}</dt>
                    <dd>{sp.value}</dd>
                  </div>
                ))}
            </dl>

            <div className="pd-cta-box">
              <Link
                to="/"
                hash="contact"
                className="pd-cta-link"
                onClick={() => setEnquirySystem(p.name)}
              >
                <span>DISCUSS A SIMILAR PROJECT</span>
                <span className="pd-cta-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </aside>

        <div className="pd-gallery-stream">
          <figure className="pd-stream-figure pd-hero-figure">
            <img
              src={p.image}
              alt={`${p.name} — architectural perspective`}
              loading="eager"
              decoding="async"
            />
          </figure>

          {p.sections &&
            p.sections.map((section, idx) => (
              <section
                key={section.heading + idx}
                className="pd-narrative-section"
              >
                <div className="pd-narrative-copy">
                  <span className="pd-narrative-eyebrow">
                    0{idx + 1} // PROJECT BRIEF
                  </span>
                  <h2 className="pd-narrative-heading">{section.heading}</h2>
                  <div className="pd-narrative-paragraphs">
                    {section.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="pd-narrative-gallery">
                  {section.images.map((imgSrc, imgIdx) => (
                    <figure
                      key={imgSrc + imgIdx}
                      className="pd-stream-figure"
                    >
                      <img
                        src={imgSrc}
                        alt={`${p.name} — view ${idx + 1}.${imgIdx + 1}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                  ))}
                </div>
              </section>
            ))}
        </div>
      </div>

      <TechnicalDrawings initialSlug={drawingSlug} compact />

      <section className="pd-continue-section">
        <div className="pd-continue-head">
          <p className="label">FK ARCHITECTS // RELATED WORK</p>
          <Reveal as="h2" className="pd-continue-title">
            Explore More Built Projects.
          </Reveal>
        </div>

        <div className="pd-continue-grid">
          {moreProjects.map((m, mIdx) => (
            <ProjectCard key={m.slug} p={m} index={mIdx} variant="standard" />
          ))}
        </div>
      </section>
    </article>
  );
}
