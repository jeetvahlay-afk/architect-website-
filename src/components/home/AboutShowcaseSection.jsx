import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_GALLERY } from '../../data/studio.js';
import { Reveal } from '../ui/Reveal.jsx';

function MarqueeColumn({ images, direction }) {
  const repeated = [...images, ...images];

  return (
    <div className={`about-col ${direction}`}>
      <div className="about-track">
        {repeated.map((src, idx) => (
          <img
            key={`${direction}-${idx}`}
            src={src}
            alt=""
            width={450}
            height={550}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Dual-column scrolling photography band flanking the Who Are We editorial statement.
 */
export function AboutShowcaseSection() {
  const [leadParagraph, bodyParagraph] = ABOUT_GALLERY.leadParagraphs;

  return (
    <section id="about" data-section className="about">
      <div className="about-shell">
        <MarqueeColumn images={ABOUT_GALLERY.leftColumn} direction="up" />

        <div className="about-text">
          <Reveal as="h2" className="about-headline">
            Integrated Architecture, Interiors &amp; Turnkey Build.
          </Reveal>

          <div className="about-rule" aria-hidden="true" />

          <Reveal as="p" delay={120} className="about-lead">
            {leadParagraph}
          </Reveal>

          {bodyParagraph && (
            <Reveal as="p" delay={180} className="about-body">
              {bodyParagraph}
            </Reveal>
          )}

          <Reveal delay={240} className="about-actions">
            <Link to="/about" className="about-cta-link">
              <span>Explore Studio Profile</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <MarqueeColumn images={ABOUT_GALLERY.rightColumn} direction="down" />
      </div>
    </section>
  );
}
