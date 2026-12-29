import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT } from '../../data/studio.js';
import { useStudio } from '../../context/studioContextStore.js';
import { smoothScrollBy, smoothScrollTo } from '../../lib/smoothScroll.js';

const QuoteModal = lazy(() =>
  import('../ui/QuoteModal.jsx').then((mod) => ({ default: mod.QuoteModal }))
);
import {
  HERO_PIECE_ORDER,
  LEDGE,
  NIGHT,
  P_ARR,
  PAN,
  S_ARR,
  clamp,
  createHeroPieces,
  loadImage,
  lut,
} from '../../lib/heroMath.js';
import { createHeroWebGLRenderer } from '../../lib/heroWebgl.js';

/**
 * Split-curtain architectural hero using WebGL2 slice shaders with 2D canvas fallback.
 */
export function HeroSection({
  dayImage = HERO_CONTENT.dayImage,
  nightImage,
  facadeImage,
  bandImage = HERO_CONTENT.bandImage,
  title = HERO_CONTENT.title,
  bandTitle = HERO_CONTENT.bandTitle,
  scrollLabel = HERO_CONTENT.scrollLabel,
  ctaLabel = HERO_CONTENT.ctaLabel,
  ctaTargetId = HERO_CONTENT.ctaTargetId,
  onCtaClick,
  isPageHero = false,
}) {
  const { scrollToSection } = useStudio();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const resolvedDay = dayImage || HERO_CONTENT.dayImage;
  const resolvedNight =
    nightImage || (resolvedDay === HERO_CONTENT.dayImage ? resolvedDay : resolvedDay);
  const resolvedFacade =
    facadeImage || (isPageHero ? resolvedDay : HERO_CONTENT.facadeImage);
  const isSamePlate = resolvedNight === resolvedDay ? 1.0 : 0.0;

  const trackRef = useRef(null);
  const heroRef = useRef(null);
  const layersRef = useRef(null);
  const bandRef = useRef(null);
  const halfLRef = useRef(null);
  const halfRRef = useRef(null);
  const facLRef = useRef(null);
  const facRRef = useRef(null);
  const worldRef = useRef(null);
  const plateDayRef = useRef(null);
  const plateNightRef = useRef(null);
  const introOverlayRef = useRef(null);
  const cueRef = useRef(null);

  const handlePrimaryAction = () => {
    if (typeof onCtaClick === 'function') {
      onCtaClick();
      return;
    }
    if (ctaTargetId && document.getElementById(ctaTargetId)) {
      scrollToSection(ctaTargetId);
      return;
    }
    const trackEl = trackRef.current;
    if (trackEl) {
      smoothScrollTo(trackEl.offsetTop + trackEl.offsetHeight - 40, {
        duration: 1.0,
      });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    const hero = heroRef.current;
    const layers = layersRef.current;
    const band = bandRef.current;
    const halfL = halfLRef.current;
    const halfR = halfRRef.current;
    const facL = facLRef.current;
    const facR = facRRef.current;
    const world = worldRef.current;
    const plateDay = plateDayRef.current;
    const plateNight = plateNightRef.current;
    const introOverlay = introOverlayRef.current;
    const cue = cueRef.current;

    if (
      !track ||
      !hero ||
      !layers ||
      !band ||
      !halfL ||
      !halfR ||
      !facL ||
      !facR ||
      !world ||
      !plateDay ||
      !plateNight
    ) {
      return undefined;
    }

    halfL.style.display = halfR.style.display = '';
    halfL.style.transform = halfR.style.transform = '';
    layers.style.clipPath = '';
    layers.style.transform = '';
    world.classList.remove('on');

    const reduced = Boolean(
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    );
    const isMobileViewport = window.innerWidth <= 809;

    if (isMobileViewport) {
      halfL.style.display = halfR.style.display = 'none';
      layers.style.display = 'none';
      band.style.display = 'none';
      world.classList.add('on');
      if (cue) cue.style.opacity = '1';

      if (reduced) {
        if (introOverlay) introOverlay.style.opacity = '1';
        window.dispatchEvent(new CustomEvent('korda-video-ready'));
        return undefined;
      }

      hero.classList.add('is-mobile-intro');
      hero.classList.remove('is-mobile-revealed');

      const revealMobile = () => {
        window.requestAnimationFrame(() => {
          hero.classList.add('is-mobile-revealed');
        });
      };

      const loaderEl = document.querySelector('.archea-loader-overlay');
      let fallbackTimer = 0;
      if (!loaderEl) {
        fallbackTimer = window.setTimeout(revealMobile, 60);
      } else {
        window.addEventListener('korda-curtain-lifted', revealMobile, { once: true });
        fallbackTimer = window.setTimeout(revealMobile, 1900);
      }

      window.dispatchEvent(new CustomEvent('korda-video-ready'));
      return () => {
        window.clearTimeout(fallbackTimer);
        window.removeEventListener('korda-curtain-lifted', revealMobile);
        hero.classList.remove('is-mobile-intro', 'is-mobile-revealed');
      };
    }
    const pieces = createHeroPieces();

    let width = 0;
    let height = 0;
    let ph = 0;
    let pw = 0;
    let px = 0;
    let trackTop = 0;
    let trackSpan = 1;
    let gap = 0;
    let fw = 0;
    let fh = 0;
    let dpr = 1;

    const imgs = {};
    let ready = false;
    let fallback = false;
    let introStart = null;
    let glRenderer = null;
    let sCur = 0;
    let sVel = 0;
    let raf = 0;
    let last = 0;
    let blocksGone = false;
    let disposed = false;
    let els2d = [];

    function build2dSlices() {
      els2d.forEach((item) => item.div.remove());
      els2d = [];
      pieces.forEach((piece) => {
        const c0 = clamp(piece.ea, 0, 1);
        const c1 = clamp(piece.eb, 0, 1);
        const sliceW = (c1 - c0) * pw;
        if (sliceW <= 0) return;

        const div = document.createElement('div');
        div.className = 'ceiling-piece2d';
        div.style.left = `${px + c0 * pw}px`;
        div.style.width = `${sliceW}px`;
        div.style.height = `${ph}px`;

        const dayCanvas = document.createElement('canvas');
        const nightCanvas = document.createElement('canvas');
        [dayCanvas, nightCanvas].forEach((canvas) => {
          canvas.width = Math.max(1, Math.round(sliceW * dpr));
          canvas.height = Math.max(1, Math.round(ph * dpr));
        });

        dayCanvas
          .getContext('2d')
          .drawImage(
            imgs.day,
            c0 * imgs.day.naturalWidth,
            0,
            (c1 - c0) * imgs.day.naturalWidth,
            imgs.day.naturalHeight,
            0,
            0,
            dayCanvas.width,
            dayCanvas.height
          );
        nightCanvas
          .getContext('2d')
          .drawImage(
            imgs.night,
            c0 * imgs.night.naturalWidth,
            0,
            (c1 - c0) * imgs.night.naturalWidth,
            imgs.night.naturalHeight,
            0,
            0,
            nightCanvas.width,
            nightCanvas.height
          );

        div.appendChild(dayCanvas);
        div.appendChild(nightCanvas);
        layers.appendChild(div);
        els2d.push({ div, night: nightCanvas, piece });
      });
    }

    function render2dSlices(night, pan) {
      const zoom = 1 + pan * 0.085;
      layers.style.transformOrigin = '50% 22%';
      layers.style.transform = `scale(${zoom}) translate3d(0,${pan * 0.02 * height}px,0)`;
      els2d.forEach((item) => {
        item.night.style.opacity = String(night);
        item.div.style.transform = `translate3d(${item.piece.off}px,0,0)`;
      });
    }

    function layout() {
      width = hero.clientWidth || window.innerWidth;
      height = hero.clientHeight || window.innerHeight;
      const maxDpr = width <= 809 ? 1.25 : 1.5;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      trackTop = track.offsetTop;
      trackSpan = Math.max(1, track.offsetHeight - height);

      const ratio =
        imgs.day?.naturalWidth && imgs.day?.naturalHeight
          ? imgs.day.naturalWidth / imgs.day.naturalHeight
          : 1.5;
      ph = Math.max(width / ratio, height);
      pw = ratio * ph;
      px = (width - pw) / 2;

      const facRatio =
        imgs.facade?.naturalWidth && imgs.facade?.naturalHeight
          ? imgs.facade.naturalWidth / imgs.facade.naturalHeight
          : 1.5;
      gap = (8.5 / 664) * width;
      fw = Math.max(width, height * facRatio);
      fh = fw / facRatio;

      halfL.style.width = halfR.style.width = `${Math.max(0, width / 2 - gap)}px`;
      [facL, facR].forEach((img) => {
        img.style.width = `${fw}px`;
        img.style.height = `${fh}px`;
        img.style.top = `${(height - fh) / 2}px`;
      });
      facL.style.left = `${width / 2 - gap - fw / 2}px`;
      facR.style.left = `${-fw / 2}px`;

      band.style.height = `${Math.max(144, (1 - 0.799 + 0.03) * height)}px`;

      pieces.forEach((piece) => {
        const x0 = Math.max(0, px + piece.a * pw);
        const x1 = Math.min(width, px + piece.b * pw);
        if (x1 <= x0 || (x0 <= width / 2 && x1 >= width / 2)) {
          piece.travel = 0;
          piece.dir = 1;
          return;
        }
        const centerNorm = (x0 + x1) / 2 / width;
        piece.travel = 0.93 * Math.abs(centerNorm - 0.5) * width;
        piece.dir = centerNorm < 0.5 ? 1 : -1;
      });

      if (fallback) {
        [plateDay, plateNight].forEach((img) => {
          img.style.left = `${px}px`;
          img.style.width = `${pw}px`;
          img.style.height = `${ph}px`;
        });
      }

      if (ready && !fallback) {
        if (glRenderer) {
          glRenderer.resize(Math.round(width * dpr), Math.round(height * dpr));
        } else {
          build2dSlices();
        }
      }
    }

    function applyFrame(timelineSec, scrollProg) {
      const key = 113 + scrollProg * 35;
      const night = lut(NIGHT, 113, key);
      const pan = lut(PAN, 116, key);
      const ledge = lut(LEDGE, 137, key);

      if (fallback) {
        const zoom = 1 + pan * 0.085;
        plateNight.style.opacity = String(night);
        world.style.transformOrigin = '50% 22%';
        world.style.transform = `scale(${zoom}) translate3d(0,${pan * 0.02 * height}px,0)`;
      } else {
        if (!reduced) {
          const splitRatio = lut(S_ARR, 0, timelineSec * 30);
          const tx = splitRatio * width;
          if (tx > width / 2 + 2) {
            if (!blocksGone) {
              halfL.style.display = halfR.style.display = 'none';
              blocksGone = true;
              layers.style.clipPath = 'none';
            }
          } else {
            halfL.style.transform = `translate3d(${-tx}px,0,0)`;
            halfR.style.transform = `translate3d(${tx}px,0,0)`;
            const hw = (8.5 / 664 + splitRatio - 8 / 664) * width;
            const clipX = Math.max(0, width / 2 - hw);
            layers.style.clipPath = `inset(0 ${clipX}px 0 ${clipX}px)`;
          }
        }

        pieces.forEach((piece) => {
          if (reduced || piece.travel === 0) {
            piece.off = 0;
            return;
          }
          const lead = Math.max(0, 0.25 * (0.41 - piece.travel / width));
          const pProgress = lut(P_ARR, 0, (timelineSec + lead) * 30);
          piece.off = piece.dir * (1 - pProgress) * piece.travel;
        });

        if (glRenderer) {
          glRenderer.render({ px, pw, ph, width, height, pan, night });
        } else {
          render2dSlices(night, pan);
        }
      }

      band.style.transform = `translate3d(0,${ledge * height}px,0)`;

      const introReveal = reduced || fallback ? 1 : clamp((timelineSec - 0.55) / 0.45, 0, 1);
      const scrollFade = clamp(1 - scrollProg * 4.2, 0, 1);
      const overlayAlpha = introReveal * scrollFade;

      if (introOverlay) {
        introOverlay.style.opacity = String(overlayAlpha);
        introOverlay.style.transform = `translate3d(0,${(1 - introReveal) * 14}px,0)`;
        introOverlay.style.pointerEvents = overlayAlpha > 0.15 ? 'auto' : 'none';
      }
      if (cue) {
        cue.style.opacity = String(overlayAlpha);
        cue.style.pointerEvents = overlayAlpha > 0.15 ? 'auto' : 'none';
      }
    }

    function step(now) {
      raf = 0;
      if (disposed) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      let timelineSec = Infinity;
      let introDone = true;
      if (!reduced && !fallback && introStart !== null) {
        timelineSec = ((now - introStart) / 1000) * 0.85 - 0.16;
        introDone = timelineSec >= 1.17;
      } else if (!reduced && !fallback) {
        timelineSec = -1;
        introDone = false;
      }

      const lenis = window.__lenis;
      const sy = lenis ? lenis.scroll : window.scrollY;
      if (introDone && sy > trackTop + trackSpan + 80) {
        if (sCur !== 1) {
          sCur = 1;
          sVel = 0;
          applyFrame(timelineSec, 1);
        }
        return;
      }

      const target = introDone ? clamp((sy - trackTop) / trackSpan, 0, 1) : 0;
      let settled = true;
      if (reduced || fallback || (introDone && lenis)) {
        sCur = target;
        sVel = 0;
      } else {
        const springOmega = 11;
        const accel = springOmega * springOmega * (target - sCur) - 2 * springOmega * sVel;
        sVel += accel * dt;
        sCur += sVel * dt;
        if (Math.abs(target - sCur) < 1e-4 && Math.abs(sVel) < 1e-4) {
          sCur = target;
          sVel = 0;
        } else {
          settled = false;
        }
      }

      applyFrame(timelineSec, sCur);
      if (!introDone || !settled) kick();
    }

    function kick() {
      if (!raf && !disposed) raf = window.requestAnimationFrame(step);
    }

    function requestRun() {
      if ((ready || fallback) && !raf) {
        last = performance.now();
        kick();
      }
    }

    function onLenisScroll() {
      if (!ready && !fallback) return;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      step(performance.now());
    }

    function beginIntro() {
      if (disposed || introStart !== null) return;
      introStart = window.scrollY > 80 ? performance.now() - 4000 : performance.now();
      requestRun();
    }

    function startFallback() {
      if (disposed || ready || fallback) return;
      fallback = true;
      halfL.style.display = halfR.style.display = 'none';
      blocksGone = true;
      plateDay.src = resolvedDay;
      plateNight.src = resolvedNight;
      world.classList.add('on');
      band.style.backgroundImage = `url("${bandImage}")`;
      layout();
      requestRun();
    }

    layout();
    const safetyTimer = window.setTimeout(startFallback, 9000);
    let curtainTimer = 0;

    const onCurtainLift = () => {
      if (ready && !fallback) beginIntro();
    };
    window.addEventListener('korda-curtain-lifted', onCurtainLift, { once: true });

    Promise.all([
      loadImage(resolvedDay),
      loadImage(resolvedNight),
      loadImage(resolvedFacade),
      loadImage(bandImage),
    ])
      .then(([dayImg, nightImg, facImg, bandImg]) => {
        if (disposed || fallback) return;
        window.clearTimeout(safetyTimer);
        imgs.day = dayImg;
        imgs.night = nightImg;
        imgs.facade = facImg;
        facL.src = facR.src = facImg.src;
        band.style.backgroundImage = `url("${bandImg.src}")`;
        glRenderer = createHeroWebGLRenderer({
          container: layers,
          pieces,
          pieceOrder: HERO_PIECE_ORDER,
          dayImage: imgs.day,
          nightImage: imgs.night,
          isSamePlate,
        });
        ready = true;
        layout();

        if (reduced) {
          halfL.style.display = halfR.style.display = 'none';
          blocksGone = true;
          layers.style.clipPath = 'none';
          beginIntro();
          return;
        }

        last = performance.now();
        if (window.scrollY > 80) {
          beginIntro();
          return;
        }
        applyFrame(-1, 0);

        const loaderEl = document.querySelector('.archea-loader-overlay');
        if (!loaderEl) {
          beginIntro();
        } else {
          curtainTimer = window.setTimeout(beginIntro, 2400);
        }
      })
      .catch(() => {
        window.clearTimeout(safetyTimer);
        startFallback();
      });

    let resizeTimer = 0;
    let lastResizeWidth = window.innerWidth;
    const onResize = () => {
      const nextWidth = window.innerWidth;
      if (nextWidth <= 809 && nextWidth === lastResizeWidth) return;
      lastResizeWidth = nextWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        layout();
        requestRun();
      }, 120);
    };

    let unbindLenis = null;
    const attachLenis = () => {
      if (unbindLenis) unbindLenis();
      const lenis = window.__lenis;
      if (lenis && typeof lenis.on === 'function') {
        unbindLenis = lenis.on('scroll', onLenisScroll);
      }
    };
    attachLenis();

    window.addEventListener('korda-lenis-ready', attachLenis);
    window.addEventListener('scroll', requestRun, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      disposed = true;
      window.clearTimeout(safetyTimer);
      window.clearTimeout(curtainTimer);
      window.clearTimeout(resizeTimer);
      if (raf) window.cancelAnimationFrame(raf);
      if (unbindLenis) unbindLenis();
      window.removeEventListener('korda-lenis-ready', attachLenis);
      window.removeEventListener('korda-curtain-lifted', onCurtainLift);
      window.removeEventListener('scroll', requestRun);
      window.removeEventListener('resize', onResize);
      els2d.forEach((item) => item.div.remove());
      glRenderer?.dispose();
    };
  }, [resolvedDay, resolvedNight, resolvedFacade, bandImage, isSamePlate]);

  return (
    <section
      id={isPageHero ? undefined : 'home'}
      data-section={!isPageHero ? true : undefined}
      ref={trackRef}
      className={`ceiling-track ${isPageHero ? 'is-page' : ''}`}
    >
      <div ref={heroRef} className="hero ceiling-hero">
        <div ref={worldRef} className="ceiling-world">
          <img
            ref={plateDayRef}
            src={resolvedDay}
            alt={title}
            width={1600}
            height={1067}
            decoding="async"
            fetchPriority="high"
          />
          <img
            ref={plateNightRef}
            src={resolvedNight}
            alt=""
            width={1600}
            height={1067}
            decoding="async"
            style={{ opacity: 0 }}
          />
        </div>

        <div ref={layersRef} className="ceiling-layers" />
        <div className="ceiling-bottom-vignette" aria-hidden="true" />

        <div ref={introOverlayRef} className="ceiling-intro-overlay">
          {!isPageHero ? (
            <>
              <div className="ceiling-intro-copy">
                <h1 className="ceiling-intro-heading ceiling-intro-heading--statement">
                  {HERO_CONTENT.titleLine1}
                  <br />
                  {HERO_CONTENT.titleLine2}
                </h1>
                <div className="ceiling-hero-cta-cluster">
                  <button
                    type="button"
                    className="ceiling-cluster-btn is-primary"
                    onClick={() => setQuoteOpen(true)}
                  >
                    <span>GET A QUOTE</span>
                  </button>
                  <Link to="/about" className="ceiling-cluster-btn is-navy">
                    <span>OUR STORY</span>
                  </Link>
                  <Link to="/projects" className="ceiling-cluster-btn is-outline">
                    <span>EXPLORE PORTFOLIO</span>
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <button
                ref={cueRef}
                type="button"
                className="ceiling-scroll-cue"
                onClick={() =>
                  smoothScrollBy(window.innerHeight * 0.78, { duration: 1.05 })
                }
              >
                <span>Scroll</span>
                <ArrowDown size={14} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </>
          ) : (
            <div className="ceiling-intro-copy">
              <h2 className="ceiling-intro-heading">{title}</h2>
              <div className="ceiling-intro-actions">
                <button
                  type="button"
                  className="ceiling-intro-cta"
                  onClick={handlePrimaryAction}
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  ref={cueRef}
                  type="button"
                  className="ceiling-scroll-cue"
                  onClick={() =>
                    smoothScrollBy(window.innerHeight * 0.78, { duration: 1.05 })
                  }
                >
                  <span>{scrollLabel}</span>
                  <ArrowDown size={14} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div ref={bandRef} className="ceiling-band">
          <div className="ceiling-band-inner">
            <div className="ceiling-band-meta">
              <button
                type="button"
                className="ceiling-band-cta"
                onClick={handlePrimaryAction}
              >
                <span>{ctaLabel}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 4v16M6 14l6 6 6-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <h2 className="ceiling-title">{bandTitle}</h2>
          </div>
        </div>

        <div ref={halfLRef} className="ceiling-half l">
          <img ref={facLRef} alt="" decoding="async" fetchPriority="high" aria-hidden="true" />
        </div>
        <div ref={halfRRef} className="ceiling-half r">
          <img ref={facRRef} alt="" decoding="async" fetchPriority="high" aria-hidden="true" />
        </div>
      </div>
      {!isPageHero && quoteOpen && (
        <Suspense fallback={null}>
          <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
        </Suspense>
      )}
    </section>
  );
}
