import { useCallback, useId, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { useTheme } from '../../context/ThemeContext.jsx';
import { EditorialReveal, RevealLine } from '../ui/MotionPrimitives.jsx';

export function BlueprintSlider() {
  const { theme } = useTheme();
  const isSiteDark = theme === 'dark';
  const containerRef = useRef(null);
  const rawId = useId().replace(/:/g, '');
  const darkFilterId = `rk-wireframe-dark-${rawId}`;
  const paperFilterId = `rk-wireframe-paper-${rawId}`;
  const gridId = `rk-blueprint-grid-${rawId}`;

  const [splitPercent, setSplitPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [blueprintMode, setBlueprintMode] = useState('dark');

  const updateFromClientX = useCallback((clientX) => {
    const node = containerRef.current;
    if (!node) {
      return;
    }
    const rect = node.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, next)));
  }, []);

  const handlePointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) {
      return;
    }
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplitPercent((prev) => Math.max(4, prev - 4));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplitPercent((prev) => Math.min(96, prev + 4));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSplitPercent(4);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSplitPercent(96);
    }
  };

  const isPaper = blueprintMode === 'paper';

  return (
    <section
      aria-label="Blueprint to built structure comparison"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-y border-[#231F1B]/12"
    >
      {/* Hidden SVG Wireframe CAD Edge-Extraction Filters */}
      <svg className="sr-only" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id={darkFilterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0"
            />
            <feConvolveMatrix
              order="3"
              kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
              divisor="1"
              bias="0"
              edgeMode="duplicate"
              preserveAlpha="true"
            />
            <feComponentTransfer>
              <feFuncR type="gamma" amplitude="2.6" exponent="0.72" offset="0.03" />
              <feFuncG type="gamma" amplitude="2.55" exponent="0.72" offset="0.03" />
              <feFuncB type="gamma" amplitude="2.45" exponent="0.72" offset="0.03" />
            </feComponentTransfer>
          </filter>

          <filter id={paperFilterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0"
            />
            <feConvolveMatrix
              order="3"
              kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
              divisor="1"
              bias="0"
              edgeMode="duplicate"
              preserveAlpha="true"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.96 0.16" />
              <feFuncG type="table" tableValues="0.94 0.14" />
              <feFuncB type="table" tableValues="0.91 0.12" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                Datum To Concrete
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] tracking-[-0.02em] text-[#231F1B]">
              <RevealLine>Drag between drafting</RevealLine>
              <RevealLine delay={0.08} className="italic text-[#6E563E]">
                study and built form.
              </RevealLine>
            </h2>
          </div>
          <EditorialReveal delay={0.14} className="lg:col-span-5 lg:text-right space-y-2">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Slide the axis horizontally — or use the Left and Right arrow keys — to inspect CAD structural wireframes directly against the completed pavilion.
            </p>
          </EditorialReveal>
        </div>

        {/* Interactive Split Comparison Viewport */}
        <div
          ref={containerRef}
          data-cursor="DRAG"
          data-blueprint-mode={blueprintMode}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full aspect-[4/3] sm:aspect-[16/9] min-h-[290px] sm:min-h-0 max-h-[680px] overflow-hidden border border-[#231F1B]/18 bg-[#121315] select-none touch-none"
        >
          {/* Right / Base Layer: Completed Full-Color Sunlit Architectural Plate */}
          <img
            src={GENERATED_MEDIA.heroFallback}
            alt="Finished sunlit cantilevered concrete and travertine pavilion overlooking a reflecting pool"
            loading="lazy"
            decoding="async"
            draggable={false}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center natural-plate transform-gpu"
          />

          {/* Left / Clipped Layer: Crisp Wireframe CAD Drawing (Dark Blueprint or Paper) */}
          <div
            aria-hidden="true"
            data-blueprint-keep="true"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            className={`absolute inset-0 w-full h-full transition-colors duration-300 ${
              isDragging ? 'will-change-[clip-path]' : ''
            } ${
              isPaper ? 'bg-[#F4F0E8]' : 'bg-[#121315]'
            }`}
          >
            <img
              src={GENERATED_MEDIA.heroFallback}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              referrerPolicy="no-referrer"
              style={{
                filter: `url(#${isPaper ? paperFilterId : darkFilterId})`,
              }}
              className={`absolute inset-0 w-full h-full object-cover object-center transform-gpu ${
                isPaper ? 'opacity-72' : 'opacity-92 mix-blend-screen'
              }`}
            />

            {/* Crisp mathematical SVG drafting grid + datum axis overlay */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1200 675"
              preserveAspectRatio="none"
            >
              <defs>
                <pattern id={gridId} width="60" height="60" patternUnits="userSpaceOnUse">
                  <path
                    d="M 60 0 L 0 0 0 60"
                    fill="none"
                    stroke={isPaper ? 'rgba(43,37,31,0.08)' : 'rgba(240,237,230,0.06)'}
                    strokeWidth="0.7"
                  />
                </pattern>
              </defs>
              <rect width="1200" height="675" fill={`url(#${gridId})`} />

              <g
                stroke={isPaper ? 'rgba(43, 37, 31, 0.36)' : 'rgba(240, 237, 230, 0.34)'}
                strokeWidth={isPaper ? '0.9' : '0.8'}
              >
                <line x1="180" y1="0" x2="180" y2="675" strokeDasharray="6 6" />
                <line x1="440" y1="0" x2="440" y2="675" strokeDasharray="6 6" />
                <line x1="700" y1="0" x2="700" y2="675" strokeDasharray="6 6" />
                <line x1="960" y1="0" x2="960" y2="675" strokeDasharray="6 6" />
                <line x1="32" y1="150" x2="1168" y2="150" />
                <line x1="32" y1="425" x2="1168" y2="425" />
                <line x1="32" y1="535" x2="1168" y2="535" strokeDasharray="4 4" />
              </g>

              {/* Datum node dots */}
              <g fill={isPaper ? '#2B251F' : '#F0EDE6'}>
                <circle cx="32" cy="150" r="2.6" />
                <circle cx="32" cy="425" r="2.6" />
                <circle cx="32" cy="535" r="2.6" />
              </g>

              {/* Structural datum markers */}
              <g
                fill={isPaper ? '#2B251F' : '#F0EDE6'}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="11"
                letterSpacing="1.6"
                fontWeight="500"
              >
                <text x="190" y="42">GRID A</text>
                <text x="450" y="42">GRID B</text>
                <text x="710" y="42">GRID C</text>
                <text x="970" y="42">GRID D</text>
                <text x="32" y="138">+4.20 m ROOFLINE</text>
                <text x="32" y="413">±0.00 m FFL</text>
                <text x="32" y="523">-0.45 m BASIN</text>
              </g>
            </svg>
          </div>

          {/* Corner Badges */}
          <div
            data-blueprint-keep="true"
            className={`pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 border px-2 py-1 sm:px-3 sm:py-1.5 font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-colors ${
              isPaper
                ? 'bg-[#FAF8F4]/92 border-[#231F1B]/22 text-[#231F1B]'
                : 'bg-[#161618]/90 border-[#F0EDE6]/24 text-[#F0EDE6]'
            }`}
          >
            {isPaper ? 'Drafting Paper' : 'Wireframe CAD'}
          </div>
          <div
            data-blueprint-keep="true"
            className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 bg-[#161618]/88 border border-[#F0EDE6]/24 px-2 py-1 sm:px-3 sm:py-1.5 font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#F0EDE6]"
          >
            Built Plate
          </div>

          {/* Vertical Hairline Handle with Luminous Bronze Circular Control */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Comparison split position between wireframe CAD drawing and finished building"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(splitPercent)}
            onKeyDown={handleKeyDown}
            style={{ left: `${splitPercent}%` }}
            className="group absolute top-0 bottom-0 -translate-x-1/2 w-1 flex items-center justify-center focus:outline-none focus-visible:outline-none"
          >
            <div
              className={`h-full w-px ${isPaper ? 'bg-[#231F1B]' : 'bg-[#F0EDE6]/85'}`}
              aria-hidden="true"
            />
            <div
              className={`absolute w-11 h-11 rounded-full flex items-center justify-center border-2 transition-transform group-hover:scale-105 group-focus-visible:outline-2 group-focus-visible:outline-offset-4 ${
                isSiteDark
                  ? 'group-focus-visible:outline-[var(--dk-accent)] bg-[var(--dk-canvas)] text-[var(--dk-ink)] border-[var(--dk-accent)] shadow-[0_0_22px_rgba(143,184,164,0.42)]'
                  : isPaper
                    ? 'group-focus-visible:outline-[#C8A274] bg-[#FAF8F4] text-[#231F1B] border-[#231F1B] shadow-md'
                    : 'group-focus-visible:outline-[#C8A274] bg-[#161618] text-[#F0EDE6] border-[#C8A274] shadow-[0_0_22px_rgba(200,162,116,0.4)]'
              }`}
            >
              <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Footer Caption + Drafting Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 text-xs font-mono text-[#6E655B]">
          <span>Elevation wireframe &amp; datum study overlay</span>

          <div className="flex flex-wrap items-center gap-4">
            <div
              className="inline-flex items-center border border-[#231F1B]/16 bg-[#FAF8F4] p-0.5"
              role="group"
              aria-label="Select blueprint drawing style"
            >
              <button
                type="button"
                aria-pressed={!isPaper}
                onClick={() => setBlueprintMode('dark')}
                className={`px-3 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !isPaper
                    ? 'bg-[#231F1B] text-[#FAF8F4]'
                    : 'text-[#524B43] hover:text-[#231F1B]'
                }`}
              >
                Wireframe CAD
              </button>
              <button
                type="button"
                aria-pressed={isPaper}
                onClick={() => setBlueprintMode('paper')}
                className={`px-3 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isPaper
                    ? 'bg-[#231F1B] text-[#FAF8F4]'
                    : 'text-[#524B43] hover:text-[#231F1B]'
                }`}
              >
                Drafting Paper
              </button>
            </div>

            <span className="tabular-nums text-[#231F1B] font-medium">
              Split Axis: {Math.round(splitPercent)}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
