import { useRef } from "react";
import { Link } from "@tanstack/react-router";

export default function ProjectCard({ p }) {
  const vid = useRef(null);
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: p.slug }}
      className="pcard"
      onMouseEnter={() => vid.current?.play().catch(() => {})}
      onMouseLeave={() => vid.current?.pause()}
    >
      <div className="pcard-media">
        {p.video ? (
          <video ref={vid} src={p.video} muted loop playsInline autoPlay preload="metadata" />
        ) : (
          <img src={p.image} alt={p.name} loading="lazy" />
        )}
        {p.code && <span className="pcard-code-badge">{p.code}</span>}
        <span className="pcard-corner corner-tr" aria-hidden="true" />
        <span className="pcard-corner corner-bl" aria-hidden="true" />
        <div className="pcard-hover-overlay" aria-hidden="true">
          <span className="pcard-explore-btn">
            <span>VIEW PROJECT</span>
            <span className="pcard-arrow">↗</span>
          </span>
        </div>
      </div>
      <div className="pcard-caption">
        <div className="pcard-header-row">
          <span className="pcard-category">{p.location}</span>
          <span className="pcard-year">{p.year}</span>
        </div>
        <h3 className="pcard-title">{p.name}</h3>
        {p.subtitle && <p className="pcard-subline">{p.subtitle}</p>}
      </div>
    </Link>
  );
}
