import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Expand, X, ZoomIn, ZoomOut } from 'lucide-react';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const DRAWING_CATEGORIES = ['All', 'Plans', 'Elevations & Sections', 'Axonometrics & Details'];

const ARCHITECTURAL_DRAWINGS = [
  {
    id: 'site-plan',
    category: 'Plans',
    code: 'A-100',
    title: 'Site & Courtyard Datum Plan',
    status: 'Illustrative Study',
    description:
      'Establishes perimeter setback lines, pedestrian arrival axis, courtyard planting cutouts, and east reflecting water plane.',
    renderSvg: () => (
      <g>
        <rect x="70" y="55" width="660" height="370" fill="none" stroke="#231F1B" strokeWidth="1.5" strokeDasharray="8 5" />
        <rect x="150" y="130" width="330" height="190" fill="rgba(35,31,27,0.08)" stroke="#231F1B" strokeWidth="2" />
        <rect x="240" y="175" width="140" height="100" fill="#FAF8F4" stroke="#8C6B4A" strokeWidth="1.5" />
        <rect x="495" y="195" width="145" height="110" fill="rgba(140,107,74,0.16)" stroke="#8C6B4A" strokeWidth="1.5" />
        <line x1="210" y1="320" x2="210" y2="415" stroke="#8C6B4A" strokeWidth="2" strokeDasharray="4 3" />
        <text x="255" y="230" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="11">COURTYARD</text>
        <text x="512" y="255" fill="#8C6B4A" fontFamily="IBM Plex Mono, monospace" fontSize="11">WATER BASIN</text>
        <text x="86" y="82" fill="#6E655B" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">SITE BOUNDARY · ILLUSTRATIVE STUDY</text>
      </g>
    ),
  },
  {
    id: 'ground-floor-plan',
    category: 'Plans',
    code: 'A-101',
    title: 'Ground Level Spatial Plan',
    status: 'Illustrative Study',
    description:
      'Zoned living gallery, vertical circulation core, service wing, and full-width sliding glazing threshold opening onto terrace deck.',
    renderSvg: () => (
      <g>
        <rect x="130" y="105" width="540" height="260" fill="none" stroke="#231F1B" strokeWidth="3" />
        <rect x="195" y="145" width="105" height="90" fill="rgba(35,31,27,0.12)" stroke="#231F1B" strokeWidth="2" />
        <line x1="340" y1="105" x2="340" y2="290" stroke="#231F1B" strokeWidth="1.5" />
        <line x1="130" y1="295" x2="670" y2="295" stroke="#8C6B4A" strokeWidth="2.5" strokeDasharray="6 4" />
        <text x="215" y="195" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="11">CORE</text>
        <text x="415" y="205" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="11">LIVING GALLERY</text>
        <text x="330" y="340" fill="#8C6B4A" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">GLAZING THRESHOLD &amp; TERRACE</text>
      </g>
    ),
  },
  {
    id: 'south-elevation',
    category: 'Elevations & Sections',
    code: 'A-201',
    title: 'South Pavilion Elevation',
    status: 'Illustrative Study',
    description:
      'Horizontal roof plane projection, vertical solar brise-soleil rhythm, recessed glazing line, and basalt water plinth.',
    renderSvg: () => (
      <g>
        <line x1="70" y1="360" x2="730" y2="360" stroke="#231F1B" strokeWidth="2" />
        <rect x="120" y="130" width="560" height="24" fill="#231F1B" />
        <rect x="145" y="235" width="490" height="16" fill="#524B43" />
        {[170, 195, 220, 245, 270, 295, 320, 345].map((x) => (
          <line key={x} x1={x} y1="154" x2={x} y2="235" stroke="#8C6B4A" strokeWidth="2" />
        ))}
        <rect x="370" y="154" width="230" height="81" fill="rgba(140,107,74,0.1)" stroke="#231F1B" strokeWidth="1" />
        <rect x="160" y="251" width="380" height="109" fill="none" stroke="#231F1B" strokeWidth="1.5" />
        <text x="125" y="114" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="11">CANTILEVERED ROOF PLANE</text>
      </g>
    ),
  },
  {
    id: 'courtyard-section',
    category: 'Elevations & Sections',
    code: 'A-302',
    title: 'Cross-Section BB — Courtyard Light',
    status: 'Illustrative Study',
    description:
      'Cut through double-height interior atrium, roof skylight lantern, and adjacent open-sky planted courtyard.',
    renderSvg: () => (
      <g>
        <line x1="60" y1="360" x2="740" y2="360" stroke="#231F1B" strokeWidth="2" />
        <rect x="120" y="140" width="260" height="220" fill="none" stroke="#231F1B" strokeWidth="2.5" />
        <rect x="200" y="116" width="100" height="24" fill="rgba(140,107,74,0.22)" stroke="#8C6B4A" strokeWidth="1.5" />
        <line x1="250" y1="120" x2="250" y2="355" stroke="#8C6B4A" strokeWidth="1.5" strokeDasharray="4 4" />
        <rect x="520" y="210" width="140" height="150" fill="none" stroke="#231F1B" strokeWidth="2.5" />
        <text x="190" y="98" fill="#8C6B4A" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">SKYLIGHT APERTURE</text>
        <text x="410" y="340" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">COURTYARD</text>
      </g>
    ),
  },
  {
    id: 'roof-skylight-plan',
    category: 'Plans',
    code: 'A-104',
    title: 'Roof Plan & Parapet Geometry',
    status: 'Illustrative Study',
    description:
      'Sloped flat roof drainage falls, perimeter coping flashing, and central daylight skylight lantern.',
    renderSvg: () => (
      <g>
        <rect x="130" y="110" width="540" height="250" fill="rgba(35,31,27,0.05)" stroke="#231F1B" strokeWidth="2.5" />
        <rect x="330" y="185" width="160" height="95" fill="#FAF8F4" stroke="#8C6B4A" strokeWidth="2" />
        <line x1="130" y1="110" x2="330" y2="185" stroke="rgba(35,31,27,0.3)" strokeDasharray="4 4" />
        <line x1="670" y1="110" x2="490" y2="185" stroke="rgba(35,31,27,0.3)" strokeDasharray="4 4" />
        <line x1="130" y1="360" x2="330" y2="280" stroke="rgba(35,31,27,0.3)" strokeDasharray="4 4" />
        <line x1="670" y1="360" x2="490" y2="280" stroke="rgba(35,31,27,0.3)" strokeDasharray="4 4" />
        <text x="348" y="236" fill="#231F1B" fontFamily="IBM Plex Mono, monospace" fontSize="11">SKYLIGHT BAY</text>
      </g>
    ),
  },
  {
    id: 'axonometric-facade',
    category: 'Axonometrics & Details',
    code: 'A-401',
    title: 'Axonometric Massing & Facade Fins',
    status: 'Illustrative Study',
    description:
      'Three-dimensional relationship between cantilevered roof slab, vertical solar louvres, and recessed glazing envelope.',
    renderSvg: () => (
      <g>
        <polygon points="180,275 420,335 610,235 370,180" fill="rgba(35,31,27,0.07)" stroke="#231F1B" strokeWidth="1.5" />
        <polygon points="180,165 420,225 610,125 370,70" fill="rgba(140,107,74,0.16)" stroke="#231F1B" strokeWidth="2" />
        {[210, 245, 280, 315, 350, 385].map((x, idx) => (
          <line key={x} x1={x} y1={175 + idx * 8} x2={x} y2={282 + idx * 8} stroke="#8C6B4A" strokeWidth="2" />
        ))}
        <text x="190" y="370" fill="#6E655B" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">
          AXONOMETRIC SHADING &amp; OVERHANG STUDY
        </text>
      </g>
    ),
  },
];

