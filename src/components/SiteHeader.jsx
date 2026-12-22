import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { ARCHITECTURAL_EASE, ScrollProgressBar } from './MotionPrimitives.jsx';

export function SiteHeader() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [heroThreshold, setHeroThreshold] = useState(600);
  const [isOverDarkStudio, setIsOverDarkStudio] = useState(false);

  useEffect(() => {
    const updateMetrics = () => {
      setScrollY(window.scrollY);
      setHeroThreshold(Math.max(window.innerHeight - 108, 460));
      const studioEl = document.getElementById('construction-visualizer');
      if (studioEl) {
        const rect = studioEl.getBoundingClientRect();
        setIsOverDarkStudio(rect.top <= 68 && rect.bottom > 68);
      } else {
        setIsOverDarkStudio(false);
      }
    };
    updateMetrics();
    window.addEventListener('scroll', updateMetrics, { passive: true });
    window.addEventListener('resize', updateMetrics, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateMetrics);
      window.removeEventListener('resize', updateMetrics);
    };
  }, [pathname]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isMobileMenuOpen]);

  const isDarkHeroRoute = pathname === '/' || pathname === '/construction';
  const isOverHero = isDarkHeroRoute && scrollY < heroThreshold && !isMobileMenuOpen;
  const isOverDarkBand =
    isDarkHeroRoute && isOverDarkStudio && !isOverHero && !isMobileMenuOpen;
  const isDarkSurface = isOverHero || isOverDarkBand || theme === 'dark';

  const headerClass = isOverHero
    ? 'bg-gradient-to-b from-[#000000]/72 via-[#000000]/24 to-transparent border-transparent text-[#FAF8F4]'
    : isOverDarkBand
      ? 'bg-[#161618]/92 backdrop-blur-md border-[#F0EDE6]/12 text-[#F0EDE6]'
      : theme === 'dark'
        ? 'bg-[#161618]/94 backdrop-blur-md border-[#F0EDE6]/13 text-[#F0EDE6]'
        : 'bg-[#FAF8F4]/94 backdrop-blur-md border-[#231F1B]/12 text-[#231F1B]';

  const brandClass =
    isOverHero || isOverDarkBand
      ? 'text-[#FAF8F4] hover:text-[#DBBA91]'
      : theme === 'dark'
        ? 'text-[#F0EDE6] hover:text-[#C8A274]'
        : 'text-[#231F1B] hover:text-[#8C6B4A]';

  const navLinkClass = (isActive) =>
    isOverHero || isOverDarkBand
      ? isActive
        ? 'text-[#FAF8F4]'
        : 'text-[#E5DDD0]/78 hover:text-[#FAF8F4]'
      : theme === 'dark'
        ? isActive
          ? 'text-[#F0EDE6]'
          : 'text-[#968F85] hover:text-[#F0EDE6]'
        : isActive
          ? 'text-[#231F1B]'
          : 'text-[#6E655B] hover:text-[#231F1B]';

  const toggleBtnClass =
    isOverHero || isOverDarkBand
      ? 'border-[#FAF8F4]/28 text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#161618]'
      : theme === 'dark'
        ? 'border-[#F0EDE6]/24 text-[#F0EDE6] hover:bg-[#F0EDE6] hover:text-[#161618]'
        : 'border-[#231F1B]/22 text-[#231F1B] hover:bg-[#231F1B] hover:text-[#FAF8F4]';

  const enquireBtnClass =
    isOverHero || isOverDarkBand
      ? 'bg-[#FAF8F4] hover:bg-[#E7E0D4] text-[#161618]'
      : theme === 'dark'
        ? 'bg-[#F0EDE6] hover:bg-[#C8A274] text-[#161618]'
        : 'bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4]';

  return (
    <>
      <header
        data-cinema-hero={isOverHero ? 'true' : undefined}
        data-header-tone={isDarkSurface ? 'dark' : 'light'}
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] transition-all duration-300 border-b ${headerClass}`}
      >
        <div className="mx-auto max-w-[1440px] h-full px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4 lg:gap-8">
          <Link
            to="/"
            className={`font-display text-2xl sm:text-[26px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors ${brandClass}`}
          >
            {SITE_CONFIG.brandName}
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-9">
            {SITE_CONFIG.topNav.map((item) => (
              <div key={item.path} className="relative group">
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `nav-link-underline inline-flex items-center gap-1 text-[12.5px] lg:text-[13px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${navLinkClass(isActive)}`
                  }
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                      aria-hidden="true"
                    />
                  )}
                </NavLink>
                {item.children && (
                  <div className="absolute left-0 top-full hidden min-w-56 pt-3 group-hover:block group-focus-within:block">
                    <div
                      className={`border py-2 shadow-lg backdrop-blur-md ${
                        isDarkSurface
                          ? 'bg-[#161618]/96 text-[#F0EDE6] border-[#F0EDE6]/14'
                          : 'bg-[#FAF8F4]/96 text-[#231F1B] border-[#231F1B]/12'
                      }`}
                    >
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-xs tracking-[0.04em] transition-colors ${
                              isActive
                                ? isDarkSurface
                                  ? 'text-[#F0EDE6] bg-[#F0EDE6]/8'
                                  : 'text-[#231F1B] bg-[#231F1B]/6'
                                : isDarkSurface
                                  ? 'text-[#B9B2A8] hover:text-[#F0EDE6] hover:bg-[#F0EDE6]/6'
                                  : 'text-[#6E655B] hover:text-[#231F1B] hover:bg-[#231F1B]/5'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              data-testid="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center justify-center w-10 h-10 md:w-9 md:h-9 border transition-colors duration-200 cursor-pointer shrink-0 ${toggleBtnClass}`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/contact"
              className={`hidden md:inline-flex items-center justify-center px-4 lg:px-5 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${enquireBtnClass}`}
            >
              Enquire
            </Link>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors cursor-pointer ${
                isOverHero || isOverDarkBand
                  ? 'text-[#FAF8F4] hover:bg-[#FAF8F4]/12'
                  : theme === 'dark'
                    ? 'text-[#F0EDE6] hover:bg-[#262523]'
                    : 'text-[#231F1B] hover:bg-[#EFEBE3]'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
              className={`md:hidden border-b px-5 py-5 max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain flex flex-col gap-1 shadow-lg ${
                theme === 'dark'
                  ? 'bg-[#161618] text-[#F0EDE6] border-[#F0EDE6]/14'
                  : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/12'
              }`}
            >
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `py-3.5 text-base font-medium border-b transition-colors ${
                    theme === 'dark' ? 'border-[#F0EDE6]/10' : 'border-[#231F1B]/10'
                  } ${
                    isActive
                      ? theme === 'dark'
                        ? 'text-[#F0EDE6] underline underline-offset-4'
                        : 'text-[#231F1B] underline underline-offset-4'
                      : theme === 'dark'
                        ? 'text-[#968F85]'
                        : 'text-[#6E655B]'
                  }`
                }
              >
                Home
              </NavLink>
              {SITE_CONFIG.topNav.map((item) => (
                <div
                  key={item.path}
                  className={`border-b ${
                    theme === 'dark' ? 'border-[#F0EDE6]/10' : 'border-[#231F1B]/10'
                  }`}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? theme === 'dark'
                            ? 'text-[#F0EDE6] underline underline-offset-4'
                            : 'text-[#231F1B] underline underline-offset-4'
                          : theme === 'dark'
                            ? 'text-[#968F85]'
                            : 'text-[#6E655B]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <div className="pb-3 pl-4 flex flex-col gap-1.5">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) =>
                            `py-2 text-sm transition-colors ${
                              isActive
                                ? theme === 'dark'
                                  ? 'text-[#F0EDE6]'
                                  : 'text-[#231F1B]'
                                : theme === 'dark'
                                  ? 'text-[#968F85]'
                                  : 'text-[#6E655B]'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/contact"
                className={`mt-5 inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold transition-colors ${enquireBtnClass}`}
              >
                Request Consultation
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <ScrollProgressBar />
    </>
  );
}
