import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { useGlobal } from "../context/GlobalContext";
import { projects as allSystems } from "../data/websiteData";

const featuredProjects = allSystems.slice(0, 8);

function Media({ p }) {
  return <img src={p.image} alt={p.name} loading="lazy" />;
}

export default function Projects() {
  const { activeProject, setActiveProject } = useGlobal();
  const wrap = useRef(null);
  const lastIdxRef = useRef(-1);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el || window.innerWidth < 810) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const prog = Math.min(1, Math.max(0, -r.top / total));
      const nextIdx = Math.min(
        featuredProjects.length - 1,
        Math.floor(prog * (featuredProjects.length - 0.01)),
      );
      if (nextIdx !== lastIdxRef.current) {
        lastIdxRef.current = nextIdx;
        setActiveProject(nextIdx);
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [setActiveProject]);

  return (
    <section id="projects" data-section className="projects" ref={wrap}>
      <div className="projects-sticky">
        <div className="projects-head">
          <p className="label">SELECTED PORTFOLIO</p>
          <h2>Built Works.</h2>
          <Link to="/projects" className="projects-all-link">
            <span>All {allSystems.length} Projects</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="projects-strip">
          {featuredProjects.map((p, i) => (
            <Link
              to="/projects/$slug"
              params={{ slug: p.slug }}
              key={p.slug}
              className={`project ${i === activeProject ? "is-active" : ""}`}
              onMouseEnter={() => setActiveProject(i)}
            >
              <div className="project-media">
                <Media p={p} />
                <span className="corner tr" />
                <span className="corner bl" />
              </div>
              <div className="project-info">
                <h3>{p.shortName || p.name}</h3>
                <p className="project-desc">{p.desc}</p>
                <p className="project-meta">
                  {p.year}
                  <span className="dot">•</span>
                  {p.location}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