export function ArchitecturalDrawingLibrary() {
  const [category, setCategory] = useState('All');
  const [activeId, setActiveId] = useState(ARCHITECTURAL_DRAWINGS[0].id);
  const [zoom, setZoom] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useRef(null);

  const filtered =
    category === 'All'
      ? ARCHITECTURAL_DRAWINGS
      : ARCHITECTURAL_DRAWINGS.filter((d) => d.category === category);

  const activeDrawing =
    filtered.find((d) => d.id === activeId) ?? filtered[0] ?? ARCHITECTURAL_DRAWINGS[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (modalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!modalOpen && dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  return (
    <section
      aria-label="Architectural Drawing Library"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                07 · Architectural Drawing Library
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Plans, sections and</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                axonometric studies.
              </RevealLine>
            </h2>
          </div>

          {/* Drawing Category Filter */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter architectural drawings">
            {DRAWING_CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                      : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <DraftRule tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sheet List */}
          <div className="lg:col-span-4 space-y-2.5">
            {filtered.map((dwg) => {
              const active = dwg.id === activeDrawing.id;
              return (
                <button
                  key={dwg.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveId(dwg.id);
                    setZoom(1);
                  }}
                  className={`w-full text-left border p-4 transition-colors cursor-pointer space-y-1 ${
                    active
                      ? 'bg-[#FFFFFF] border-[#8C6B4A]'
                      : 'bg-[#FAF8F4] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#8C6B4A]">{dwg.code}</span>
                    <span className="text-[#6E655B]">{dwg.category}</span>
                  </div>
                  <h3 className="font-display text-xl font-normal text-[#231F1B]">{dwg.title}</h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E655B]">
                    {dwg.status}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Drawing Viewer */}
          <div className="lg:col-span-8 space-y-4">
            <div className="border border-[#231F1B]/18 bg-[#FAF8F4]">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#231F1B]/12 font-mono text-[11px]">
                <span className="text-[#231F1B] font-medium">
                  {activeDrawing.code} · {activeDrawing.title}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Zoom out architectural drawing"
                    disabled={zoom <= 1}
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                    className="border border-[#231F1B]/20 p-1.5 text-[#231F1B] disabled:opacity-35 cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="tabular-nums w-10 text-center">{zoom.toFixed(1)}x</span>
                  <button
                    type="button"
                    aria-label="Zoom in architectural drawing"
                    disabled={zoom >= 2.5}
                    onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                    className="border border-[#231F1B]/20 p-1.5 text-[#231F1B] disabled:opacity-35 cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-1 border border-[#231F1B]/20 px-2.5 py-1 text-[#231F1B] hover:bg-[#231F1B] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    <Expand className="w-3 h-3" aria-hidden="true" />
                    Inspect
                  </button>
                </div>
              </div>

              <div className="overflow-auto max-h-[460px] bg-[#F4F0E8]">
                <div
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
                  className="transition-transform duration-200"
                >
                  <svg
                    viewBox="0 0 800 480"
                    role="img"
                    aria-label={`${activeDrawing.title} (${activeDrawing.status})`}
                    className="w-full h-auto block"
                  >
                    <defs>
                      <pattern id={`arch-grid-${activeDrawing.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(35,31,27,0.06)" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="800" height="480" fill={`url(#arch-grid-${activeDrawing.id})`} />
                    {activeDrawing.renderSvg()}
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#524B43]">
              <p>{activeDrawing.description}</p>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C6B4A] hover:text-[#231F1B] shrink-0"
              >
                <ArrowUp className="w-3 h-3" aria-hidden="true" />
                Back to Overview
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full Drawing Inspection Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setModalOpen(false)}
        aria-label="Full architectural drawing inspection"
        className="m-auto w-[min(1080px,94vw)] bg-[#F4F0E8] text-[#231F1B] border border-[#231F1B]/20 p-0 shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#231F1B]/12 bg-[#FAF8F4]">
          <span className="font-mono text-xs uppercase tracking-[0.14em]">
            {activeDrawing.code} · {activeDrawing.title} ({activeDrawing.status})
          </span>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="inline-flex items-center gap-1 text-xs font-medium hover:text-[#8C6B4A] cursor-pointer"
          >
            Close
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6">
          <svg viewBox="0 0 800 480" className="w-full h-auto block">
            {activeDrawing.renderSvg()}
          </svg>
          <p className="text-sm text-[#524B43] mt-4">{activeDrawing.description}</p>
        </div>
      </dialog>
    </section>
  );
}
