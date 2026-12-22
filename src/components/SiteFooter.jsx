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
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal } from './MotionPrimitives.jsx';

const DISCIPLINE_LINKS = [
  { label: 'Construction', to: '/construction', primary: true },
  { label: 'Architecture', to: '/architecture', primary: false },
  { label: 'Interior Design', to: '/interior-design', primary: false },
];

const STUDIO_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function FooterNavLink({ to, label, primary = false, isDark = false }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 transition-colors ${
        primary
          ? 'text-[#231F1B] hover:text-[#8C6B4A]'
          : 'text-[#524B43] hover:text-[#231F1B]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-0 group-hover:w-3.5 transition-all duration-300 ease-out ${
          isDark ? 'bg-[#60A5FA]' : 'bg-[#8C6B4A]'
        }`}
      />
      <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5">
        {label}
      </span>
    </Link>
  );
}

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const { theme } = useTheme();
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

  const wordmarkY = useTransform(smoothProgress, [0.15, 1], [34, 0]);
  const wordmarkOpacity = useTransform(smoothProgress, [0.05, 0.65], [0.22, 1]);
  const wordmarkTracking = useTransform(smoothProgress, [0.15, 1], ['0.02em', '-0.03em']);

  const glowX = useMotionValue(-300);
  const glowY = useMotionValue(-300);
  const smoothGlowX = useSpring(glowX, { stiffness: 260, damping: 28 });
  const smoothGlowY = useSpring(glowY, { stiffness: 260, damping: 28 });
  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${smoothGlowX}px ${smoothGlowY}px, ${
    theme === 'dark' ? 'rgba(96, 165, 250, 0.16)' : 'rgba(140, 107, 74, 0.14)'
  }, transparent 72%)`;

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
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#EFEBE3] text-[#231F1B] border-t border-[#231F1B]/12 overflow-hidden blueprint-grid"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-12 lg:pt-28 lg:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          <EditorialReveal className="md:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                  theme === 'dark' ? 'bg-[#60A5FA]' : 'bg-[#8C6B4A]'
                }`}
              />
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#231F1B]">
                Construction · Architecture · Interiors
              </p>
            </div>
            <p className="text-sm text-[#524B43] max-w-sm leading-relaxed">
              An integrated studio delivering site-cast structure, disciplined spatial planning, and warm architectural interiors from a single coordinated drawing set.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="md:col-span-2 space-y-3.5">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E655B]">
              Disciplines
            </h2>
            <ul className="space-y-2.5 text-sm">
              {DISCIPLINE_LINKS.map((item) => (
                <li key={item.to}>
                  <FooterNavLink
                    to={item.to}
                    label={item.label}
                    primary={item.primary}
                    isDark={theme === 'dark'}
                  />
                </li>
              ))}
            </ul>
          </EditorialReveal>

          <EditorialReveal delay={0.14} className="md:col-span-2 space-y-3.5">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E655B]">
              Studio
            </h2>
            <ul className="space-y-2.5 text-sm">
              {STUDIO_LINKS.map((item) => (
                <li key={item.to}>
                  <FooterNavLink
                    to={item.to}
                    label={item.label}
                    isDark={theme === 'dark'}
                  />
                </li>
              ))}
            </ul>
          </EditorialReveal>

          <EditorialReveal delay={0.2} className="md:col-span-3 space-y-3.5">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E655B]">
              Enquiries
            </h2>
            <div className="space-y-2 text-sm text-[#231F1B]">
              {SITE_CONFIG.verifiedContact.email && (
                <p>
                  <a href={`mailto:${SITE_CONFIG.verifiedContact.email}`} className="hover:text-[#8C6B4A] transition-colors">
                    {SITE_CONFIG.verifiedContact.email}
                  </a>
                </p>
              )}
              {SITE_CONFIG.verifiedContact.phone && (
                <p className="text-[#6E655B]">
                  <a href={`tel:${SITE_CONFIG.verifiedContact.phone.replace(/\s+/g, '')}`} className="hover:text-[#231F1B] transition-colors">
                    {SITE_CONFIG.verifiedContact.phone}
                  </a>
                </p>
              )}
              {SITE_CONFIG.verifiedContact.address && (
                <p className="text-[#6E655B]">{SITE_CONFIG.verifiedContact.address}</p>
              )}
              <p className="text-[#6E655B]">{SITE_CONFIG.verifiedContact.hours}</p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 mt-2 text-sm font-medium text-[#231F1B] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
            >
              <span>Commission a Brief</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        {/* Monumental Scroll-Driven Wordmark Plate with Interactive Pointer Spotlight */}
        <div
          ref={wordmarkBandRef}
          onPointerMove={handleWordmarkPointer}
          onPointerLeave={handleWordmarkLeave}
          className="relative py-10 sm:py-14 overflow-hidden"
        >
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBg }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    y: wordmarkY,
                    opacity: wordmarkOpacity,
                    letterSpacing: wordmarkTracking,
                  }
            }
          >
            <Link
              to="/"
              className="group relative inline-flex items-baseline gap-4 font-display text-[clamp(2.75rem,11.5vw,10.5rem)] leading-[0.88] font-light text-[#231F1B] hover:text-[#8C6B4A] transition-colors duration-300 select-none"
            >
              <span>{SITE_CONFIG.brandName}</span>
            </Link>
          </motion.div>
        </div>

        <DraftRule tone="light" />

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E655B]">
          <p>{currentYear} {SITE_CONFIG.brandName}. Architecture, Construction &amp; Interiors.</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/about" className="hover:text-[#231F1B] transition-colors">
              Studio Profile
            </Link>
            <Link to="/contact" className="hover:text-[#231F1B] transition-colors">
              Consultation
            </Link>
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
              aria-label="Scroll back to top"
              className="group inline-flex items-center gap-1.5 border border-[#231F1B]/18 hover:border-[#8C6B4A] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#231F1B] hover:text-[#8C6B4A] transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp
                className="w-3 h-3 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
