import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import {
  FOOTER_DISCIPLINE_LINKS,
  FOOTER_STUDIO_LINKS,
} from '../../data/navigation.js';
import { CONTACT_CONTENT, STUDIO_INFO } from '../../data/studio.js';
import { smoothScrollTo } from '../../lib/smoothScroll.js';
import { SocialIconLinks } from '../ui/SocialIconLinks.jsx';

const CURRENT_YEAR = new Date().getFullYear();

function FooterNavLink({ to, label }) {
  return (
    <Link to={to} className="rk-footer-link">
      <span className="rk-footer-link-rule" aria-hidden="true" />
      <span className="rk-footer-link-label">{label}</span>
    </Link>
  );
}

/**
 * Editorial 4-column studio footer combining RK layout, Social Media links,
 * and a right-sized JP build_tech wordmark band with subtle pointer spotlight.
 */
export function SiteFooter() {
  const shouldReduceMotion = useReducedMotion();
  const footerRef = useRef(null);
  const wordmarkBandRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });

  const wordmarkY = useTransform(smoothProgress, [0.15, 1], [24, 0]);
  const wordmarkOpacity = useTransform(smoothProgress, [0.05, 0.7], [0.3, 1]);

  const glowX = useMotionValue(-300);
  const glowY = useMotionValue(-300);
  const smoothGlowX = useSpring(glowX, { stiffness: 260, damping: 28 });
  const smoothGlowY = useSpring(glowY, { stiffness: 260, damping: 28 });
  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${smoothGlowX}px ${smoothGlowY}px, rgba(0, 3, 146, 0.08), transparent 72%)`;

  const handleWordmarkPointer = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse' || !wordmarkBandRef.current) {
      return;
    }
    const rect = wordmarkBandRef.current.getBoundingClientRect();
    glowX.set(event.clientX - rect.left);
    glowY.set(event.clientY - rect.top);
  };

  const handleWordmarkLeave = () => {
    glowX.set(-400);
    glowY.set(-400);
  };

  const scrollToTop = () => {
    smoothScrollTo(0, { duration: 1.1 });
  };

  return (
    <footer ref={footerRef} className="site-footer">
      <img
        src="/assets/footer-dusk-residence.jpg"
        alt=""
        width={1600}
        height={1067}
        loading="lazy"
        decoding="async"
        className="rk-footer-bg"
        aria-hidden="true"
      />
      <div className="rk-footer-scrim" aria-hidden="true" />
      <div className="rk-footer-inner">
        <div className="rk-footer-grid">
          {/* Column 1: Studio Ethos */}
          <div className="rk-footer-brand-col">
            <p className="rk-footer-summary">
              {STUDIO_INFO.tagline}
            </p>
          </div>

          {/* Column 2: Disciplines */}
          <div className="rk-footer-col">
            <h2 className="rk-footer-col-title">Disciplines</h2>
            <ul className="rk-footer-list">
              {FOOTER_DISCIPLINE_LINKS.map((item) => (
                <li key={item.to}>
                  <FooterNavLink to={item.to} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Studio Navigation */}
          <div className="rk-footer-col">
            <h2 className="rk-footer-col-title">Studio</h2>
            <ul className="rk-footer-list">
              {FOOTER_STUDIO_LINKS.map((item) => (
                <li key={item.to}>
                  <FooterNavLink to={item.to} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Enquiries & Social Media */}
          <div className="rk-footer-col">
            <h2 className="rk-footer-col-title">Connect</h2>
            <div className="rk-footer-connect">
              {CONTACT_CONTENT.email && (
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="rk-footer-direct"
                >
                  {CONTACT_CONTENT.email}
                </a>
              )}
              <a
                href={`tel:${CONTACT_CONTENT.studioTel.replace(/\s+/g, '')}`}
                className="rk-footer-direct"
              >
                {CONTACT_CONTENT.studioTel}
              </a>
              <p className="rk-footer-hours">{CONTACT_CONTENT.studioOffice}</p>
              <p className="rk-footer-hours">{CONTACT_CONTENT.hours}</p>

              <SocialIconLinks
                className="rk-footer-socials"
                linkClassName="rk-footer-social-icon-btn"
              />
            </div>
          </div>
        </div>

        <div className="rk-footer-rule" aria-hidden="true" />

        {/* Right-Sized Editorial Wordmark Band */}
        <div
          ref={wordmarkBandRef}
          onPointerMove={handleWordmarkPointer}
          onPointerLeave={handleWordmarkLeave}
          className="rk-footer-wordmark-band"
        >
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBg }}
              className="rk-footer-spotlight"
            />
          )}

          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { y: wordmarkY, opacity: wordmarkOpacity }
            }
          >
            <Link to="/" className="rk-footer-wordmark">
              {STUDIO_INFO.brand}
            </Link>
          </motion.div>
        </div>

        <div className="rk-footer-rule" aria-hidden="true" />

        <div className="rk-footer-bottom">
          <p>
            © {CURRENT_YEAR} {STUDIO_INFO.legalName}. Architecture, Interiors &amp; Construction.
          </p>

          <div className="rk-footer-bottom-actions">
            <Link to="/about" className="rk-footer-bottom-link">
              Studio Profile
            </Link>
            <Link to="/contact" className="rk-footer-bottom-link">
              Enquire
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="rk-footer-top-btn"
            >
              <span>Top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
