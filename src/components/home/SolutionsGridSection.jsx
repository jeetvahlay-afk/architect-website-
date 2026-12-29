import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal.jsx';

const SOLUTIONS = [
  {
    code: 'S/001',
    title: 'Structural Engineering',
    image: '/assets/construction-rebar-cage.webp',
    alt: 'Structural steel reinforcement cage prepared for concrete pour',
    to: '/construction',
  },
  {
    code: 'S/002',
    title: 'Architectural Planning',
    image: '/assets/arch-phase-03-massing.webp',
    alt: 'Architectural massing and daylight study model',
    to: '/architecture',
  },
  {
    code: 'S/003',
    title: 'Building Construction',
    image: '/assets/construction-craft.webp',
    alt: 'Concrete slab and structural framing on construction site',
    to: '/construction',
  },
  {
    code: 'S/004',
    title: 'Interior & Finishing',
    image: '/assets/studio-interior.webp',
    alt: 'Warm bespoke interior living space and architectural finishes',
    to: '/interior-design',
  },
];

/**
 * Editorial 4x2 architectural checkerboard solutions band with rolling discipline
 * imagery and a left-to-right sliding blueprint-blue card fill on hover.
 */
export function SolutionsGridSection() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || inView) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      className={`solutions${inView ? ' is-in-view' : ''}`}
      aria-label="Our solutions"
    >
      <div className="solutions-inner">
        <Reveal className="solutions-head">
          <h2 className="solutions-title">
            Explore <em>Our Solutions</em>
          </h2>
          <p className="solutions-desc">
            From early-stage planning to final handover, every discipline stays aligned,
            transparent, and built to endure.
          </p>
        </Reveal>

        <div className="solutions-grid-frame">
          <span className="solutions-dot solutions-dot--tl" aria-hidden="true" />
          <span className="solutions-dot solutions-dot--tr" aria-hidden="true" />
          <span className="solutions-dot solutions-dot--bl" aria-hidden="true" />
          <span className="solutions-dot solutions-dot--br" aria-hidden="true" />

          <div className="solutions-grid">
            <div className="solutions-spacer" aria-hidden="true" />
            <SolutionCard item={SOLUTIONS[0]} order={0} />
            <div className="solutions-spacer" aria-hidden="true" />
            <SolutionCard item={SOLUTIONS[1]} order={1} />
            <SolutionCard item={SOLUTIONS[2]} order={2} />
            <div className="solutions-spacer" aria-hidden="true" />
            <SolutionCard item={SOLUTIONS[3]} order={3} />
            <div className="solutions-spacer" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionCard({ item, order }) {
  const revealDelay = `${order * 110}ms`;

  return (
    <Link
      to={item.to}
      className="solutions-card"
      style={{ '--reveal-delay': revealDelay }}
    >
      <div className="solutions-media">
        <img
          src={item.image}
          alt={item.alt}
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
          className="solutions-photo"
        />
      </div>
      <div className="solutions-meta">
        <div className="solutions-meta-text">
          <span className="solutions-code">{item.code}</span>
          <h3 className="solutions-card-title">{item.title}</h3>
        </div>
        <span className="solutions-arrow" aria-hidden="true">
          <ArrowUpRight size={16} strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}
