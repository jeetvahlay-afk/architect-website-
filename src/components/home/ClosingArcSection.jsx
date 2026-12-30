import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContentStore } from '../../context/contentStore.js';
import { Reveal } from '../ui/Reveal.jsx';

const WHEEL_SLOTS = 16;
const ANGLE_STEP = 360 / WHEEL_SLOTS; // 22.5deg

/**
 * Closing CTA band above the footer featuring a true rotating circular arc of
 * project cards and a centered conversation CTA.
 */
export function ClosingArcSection() {
  const { projects } = useContentStore();

  const baseProjects = projects.slice(0, 8);
  if (!baseProjects.length) return null;

  // Populate 16 evenly spaced slots around 360° so only 4–5 unique cards show in the top arc.
  const wheelCards = Array.from({ length: WHEEL_SLOTS }, (_, idx) => ({
    project: baseProjects[idx % baseProjects.length],
    angle: idx * ANGLE_STEP - ANGLE_STEP / 2,
    isClone: idx >= baseProjects.length,
  }));

  return (
    <section className="closing-arc" aria-label="Start a conversation">
      {/* Rotating Circular Card Wheel */}
      <div className="closing-wheel-viewport">
        <div className="closing-wheel">
          {wheelCards.map(({ project, angle, isClone }, idx) => (
            <div
              key={`${project.slug}-${idx}`}
              className="closing-wheel-slot"
              style={{ '--slot-angle': `${angle}deg` }}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="closing-wheel-card"
                tabIndex={isClone ? -1 : undefined}
                aria-hidden={isClone ? 'true' : undefined}
                aria-label={isClone ? undefined : `View ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={isClone ? '' : `${project.name} — ${project.subtitle}`}
                  width={320}
                  height={320}
                  decoding="async"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Centered Conversation CTA */}
      <Reveal delay={80} className="closing-arc-cta">
        <span className="closing-arc-pill">Start a Conversation</span>
        <h2>
          Let&apos;s Build
          <br />
          Something Lasting
        </h2>
        <Link to="/contact" className="closing-arc-btn">
          <span>Get in Touch</span>
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
