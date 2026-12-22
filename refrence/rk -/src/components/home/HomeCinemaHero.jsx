import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ChevronRight, Pause, Play } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';
import { HERO_SLIDES, HERO_SLIDE_DURATION_MS } from '../../data/heroSlides.js';
import { OpeningCurtain } from './OpeningCurtain.jsx';

const CINEMA_EASE = [0.22, 1, 0.36, 1];
const CAMERA_EASE = [0.25, 0.1, 0.25, 1];

export function HomeCinemaHero() {
  const sectionRef = useRef(null);
  const touchStartXRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { theme } = useTheme();

  const [showOpeningCurtain, setShowOpeningCurtain] = useState(() => !shouldReduceMotion);
  const [isHeroRevealed, setIsHeroRevealed] = useState(() => Boolean(shouldReduceMotion));
  const [curtainComplete, setCurtainComplete] = useState(() => Boolean(shouldReduceMotion));

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [loadedSrcs, setLoadedSrcs] = useState({});
  const [failedSrcs, setFailedSrcs] = useState({});
  const [queuedIndices, setQueuedIndices] = useState(() => new Set([0, 1]));

  // Subtle GPU mouse depth micro-parallax on desktop hover
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const fgShiftX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.5 });
  const fgShiftY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.5 });
  const bgShiftX = useTransform(fgShiftX, [-12, 12], [10, -10]);
  const bgShiftY = useTransform(fgShiftY, [-8, 8], [7, -7]);

  const handleRevealStart = useCallback(() => {
    setIsHeroRevealed(true);
  }, []);

  const handleCurtainComplete = useCallback(() => {
    setIsHeroRevealed(true);
    setCurtainComplete(true);
    setShowOpeningCurtain(false);
  }, []);

  const slide = HERO_SLIDES[activeIndex];
  const isHoldActive = isPaused || isTabHidden;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['0%', '12%'],
  );
  const overlayFade = useTransform(scrollYProgress, [0, 0.58], [1, 0]);

  const markLoaded = useCallback((src) => {
    setLoadedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  const markFailed = useCallback((src) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  useEffect(() => {
    const nextIdx = (activeIndex + 1) % HERO_SLIDES.length;
    setQueuedIndices((prev) => {
      if (prev.has(activeIndex) && prev.has(nextIdx)) {
        return prev;
      }
      const next = new Set(prev);
      next.add(activeIndex);
      next.add(nextIdx);
      return next;
    });

    const nextSrc = HERO_SLIDES[nextIdx].image;
    if (!loadedSrcs[nextSrc] && !failedSrcs[nextSrc]) {
      const img = new Image();
      img.src = nextSrc;
      img.onload = () => markLoaded(nextSrc);
      img.onerror = () => markFailed(nextSrc);
    }
  }, [activeIndex, loadedSrcs, failedSrcs, markLoaded, markFailed]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (!curtainComplete || isHoldActive || shouldReduceMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [curtainComplete, isHoldActive, shouldReduceMotion]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || !curtainComplete || event.pointerType !== 'mouse' || !sectionRef.current) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * 14);
    pointerY.set(ny * 10);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleKeyDown = (event) => {
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === ' ') {
      event.preventDefault();
      setIsPaused((prev) => !prev);
    }
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) {
      return;
    }
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const scrollToIntro = () => {
    const target = document.getElementById('studio-introduction');
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const isCurrentFailed = Boolean(failedSrcs[slide.image]);
  const accentColor = theme === 'dark' ? 'text-[var(--dk-accent)]' : 'text-[#C8A274]';

  // Optical lens focus intro for the very first arrival slide right as shutters part
  const isInitialLanding = !curtainComplete && activeIndex === 0;

  return (
    <>
      {showOpeningCurtain && (
        <OpeningCurtain
          onRevealStart={handleRevealStart}
          onComplete={handleCurtainComplete}
        />
      )}

      <section
        ref={sectionRef}
        id="home-cinema-opening"
        data-cinema-hero="true"
        data-active-scene={slide.id}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="RK Architect cinematic architectural showcase"
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-[100svh] min-h-[580px] bg-[#000000] text-[#FAF8F4] overflow-hidden select-none focus:outline-none"
      >
        {/* Full-Bleed Architectural Film Canvas with Optical Depth & Dolly Reveal */}
        <motion.div
          style={{
            y: scrollParallaxY,
            x: shouldReduceMotion ? 0 : bgShiftX,
            translateY: shouldReduceMotion ? 0 : bgShiftY,
          }}
          className="absolute inset-0 w-full h-full bg-[#000000] pointer-events-none"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={slide.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : isInitialLanding
                    ? { opacity: 1, scale: 1.14 }
                    : slide.revealInitial
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : isInitialLanding
                    ? {
                        opacity: 1,
                        scale: isHeroRevealed ? 1 : 1.14,
                      }
                    : slide.revealAnimate
              }
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
              transition={{
                opacity: { duration: shouldReduceMotion ? 0.25 : 1.45, ease: CINEMA_EASE },
                clipPath: { duration: shouldReduceMotion ? 0.25 : 1.4, ease: CINEMA_EASE },
                scale: { duration: isInitialLanding ? 1.55 : 1.6, ease: CINEMA_EASE },
              }}
              style={{ perspective: 1400 }}
              className="absolute inset-0 w-full h-full overflow-hidden bg-[#000000]"
            >
              {isCurrentFailed ? (
                <div className="w-full h-full bg-[#0B0A09] flex items-center justify-center px-6">
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8E867B] text-center">
                    {slide.metadata}
                  </p>
                </div>
              ) : (
                <motion.img
                  key={`${slide.id}-${isHoldActive ? 'hold' : 'roll'}`}
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading={slide.index === '01' ? 'eager' : 'lazy'}
                  fetchPriority={slide.index === '01' ? 'high' : 'auto'}
                  decoding="async"
                  draggable={false}
                  onLoad={() => markLoaded(slide.image)}
                  onError={() => markFailed(slide.image)}
                  style={{
                    transformOrigin: slide.transformOrigin,
                    transformStyle: 'preserve-3d',
                  }}
                  initial={
                    shouldReduceMotion
                      ? false
                      : isInitialLanding
                        ? { ...slide.cameraStart, filter: 'contrast(1.06) saturate(1.04) brightness(0.75)' }
                        : slide.cameraStart
                  }
                  animate={
                    shouldReduceMotion || !isHeroRevealed || isHoldActive
                      ? shouldReduceMotion
                        ? { scale: 1, x: '0%', y: '0%', rotateX: 0, rotateY: 0 }
                        : !isHeroRevealed
                          ? { ...slide.cameraStart, filter: 'contrast(1.06) saturate(1.04) brightness(0.75)' }
                          : { scale: 1.04, x: '0%', y: '0%', rotateX: 0, rotateY: 0 }
                      : { ...slide.cameraEnd, filter: 'contrast(1.04) saturate(1.06) brightness(1)' }
                  }
                  transition={{
                    duration: isHoldActive ? 0.85 : HERO_SLIDE_DURATION_MS / 1000 + 1.5,
                    filter: { duration: 1.15, ease: CINEMA_EASE },
                    ease: CAMERA_EASE,
                  }}
                  className={`w-full h-full object-cover ${slide.mobileObjectPosition} ${slide.desktopObjectPosition} will-change-transform transition-opacity duration-700 ${
                    loadedSrcs[slide.image] || slide.index === '01' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}

              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: slide.parallax.xStart }}
                  animate={{ x: isHoldActive || !isHeroRevealed ? '0%' : slide.parallax.xEnd }}
                  transition={{
                    duration: isHoldActive ? 0.8 : HERO_SLIDE_DURATION_MS / 1000 + 1.3,
                    ease: 'linear',
                  }}
                  className="absolute inset-0 pointer-events-none opacity-45"
                  style={{
                    background:
                      'radial-gradient(ellipse 84% 76% at 50% 48%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.62) 100%)',
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Queued preload for upcoming image only */}
          <div className="sr-only" aria-hidden="true">
            {HERO_SLIDES.map((item, idx) =>
              queuedIndices.has(idx) && idx !== activeIndex ? (
                <img
                  key={item.id}
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onLoad={() => markLoaded(item.image)}
                  onError={() => markFailed(item.image)}
                />
              ) : null,
            )}
          </div>
        </motion.div>

        {/* Architectural Opening Sweeping Light Flare (Runs Once on Landing Reveal) */}
        {!shouldReduceMotion && isHeroRevealed && !curtainComplete && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-30%', opacity: 0 }}
            animate={{ x: '130%', opacity: [0, 0.28, 0] }}
            transition={{ duration: 1.25, delay: 0.12, ease: CINEMA_EASE }}
            className={`pointer-events-none absolute inset-y-0 left-0 w-[28vw] bg-gradient-to-r from-transparent ${
              theme === 'dark' ? 'via-[var(--dk-accent-20)]' : 'via-[#DBBA91]/25'
            } to-transparent skew-x-[-14deg] z-10`}
          />
        )}

        {/* Directional Edge Contrast Scrims */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${
            theme === 'dark'
              ? 'from-[#000000]/80 via-[#000000]/32'
              : 'from-[#000000]/72 via-[#000000]/26'
          } to-transparent z-10`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-64 sm:h-72 bg-gradient-to-t ${
            theme === 'dark'
              ? 'from-[#000000]/94 via-[#000000]/58'
              : 'from-[#000000]/90 via-[#000000]/48'
          } to-transparent z-10`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[64%] bg-gradient-to-r from-[#000000]/68 via-[#000000]/26 to-transparent z-10"
        />

        {/* Editorial Spatial Composition (with subtle desktop foreground micro-parallax) */}
        <motion.div
          style={{
            opacity: overlayFade,
            x: shouldReduceMotion ? 0 : fgShiftX,
            y: shouldReduceMotion ? 0 : fgShiftY,
          }}
          className="relative z-20 h-full mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-[88px] pb-6 sm:pb-10 lg:pb-12 flex flex-col justify-between pointer-events-none"
        >
          {/* Spacer under fixed top navigation */}
          <div aria-hidden="true" />

          {/* Mid-Left Monumental Headline Lockup with Optical Tracking & Vertical Datum Sweep */}
          <div className="max-w-2xl pointer-events-auto my-auto py-4 relative pl-0 sm:pl-6">
            {/* Animated Vertical Bronze Axis Rule beside headline on desktop/tablet */}
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleY: 0, opacity: 0 }}
              animate={
                isHeroRevealed
                  ? { scaleY: 1, opacity: 1 }
                  : { scaleY: 0, opacity: 0 }
              }
              transition={{
                duration: shouldReduceMotion ? 0.1 : 0.95,
                delay: curtainComplete ? 0.05 : 0.22,
                ease: CINEMA_EASE,
              }}
              className={`hidden sm:block absolute left-0 top-3 bottom-3 w-px bg-gradient-to-b ${
                theme === 'dark'
                  ? 'from-[var(--dk-accent)] via-[var(--dk-accent-70)]'
                  : 'from-[#C8A274] via-[#C8A274]/55'
              } to-transparent origin-top`}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                aria-live="polite"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHeroRevealed ? 1 : 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                transition={{ duration: shouldReduceMotion ? 0.2 : 0.45, ease: CINEMA_EASE }}
                className="space-y-3"
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                  animate={
                    isHeroRevealed ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.1 : 0.65,
                    delay: curtainComplete ? 0.04 : 0.24,
                    ease: CINEMA_EASE,
                  }}
                  className="flex items-center gap-3"
                >
                  <p
                    className={`font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase tabular-nums ${accentColor}`}
                  >
                    {slide.eyebrow}
                  </p>
                  <motion.span
                    aria-hidden="true"
                    initial={shouldReduceMotion ? false : { scaleX: 0 }}
                    animate={isHeroRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.1 : 0.72,
                      delay: curtainComplete ? 0.08 : 0.3,
                      ease: CINEMA_EASE,
                    }}
                    className={`hidden sm:block w-14 h-px ${
                      theme === 'dark' ? 'bg-[var(--dk-accent-70)]' : 'bg-[#C8A274]/65'
                    } origin-left`}
                  />
                </motion.div>

                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.65rem] font-light leading-[0.95] text-[#FAF8F4]">
                  <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                    <motion.span
                      className="block"
                      initial={
                        shouldReduceMotion
                          ? false
                          : { y: '112%', letterSpacing: '0.025em', opacity: 0.01 }
                      }
                      animate={
                        isHeroRevealed
                          ? { y: '0%', letterSpacing: '-0.025em', opacity: 1 }
                          : { y: '112%', letterSpacing: '0.025em', opacity: 0.01 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.1 : 0.88,
                        delay: curtainComplete ? 0.08 : 0.32,
                        ease: CINEMA_EASE,
                      }}
                    >
                      {slide.headlineLine1}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pt-[0.04em] -mt-[0.04em] pb-[0.14em] -mb-[0.14em] pr-[0.08em] -mr-[0.08em]">
                    <motion.span
                      className="block italic text-[#FAF8F4]/92"
                      initial={
                        shouldReduceMotion
                          ? false
                          : { y: '112%', letterSpacing: '0.025em', opacity: 0.01 }
                      }
                      animate={
                        isHeroRevealed
                          ? { y: '0%', letterSpacing: '-0.025em', opacity: 1 }
                          : { y: '112%', letterSpacing: '0.025em', opacity: 0.01 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.1 : 0.9,
                        delay: curtainComplete ? 0.16 : 0.42,
                        ease: CINEMA_EASE,
                      }}
                    >
                      {slide.headlineLine2}
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={isHeroRevealed ? { opacity: 0.88, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.1 : 0.65,
                    delay: curtainComplete ? 0.2 : 0.54,
                    ease: CINEMA_EASE,
                  }}
                  className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#D6CEC2] pt-1"
                >
                  Architecture / Construction / Interiors
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Split: Left Practice Statement · Right Action CTA + 4-Slide Rail */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={isHeroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.78,
              delay: curtainComplete ? 0.1 : 0.62,
              ease: CINEMA_EASE,
            }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10 pointer-events-auto"
          >
            {/* Bottom-Left Description */}
            <div className="max-w-md space-y-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${slide.id}-desc`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: CINEMA_EASE }}
                  className="space-y-1.5"
                >
                  <p className="text-xs sm:text-sm text-[#E5DDD0]/92 leading-relaxed">
                    {slide.description}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#C9C1B5]/75">
                    {slide.metadata}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom-Right Primary CTA + Compact Slide Indicators & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between lg:justify-end gap-4 sm:gap-7">
              {/* Slide Indicators */}
              <div
                className="flex items-end gap-2.5 sm:gap-3"
                role="tablist"
                aria-label="Hero architectural slides"
              >
                {HERO_SLIDES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${item.index}: ${item.eyebrow}`}
                      onClick={() => setActiveIndex(idx)}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={isHeroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{
                        duration: 0.5,
                        delay: curtainComplete ? 0 : 0.66 + idx * 0.05,
                        ease: CINEMA_EASE,
                      }}
                      className="group w-11 sm:w-12 text-left space-y-1.5 py-2 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#FAF8F4]"
                    >
                      <span
                        className={`block font-mono text-[10px] tabular-nums transition-colors ${
                          isActive
                            ? 'text-[#FAF8F4] font-medium'
                            : 'text-[#FAF8F4]/45 group-hover:text-[#FAF8F4]/85'
                        }`}
                      >
                        {item.index}
                      </span>
                      <div className="relative h-px w-full bg-[#FAF8F4]/25 overflow-hidden">
                        {isActive && (
                          <motion.div
                            key={`${item.id}-${isHoldActive ? 'hold' : 'roll'}-${curtainComplete ? 'live' : 'wait'}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration:
                                isHoldActive || shouldReduceMotion || !curtainComplete
                                  ? 0.3
                                  : HERO_SLIDE_DURATION_MS / 1000,
                              ease: 'linear',
                            }}
                            className={`h-full w-full origin-left ${
                              theme === 'dark' ? 'bg-[var(--dk-accent)]' : 'bg-[#FAF8F4]'
                            }`}
                          />
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Prev · Pause/Play · Next · CTA · Scroll */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-[10px] tracking-[0.18em] uppercase text-[#FAF8F4]/82">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="min-h-[44px] sm:min-h-[36px] px-1 inline-flex items-center hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                  aria-pressed={isPaused}
                  className="min-h-[44px] sm:min-h-[36px] px-1 inline-flex items-center gap-1 hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="min-h-[44px] sm:min-h-[36px] px-1 inline-flex items-center hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Next
                </button>

                <Link
                  to={slide.ctaPath}
                  className={`group inline-flex items-center gap-2 min-h-[40px] border px-3.5 py-1.5 transition-colors whitespace-nowrap ${
                    theme === 'dark'
                      ? 'border-[var(--dk-border-strong)] hover:border-[var(--dk-accent)] bg-[var(--dk-canvas-65)] hover:bg-[var(--dk-accent-strong)] text-[var(--dk-ink)]'
                      : 'border-[#FAF8F4]/35 hover:border-[#C8A274] bg-[#000000]/40 hover:bg-[#C8A274] text-[#FAF8F4] hover:text-[#161618]'
                  }`}
                >
                  <span>{slide.ctaLabel}</span>
                  <ChevronRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <button
                  type="button"
                  onClick={scrollToIntro}
                  aria-label="Scroll to studio introduction"
                  className={`min-h-[44px] sm:min-h-[36px] px-1 inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${accentColor} hover:text-[#FAF8F4]`}
                >
                  <span>Scroll</span>
                  <ArrowDown className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
