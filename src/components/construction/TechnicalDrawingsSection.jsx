import { useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const DRAWINGS = [
  {
    id: 'foundation-plan',
    code: 'DWG S-101',
    classification: 'Substructure · Illustrative Study',
    title: 'Foundation & Grade Beam Plan',
    scale: '1 : 100',
    description:
      'Isolated pad footings linked by continuous ground tie beams inside a shored perimeter retaining wall, establishing starter-bar grid coordinates.',
    viewBox: '0 0 800 480',
    renderSvg: () => (
      <g>
        {/* Perimeter Retaining Curb */}
        <rect x="90" y="70" width="620" height="340" fill="none" stroke="#FAF8F4" strokeWidth="2.5" />
        <rect x="102" y="82" width="596" height="316" fill="none" stroke="#FAF8F4" strokeWidth="1" strokeDasharray="6 4" />
        {/* Grade Tie Beams */}
        <line x1="170" y1="150" x2="630" y2="150" stroke="#C69E73" strokeWidth="8" opacity="0.55" />
        <line x1="170" y1="330" x2="630" y2="330" stroke="#C69E73" strokeWidth="8" opacity="0.55" />
        <line x1="170" y1="150" x2="170" y2="330" stroke="#C69E73" strokeWidth="8" opacity="0.55" />
        <line x1="325" y1="150" x2="325" y2="330" stroke="#C69E73" strokeWidth="8" opacity="0.55" />
        <line x1="480" y1="150" x2="480" y2="330" stroke="#C69E73" strokeWidth="8" opacity="0.55" />
        <line x1="630" y1="150" x2="630" y2="330" stroke="#C69E73" strokeWidth="8" opacity="0.55" />
        {/* Pad Footings */}
        {[170, 325, 480, 630].map((cx) =>
          [150, 330].map((cy) => (
            <g key={`${cx}-${cy}`}>
              <rect x={cx - 28} y={cy - 28} width="56" height="56" fill="rgba(198,158,115,0.12)" stroke="#FAF8F4" strokeWidth="1.5" />
              <rect x={cx - 8} y={cy - 8} width="16" height="16" fill="#C69E73" />
            </g>
          )),
        )}
        {/* Shear Core Mat */}
        <rect x="255" y="185" width="120" height="110" fill="rgba(250,248,244,0.08)" stroke="#FAF8F4" strokeWidth="2" />
        <text x="272" y="244" fill="#FAF8F4" fontFamily="IBM Plex Mono, monospace" fontSize="12">
          MAT F-01
        </text>
        <text x="115" y="106" fill="#C69E73" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          PERIMETER RETAINING CURB · EL -0.34m
        </text>
      </g>
    ),
  },
  {
    id: 'column-beam-grid',
    code: 'DWG S-201',
    classification: 'Superstructure · Illustrative Study',
    title: 'Column Grid & Roof Beam Layout',
    scale: '1 : 100',
    description:
      'Orthogonal 4-bay structural grid pairing cast-in-place shear core walls with cantilevered steel roof girders and east transfer column.',
    viewBox: '0 0 800 480',
    renderSvg: () => (
      <g>
        {/* Grid Axes */}
        {[150, 300, 450, 600, 675].map((x, idx) => (
          <g key={x}>
            <line x1={x} y1="45" x2={x} y2="435" stroke="rgba(250,248,244,0.28)" strokeDasharray="5 5" />
            <circle cx={x} cy="34" r="12" fill="none" stroke="#C69E73" />
            <text x={x - 4} y="38" fill="#C69E73" fontFamily="IBM Plex Mono, monospace" fontSize="11">
              {idx + 1}
            </text>
          </g>
        ))}
        {[135, 345].map((y, idx) => (
          <g key={y}>
            <line x1="75" y1={y} x2="735" y2={y} stroke="rgba(250,248,244,0.28)" strokeDasharray="5 5" />
            <circle cx="55" cy={y} r="12" fill="none" stroke="#C69E73" />
            <text x="51" y={y + 4} fill="#C69E73" fontFamily="IBM Plex Mono, monospace" fontSize="11">
              {idx === 0 ? 'A' : 'B'}
            </text>
          </g>
        ))}
        {/* Roof Slab Cantilever Outline */}
        <rect x="115" y="105" width="595" height="270" fill="none" stroke="#FAF8F4" strokeWidth="2" />
        {/* Primary Steel Girders */}
        {[150, 300, 450, 600, 675].map((x) => (
          <line key={x} x1={x} y1="115" x2={x} y2="365" stroke="#C69E73" strokeWidth="4" />
        ))}
        {/* Skylight Steel Framing */}
        <rect x="355" y="185" width="175" height="105" fill="rgba(198,158,115,0.10)" stroke="#FAF8F4" strokeWidth="1.5" />
        <text x="382" y="242" fill="#FAF8F4" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          SKYLIGHT BAY
        </text>
      </g>
    ),
  },
  {
    id: 'building-section',
    code: 'DWG A-301',
    classification: 'Section AA · Illustrative Study',
    title: 'Longitudinal Structural Section',
    scale: '1 : 50',
    description:
      'Vertical relationship between excavated foundation pit, shear core, cantilevered upper floor slab, roof skylight lantern, and reflecting pool.',
    viewBox: '0 0 800 480',
    renderSvg: () => (
      <g>
        {/* Ground Datum */}
        <line x1="60" y1="360" x2="740" y2="360" stroke="#C69E73" strokeWidth="1.5" />
        <text x="68" y="380" fill="#C69E73" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          +0.00 m GROUND DATUM
        </text>
        {/* Substructure Pit */}
        <rect x="140" y="360" width="380" height="38" fill="rgba(250,248,244,0.08)" stroke="#FAF8F4" strokeWidth="1.5" />
        {/* Ground & Upper Slabs */}
        <rect x="140" y="346" width="360" height="14" fill="#FAF8F4" />
        <rect x="130" y="220" width="490" height="18" fill="#FAF8F4" />
        <rect x="115" y="102" width="540" height="22" fill="#FAF8F4" />
        {/* Skylight Lantern */}
        <rect x="340" y="76" width="145" height="26" fill="rgba(198,158,115,0.22)" stroke="#C69E73" strokeWidth="1.5" />
        {/* Shear Core & Transfer Column */}
        <rect x="200" y="124" width="68" height="222" fill="rgba(250,248,244,0.16)" stroke="#FAF8F4" strokeWidth="2" />
        <line x1="590" y1="238" x2="590" y2="360" stroke="#C69E73" strokeWidth="5" />
        {/* Reflecting Pool */}
        <rect x="520" y="354" width="165" height="12" fill="rgba(198,158,115,0.35)" stroke="#C69E73" strokeWidth="1" />
        <text x="530" y="345" fill="#C69E73" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">
          BASIN -0.15m
        </text>
        <text x="120" y="88" fill="#FAF8F4" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          +7.92 m PARAPET
        </text>
        <text x="132" y="210" fill="#FAF8F4" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          +4.02 m CANTILEVER SLAB
        </text>
      </g>
    ),
  },
  {
    id: 'facade-detail',
    code: 'DWG D-402',
    classification: 'Envelope Detail · Illustrative Study',
    title: 'Slab Edge, Soffit & Curtain-Wall Junction',
    scale: '1 : 10',
    description:
      'Recessed low-iron glazing head channel, thermal edge break, dark slatted soffit, recessed linear light slot, and concrete drip edge.',
    viewBox: '0 0 800 480',
    renderSvg: () => (
      <g>
        {/* Cantilever Concrete Slab Edge */}
        <path d="M 140 120 L 620 120 L 620 215 L 490 215 L 490 202 L 478 202 L 478 215 L 140 215 Z" fill="rgba(250,248,244,0.16)" stroke="#FAF8F4" strokeWidth="2" />
        {/* Thermal Break */}
        <rect x="330" y="120" width="22" height="95" fill="rgba(198,158,115,0.28)" stroke="#C69E73" strokeWidth="1.5" />
        {/* Slatted Soffit + Recessed Light */}
        <rect x="360" y="215" width="245" height="14" fill="#C69E73" opacity="0.45" />
        <rect x="405" y="220" width="26" height="9" fill="#FAF8F4" />
        {/* Curtain Wall Mullion & Double Glazing */}
        <rect x="315" y="215" width="24" height="190" fill="none" stroke="#FAF8F4" strokeWidth="2" />
        <line x1="322" y1="215" x2="322" y2="405" stroke="#C69E73" strokeWidth="2" />
        <line x1="332" y1="215" x2="332" y2="405" stroke="#C69E73" strokeWidth="2" />
        {/* Callouts */}
        <g fill="#FAF8F4" fontFamily="IBM Plex Mono, monospace" fontSize="11.5">
          <text x="155" y="102">CONCRETE CANTILEVER SLAB</text>
          <text x="358" y="102">THERMAL EDGE BREAK</text>
          <text x="492" y="255">DRIP GROOVE &amp; SLATTED SOFFIT</text>
          <text x="132" y="325">DOUBLE LOW-IRON GLAZING</text>
        </g>
      </g>
    ),
  },
];

export function TechnicalDrawingsSection() {
  const [activeId, setActiveId] = useState(DRAWINGS[0].id);
  const [zoom, setZoom] = useState(1);
  const [showCadGrid, setShowCadGrid] = useState(true);

  const current = DRAWINGS.find((d) => d.id === activeId) ?? DRAWINGS[0];

  return (
    <section
      data-cinema-hero="true"
      aria-label="Technical Drawings and Engineering Documentation"
      className="bg-[#141210] text-[#FAF8F4] py-24 sm:py-32 border-b border-[#FAF8F4]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
                06 · Technical Drawings &amp; Documentation
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#FAF8F4]">
              <RevealLine>Orthographic plans, grids</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#D8B792]">
                and section details.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#C9C1B5] max-w-md lg:ml-auto leading-relaxed">
              Inspect illustrative study sheets across foundations, column grids, longitudinal sections, and slab-edge envelope details.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="dark" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Drawing Sheet Index */}
          <div className="lg:col-span-4 space-y-3">
            {DRAWINGS.map((dwg) => {
              const active = dwg.id === current.id;
              return (
                <button
                  key={dwg.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveId(dwg.id);
                    setZoom(1);
                  }}
                  className={`w-full text-left border p-5 transition-colors cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-[#1D1B18] border-[#C69E73]'
                      : 'bg-[#0E0D0B] border-[#FAF8F4]/14 hover:border-[#FAF8F4]/35'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#C69E73]">{dwg.code}</span>
                    <span className="text-[#8E867B]">Scale {dwg.scale}</span>
                  </div>
                  <h3 className="font-display text-2xl font-light text-[#FAF8F4]">
                    {dwg.title}
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A89F92]">
                    {dwg.classification}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Zoomable CAD Drawing Sheet Viewport */}
          <div className="lg:col-span-8 space-y-4">
            <div className="border border-[#FAF8F4]/18 bg-[#0A0908] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#FAF8F4]/14 font-mono text-[11px]">
                <span className="text-[#FAF8F4]">
                  {current.code} · {current.title}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={showCadGrid}
                    onClick={() => setShowCadGrid((prev) => !prev)}
                    className={`border px-2.5 py-1 transition-colors cursor-pointer ${
                      showCadGrid
                        ? 'border-[#C69E73] text-[#C69E73]'
                        : 'border-[#FAF8F4]/20 text-[#B8B0A4]'
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom out drawing"
                    disabled={zoom <= 1}
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                    className="border border-[#FAF8F4]/20 p-1.5 text-[#FAF8F4] disabled:opacity-35 cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="tabular-nums text-[#DDD6C8] w-10 text-center">
                    {zoom.toFixed(1)}x
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in drawing"
                    disabled={zoom >= 2.5}
                    onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                    className="border border-[#FAF8F4]/20 p-1.5 text-[#FAF8F4] disabled:opacity-35 cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="overflow-auto max-h-[500px] bg-[#070707]">
                <div
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: 'top left',
                  }}
                  className="transition-transform duration-200 ease-out"
                >
                  <svg
                    viewBox={current.viewBox}
                    role="img"
                    aria-label={`${current.title} (${current.classification})`}
                    className="w-full h-auto block"
                  >
                    {showCadGrid && (
                      <defs>
                        <pattern
                          id={`cad-grid-${current.id}`}
                          width="40"
                          height="40"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 40 0 L 0 0 0 40"
                            fill="none"
                            stroke="rgba(250,248,244,0.06)"
                            strokeWidth="1"
                          />
                        </pattern>
                      </defs>
                    )}
                    {showCadGrid && (
                      <rect
                        width="800"
                        height="480"
                        fill={`url(#cad-grid-${current.id})`}
                      />
                    )}
                    {current.renderSvg()}
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#C9C1B5]">
              <p>{current.description}</p>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8E867B] shrink-0">
                {current.classification}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
