import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { SITE_CONFIG, SUBSECTION_GROUPS } from '../data/siteConfig.js';
import { ARCHITECTURAL_EASE, ScrollProgressBar } from './MotionPrimitives.jsx';

export function SiteHeader() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [heroThreshold, setHeroThreshold] = useState(600);
  const [isOverDarkStudio, setIsOverDarkStudio] = useState(false);
  const closeTimerRef = useRef(null);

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
    setOpenDesktopMenu(null);
    const activeParent = SITE_CONFIG.topNav.find(
      (item) => pathname === item.path || pathname.startsWith(`${item.path}/`),
    );
    setOpenMobileGroup(activeParent?.path ?? null);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setOpenDesktopMenu(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const scheduleClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDesktopMenu(null);
    }, 120);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const isDarkHeroRoute = pathname === '/';
  const isOverHero = isDarkHeroRoute && scrollY < heroThreshold && !isMobileMenuOpen;
  const isOverDarkBand =
    isOverDarkStudio && !isOverHero && !isMobileMenuOpen;
  const isDarkSurface = isOverHero || isOverDarkBand || theme === 'dark';

  const headerClass = isOverHero
    ? theme === 'dark'
      ? 'bg-gradient-to-b from-[#080B10]/80 via-[#080B10]/28 to-transparent border-transparent text-[#FFFFFF]'
      : 'bg-gradient-to-b from-[#000000]/72 via-[#000000]/24 to-transparent border-transparent text-[#FAF8F4]'
    : isOverDarkBand
      ? theme === 'dark'
        ? 'bg-[#080B10]/94 backdrop-blur-md border-[#60A5FA]/28 text-[#FFFFFF]'
        : 'bg-[#161618]/92 backdrop-blur-md border-[#F0EDE6]/12 text-[#F0EDE6]'
      : theme === 'dark'
        ? 'bg-[#080B10]/94 backdrop-blur-md border-[#60A5FA]/28 text-[#FFFFFF]'
        : 'bg-[#FAF8F4]/94 backdrop-blur-md border-[#231F1B]/12 text-[#231F1B]';

  const brandClass =
    theme === 'dark'
      ? 'text-[#FFFFFF] hover:text-[#60A5FA]'
      : isOverHero || isOverDarkBand
        ? 'text-[#FAF8F4] hover:text-[#DBBA91]'
        : 'text-[#231F1B] hover:text-[#8C6B4A]';

  const navLinkClass = (isActive) =>
    theme === 'dark'
      ? isActive
        ? 'text-[#60A5FA]'
        : 'text-[#FFFFFF]/72 hover:text-[#FFFFFF]'
      : isOverHero || isOverDarkBand
        ? isActive
          ? 'text-[#FAF8F4]'
          : 'text-[#E5DDD0]/78 hover:text-[#FAF8F4]'
        : isActive
          ? 'text-[#231F1B]'
          : 'text-[#6E655B] hover:text-[#231F1B]';

  const toggleBtnClass =
    theme === 'dark'
      ? 'border-[#60A5FA]/42 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#080B10] hover:border-[#FFFFFF]'
      : isOverHero || isOverDarkBand
        ? 'border-[#FAF8F4]/28 text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#161618]'
        : 'border-[#231F1B]/22 text-[#231F1B] hover:bg-[#231F1B] hover:text-[#FAF8F4]';

  const enquireBtnClass =
    theme === 'dark'
      ? 'bg-[#FFFFFF] hover:bg-[#2563EB] text-[#080B10] hover:text-[#FFFFFF]'
      : isOverHero || isOverDarkBand
        ? 'bg-[#FAF8F4] hover:bg-[#E7E0D4] text-[#161618]'
        : 'bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4]';

  const dropdownPanelClass =
    theme === 'dark'
      ? 'bg-[#080B10]/96 backdrop-blur-xl border-[#60A5FA]/35 text-[#FFFFFF] shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
      : isDarkSurface
        ? 'bg-[#11100E]/96 backdrop-blur-xl border-[#FAF8F4]/18 text-[#FAF8F4] shadow-[0_24px_60px_rgba(0,0,0,0.55)]'
        : 'bg-[#FAF8F4]/96 backdrop-blur-xl border-[#231F1B]/16 text-[#231F1B] shadow-[0_24px_50px_rgba(35,31,27,0.14)]';

  const renderEditorialSubmenu = ({
    items,
    groupLabel,
    parentPath,
    alignRight = false,
  }) => {
    const isTwoColumn = items.length >= 4;
    const accentRule =
      theme === 'dark'
        ? 'bg-[#60A5FA]'
        : isDarkSurface
          ? 'bg-[#C8A274]'
          : 'bg-[#8C6B4A]';
    const eyebrowClass =
      theme === 'dark'
        ? 'text-[#60A5FA]'
        : isDarkSurface
          ? 'text-[#C8A274]'
          : 'text-[#8C6B4A]';
    const dividerClass =
      theme === 'dark'
        ? 'border-[#60A5FA]/20'
        : isDarkSurface
          ? 'border-[#FAF8F4]/12'
          : 'border-[#231F1B]/12';

    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 5 }}
        transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        className={`absolute ${alignRight ? 'right-0' : 'left-0'} top-full pt-3 z-50 ${
          isTwoColumn ? 'w-[480px] lg:w-[540px]' : 'w-[340px]'
        }`}
      >
        <div className={`relative border overflow-hidden ${dropdownPanelClass}`}>
          {/* Animated Top Architectural Accent Rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            aria-hidden="true"
            className={`h-[2px] w-full origin-left ${accentRule}`}
          />

          {/* Panel Editorial Header */}
          <div className={`px-5 py-3.5 border-b flex items-center justify-between gap-4 ${dividerClass}`}>
            <div>
              <p className={`font-mono text-[9.5px] uppercase tracking-[0.22em] ${eyebrowClass}`}>
                Index · {String(items.length).padStart(2, '0')} Sections
              </p>
              <p className="font-display text-lg font-normal leading-tight mt-0.5">
                {groupLabel}
              </p>
            </div>
            <Link
              to={parentPath}
              onClick={() => setOpenDesktopMenu(null)}
              className={`group inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border transition-colors whitespace-nowrap shrink-0 ${
                theme === 'dark'
                  ? 'border-[#60A5FA]/32 text-[#FFFFFF]/80 hover:border-[#60A5FA] hover:text-[#60A5FA]'
                  : isDarkSurface
                    ? 'border-[#FAF8F4]/20 text-[#FAF8F4]/80 hover:border-[#C8A274] hover:text-[#C8A274]'
                    : 'border-[#231F1B]/18 text-[#524B43] hover:border-[#8C6B4A] hover:text-[#231F1B]'
              }`}
            >
              <span>Open</span>
              <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Subsection Matrix */}
          <div className={`p-2 grid gap-1 ${isTwoColumn ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {items.map((sub, idx) => (
              <NavLink
                key={sub.path}
                to={sub.path}
                end
                onClick={() => setOpenDesktopMenu(null)}
                className={({ isActive }) =>
                  `group relative flex items-start justify-between gap-2.5 p-3 border transition-all duration-150 ${
                    isActive
                      ? theme === 'dark'
                        ? 'bg-[#0F141D] border-[#60A5FA]/65 text-[#FFFFFF]'
                        : isDarkSurface
                          ? 'bg-[#1D1B18] border-[#C8A274]/60 text-[#FAF8F4]'
                          : 'bg-[#EFEBE3] border-[#8C6B4A]/55 text-[#231F1B]'
                      : theme === 'dark'
                        ? 'border-transparent hover:bg-[#0F141D]/80 hover:border-[#60A5FA]/28 text-[#FFFFFF]/82 hover:text-[#FFFFFF]'
                        : isDarkSurface
                          ? 'border-transparent hover:bg-[#191714] hover:border-[#FAF8F4]/12 text-[#C4BEB4] hover:text-[#FAF8F4]'
                          : 'border-transparent hover:bg-[#EFEBE3]/65 hover:border-[#231F1B]/12 text-[#524B43] hover:text-[#231F1B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            isActive ? eyebrowClass : 'opacity-50'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[12.5px] font-semibold tracking-[0.01em] truncate">
                          {sub.label}
                        </span>
                      </div>
                      {sub.detail && (
                        <p className="text-[11px] leading-snug opacity-65 line-clamp-2 pl-6">
                          {sub.detail}
                        </p>
                      )}
                    </div>
                    <ArrowUpRight
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 transition-all duration-150 ${
                        isActive
                          ? `${eyebrowClass} opacity-100`
                          : 'opacity-0 -translate-x-1 group-hover:opacity-80 group-hover:translate-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </motion.div>
    );
  };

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

          {/* Desktop Navigation with Interactive Submenus */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-8">
            {SITE_CONFIG.topNav.map((item, navIndex) => {
              const hasSubItems = Array.isArray(item.subItems) && item.subItems.length > 0;
              const isDropdownOpen = openDesktopMenu === item.path;
              const isSectionActive =
                pathname === item.path ||
                pathname.startsWith(`${item.path}/`) ||
                (item.path === '/interior-design' && pathname.startsWith('/interiors'));
              const alignRight = navIndex >= 3;

              return (
                <div
                  key={item.path}
                  className="relative flex items-center"
                  onMouseEnter={() => {
                    cancelClose();
                    if (hasSubItems) {
                      setOpenDesktopMenu(item.path);
                    }
                  }}
                  onMouseLeave={scheduleClose}
                >
                  <div className="inline-flex items-center gap-1">
                    <NavLink
                      to={item.path}
                      className={() =>
                        `nav-link-underline text-[12.5px] lg:text-[13px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${navLinkClass(isSectionActive)}`
                      }
                    >
                      {item.label}
                    </NavLink>
                    {hasSubItems && (
                      <button
                        type="button"
                        aria-label={`${item.label} submenu`}
                        aria-expanded={isDropdownOpen}
                        onClick={() =>
                          setOpenDesktopMenu((prev) => (prev === item.path ? null : item.path))
                        }
                        className={`p-1 opacity-70 hover:opacity-100 transition-transform cursor-pointer ${
                          isDropdownOpen ? 'rotate-180 opacity-100' : ''
                        }`}
                      >
                        <ChevronDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {hasSubItems &&
                      isDropdownOpen &&
                      renderEditorialSubmenu({
                        items: item.subItems,
                        groupLabel: item.label,
                        parentPath: item.path,
                        alignRight,
                      })}
                  </AnimatePresence>
                </div>
              );
            })}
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

            <div
              className="relative hidden md:block"
              onMouseEnter={() => {
                cancelClose();
                setOpenDesktopMenu('/contact');
              }}
              onMouseLeave={scheduleClose}
            >
              <Link
                to="/contact"
                className={`inline-flex items-center justify-center px-4 lg:px-5 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${enquireBtnClass}`}
              >
                Enquire
              </Link>
              <AnimatePresence>
                {openDesktopMenu === '/contact' &&
                  renderEditorialSubmenu({
                    items: SUBSECTION_GROUPS.contact.items,
                    groupLabel: SUBSECTION_GROUPS.contact.label,
                    parentPath: '/contact',
                    alignRight: true,
                  })}
              </AnimatePresence>
            </div>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'text-[#FFFFFF] hover:bg-[#1B2333]'
                  : isOverHero || isOverDarkBand
                    ? 'text-[#FAF8F4] hover:bg-[#FAF8F4]/12'
                    : 'text-[#231F1B] hover:bg-[#EFEBE3]'
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer with Expandable Submenu Accordions */}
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
                  ? 'bg-[#080B10] text-[#FFFFFF] border-[#60A5FA]/28'
                  : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/12'
              }`}
            >
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `py-3.5 text-base font-medium border-b transition-colors ${
                    theme === 'dark' ? 'border-[#60A5FA]/22' : 'border-[#231F1B]/10'
                  } ${
                    isActive
                      ? theme === 'dark'
                        ? 'text-[#60A5FA] underline underline-offset-4'
                        : 'text-[#231F1B] underline underline-offset-4'
                      : theme === 'dark'
                        ? 'text-[#FFFFFF]/65'
                        : 'text-[#6E655B]'
                  }`
                }
              >
                Home
              </NavLink>

              {SITE_CONFIG.topNav.map((item) => {
                const isExpanded = openMobileGroup === item.path;
                return (
                  <div
                    key={item.path}
                    className={`border-b ${
                      theme === 'dark' ? 'border-[#60A5FA]/22' : 'border-[#231F1B]/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `py-3.5 flex-1 text-base font-medium transition-colors ${
                            isActive
                              ? theme === 'dark'
                                ? 'text-[#60A5FA] underline underline-offset-4'
                                : 'text-[#231F1B] underline underline-offset-4'
                              : theme === 'dark'
                                ? 'text-[#FFFFFF]/82'
                                : 'text-[#524B43]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                      {Array.isArray(item.subItems) && item.subItems.length > 0 && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} subsections`}
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setOpenMobileGroup((prev) => (prev === item.path ? null : item.path))
                          }
                          className="w-11 h-11 flex items-center justify-center cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>

                    {isExpanded && item.subItems && (
                      <div
                        className={`pl-4 pb-3 mb-1 ml-1 border-l flex flex-col gap-1 ${
                          theme === 'dark' ? 'border-[#60A5FA]/35' : 'border-[#231F1B]/16'
                        }`}
                      >
                        {item.subItems.map((sub, idx) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            end
                            className={({ isActive }) =>
                              `py-2 px-2.5 text-sm transition-colors flex items-start justify-between gap-2.5 border ${
                                isActive
                                  ? theme === 'dark'
                                    ? 'bg-[#0F141D] border-[#60A5FA]/50 text-[#60A5FA] font-semibold'
                                    : 'bg-[#EFEBE3] border-[#8C6B4A]/40 text-[#8C6B4A] font-semibold'
                                  : theme === 'dark'
                                    ? 'border-transparent text-[#FFFFFF]/75'
                                    : 'border-transparent text-[#524B43]'
                              }`
                            }
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] opacity-60 tabular-nums">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span>{sub.label}</span>
                              </div>
                              {sub.detail && (
                                <p className="text-[11px] opacity-65 pl-6 mt-0.5 leading-snug">
                                  {sub.detail}
                                </p>
                              )}
                            </div>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-55" aria-hidden="true" />
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 space-y-2">
                <Link
                  to="/contact"
                  className={`flex items-center justify-center px-5 py-3.5 text-sm font-semibold transition-colors ${enquireBtnClass}`}
                >
                  Request Consultation
                </Link>
                <Link
                  to="/contact/faq"
                  className={`flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-mono border transition-colors ${
                    theme === 'dark'
                      ? 'border-[#60A5FA]/38 text-[#FFFFFF]/82 hover:border-[#60A5FA] hover:text-[#60A5FA]'
                      : 'border-[#231F1B]/18 text-[#524B43]'
                  }`}
                >
                  Consultation Process & FAQ
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <ScrollProgressBar />
    </>
  );
}
