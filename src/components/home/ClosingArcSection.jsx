import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContentStore } from '../../context/contentStore.js';
import { STUDIO_INFO } from '../../data/studio.js';
import { Reveal } from '../ui/Reveal.jsx';

const WHEEL_SLOTS = 16;
const ANGLE_STEP = 360 / WHEEL_SLOTS; // 22.5deg

/**
 * Closing CTA band above the footer featuring a true rotating circular arc of
 * project cards and a unified SVG + 3D opening-mail studio contact envelope.
 */
export function ClosingArcSection() {
  const { projects } = useContentStore();
  const envelopeRef = useRef(null);
  const [isOpen, setIsOpen] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  );

  useEffect(() => {
    const el = envelopeRef.current;
    if (!el || isOpen) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isOpen]);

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
                  loading="lazy"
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

      {/* Unified Physical Opening-Mail Envelope */}
      <div
        ref={envelopeRef}
        className={`closing-env${isOpen ? ' is-open' : ''}`}
        aria-label="Studio contact details"
      >
        <div className="closing-env-stage">
          {/* Layer 1: Envelope Back Wall */}
          <svg
            className="closing-env-svg closing-env-svg--back"
            viewBox="0 0 640 260"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="0,42 640,42 622,260 18,260" fill="#080e46" />
            <polygon points="0,42 320,134 640,42 640,36 0,36" fill="#050932" />
          </svg>

          {/* Layer 2: Hinged 3D Top Flap */}
          <div className="closing-env-lid" aria-hidden="true">
            <svg viewBox="0 0 640 96" preserveAspectRatio="none">
              <polygon points="0,0 640,0 320,92" fill="#101b70" />
              <polyline
                points="0,0 320,92 640,0"
                fill="none"
                stroke="rgba(147,197,253,0.22)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Layer 3: Chamfered Studio Letter (all rows stay above V-notch when open) */}
          <div className="closing-env-letter">
            <div className="closing-env-row">
              <span className="closing-env-label">Studio</span>
              <span className="closing-env-value">{STUDIO_INFO.legalName}</span>
            </div>
            <div className="closing-env-row">
              <span className="closing-env-label">Address</span>
              <span className="closing-env-value">{STUDIO_INFO.studioOffice}</span>
            </div>
            <div className="closing-env-row">
              <span className="closing-env-label">Phone</span>
              <a
                href={`tel:${STUDIO_INFO.studioTel.replace(/\s+/g, '')}`}
                className="closing-env-value closing-env-link"
              >
                {STUDIO_INFO.studioTel}
              </a>
            </div>
            <div className="closing-env-row">
              <span className="closing-env-label">Email</span>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="closing-env-value closing-env-link"
              >
                {STUDIO_INFO.email}
              </a>
            </div>
            <div className="closing-env-row">
              <span className="closing-env-label">Web</span>
              <a
                href={STUDIO_INFO.website}
                target="_blank"
                rel="noreferrer"
                className="closing-env-value closing-env-link"
              >
                {STUDIO_INFO.websiteLabel}
              </a>
            </div>
          </div>

          {/* Layer 4: Unified Front V-Pocket + Fold Shading + Seam + Matte Square Seal */}
          <svg
            className="closing-env-svg closing-env-svg--front"
            viewBox="0 0 640 260"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Base V-cut pocket sharing exact shoulder/bottom coords with back wall */}
            <polygon points="0,42 320,134 640,42 622,260 18,260" fill="#0e1760" />
            {/* Left & right angled paper fold shading */}
            <polygon points="0,42 320,134 18,260" fill="rgba(147,197,253,0.07)" />
            <polygon points="640,42 320,134 622,260" fill="rgba(2,5,38,0.34)" />
            {/* Crisp V-lip rim edge */}
            <polyline
              points="0,42 320,134 640,42"
              fill="none"
              stroke="rgba(147,197,253,0.22)"
              strokeWidth="1"
            />
            {/* Vertical center seam dropping below seal */}
            <line
              x1="320"
              y1="148"
              x2="320"
              y2="208"
              stroke="rgba(147,197,253,0.2)"
              strokeWidth="1"
            />
            {/* Matte blueprint square center seal */}
            <rect
              className="closing-env-seal"
              x="306"
              y="120"
              width="28"
              height="28"
              fill="#1d32a8"
              stroke="rgba(191,219,254,0.32)"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
