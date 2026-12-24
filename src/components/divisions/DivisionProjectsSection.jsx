import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/projects.js';
import { Reveal } from '../ui/Reveal.jsx';

/**
 * 3-column editorial project study grid matching the studio archive card rhythm.
 */
export function DivisionProjectsSection({
  category,
  eyebrow = 'FROM THE STUDIO',
  title = 'Selected projects.',
  surface = 'light',
}) {
  const filtered = PROJECTS.filter((p) => p.categories.includes(category)).slice(0, 3);

  return (
    <section
      className={`div-section ${surface === 'tinted' ? 'is-tinted' : ''}`}
      aria-label={`${category} selected projects`}
    >
      <div className="div-inner">
        <Reveal>
          <div className="div-projects-head">
            <p className="div-eyebrow">{eyebrow}</p>
            <h2 className="div-title">{title}</h2>
          </div>
        </Reveal>

        <div className="div-projects-grid">
          {filtered.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <Link
                to={`/projects/${project.slug}`}
                className="div-project-card"
                data-cursor-label="VIEW STUDY"
              >
                <div className="div-project-thumb">
                  <img
                    src={project.image}
                    alt={`${project.name} — ${project.subtitle}`}
                    loading="lazy"
                  />
                </div>
                <div className="div-project-bar">
                  <span>View More</span>
                  <ArrowUpRight size={13} strokeWidth={1.8} />
                </div>
                <div className="div-project-info">
                  <h3>{project.name}</h3>
                  <p className="div-project-meta">
                    {[project.subtitle, project.location].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
