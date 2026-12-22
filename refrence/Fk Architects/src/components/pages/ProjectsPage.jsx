import { useState } from "react";
import { allProjects, projectFilters } from "../../data/site";
import ProjectCard from "./ProjectCard";
import Reveal from "../Reveal";
import Hero from "../Hero";
import TechnicalDrawings from "../TechnicalDrawings";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const list =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.categories.includes(filter));

  return (
    <>
      <Hero
        isPageHero
        dayImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&h=1080&q=85"
        eyebrow="FK ARCHITECTS // SELECTED PORTFOLIO"
        title="Built Works & Spaces."
        description="Residential villas, luxury interior environments, commercial hubs, and turnkey civil builds shaped by FK Architects."
        bandTitle="PROJECTS"
        bandKicker="ARCHITECTURE • INTERIOR DESIGN • TURNKEY CONSTRUCTION"
        scrollLabel="SCROLL TO BROWSE"
        ctaLabel="BROWSE PORTFOLIO"
        ctaTargetId="projects-catalogue"
      />

      <section id="projects-catalogue" className="page page-projects is-under-hero">
        <div className="page-head portfolio-compact-head">
          <div className="portfolio-head-top">
            <span className="portfolio-eyebrow">FK ARCHITECTS // PROJECT ARCHIVE</span>
            <span className="portfolio-count-tag">
              ({String(list.length).padStart(2, "0")} PROJECTS)
            </span>
          </div>
          <Reveal as="h2" className="page-title">
            Selected Works.
          </Reveal>
          <Reveal as="p" className="page-lede" delay={100}>
            Filter across Architecture, Interior Design, and Turnkey Construction commissions.
          </Reveal>
        </div>

        <div className="filters pill-filters">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              className={f === filter ? "is-active" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="pgrid">
          {list.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <TechnicalDrawings />
    </>
  );
}
