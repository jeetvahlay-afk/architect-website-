import { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { EditorialReveal } from '../MotionPrimitives.jsx';

export function ProjectDrawingsSection({ project }) {
  const drawings = Array.isArray(project.drawings) ? project.drawings : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);

  if (drawings.length === 0) {
    return null;
  }

  const activeDrawing = drawings[activeIndex] ?? drawings[0];

  const handleSelectDrawing = (idx) => {
    setActiveIndex(idx);
    setZoomLevel(1);
  };

  return (
    <section className="py-16 lg:py-24 bg-[#141210] text-[#FAF8F4]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="grid lg:grid-cols-12 gap-6 items-end border-b border-white/12 pb-8">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#C5A482] font-semibold">
              Drawings & Diagrammatic Studies
            </p>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight text-[#FAF8F4]">
              Orthographic Schematics
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-xs leading-relaxed text-[#FAF8F4]/65">
              Unscaled schematic studies illustrating tectonic organization and spatial intent.
              Not issued construction documents.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Drawing Sheet Selector */}
          <div className="lg:col-span-4 space-y-4">
            {drawings.map((drawing, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={drawing.id}
                  type="button"
                  onClick={() => handleSelectDrawing(idx)}
                  aria-pressed={active}
                  className={`w-full text-left p-5 border transition-colors ${
                    active
                      ? 'border-[#C5A482] bg-[#1E1B18]'
                      : 'border-white/12 bg-transparent hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A482]">
                      {drawing.code}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#FAF8F4]/55">
                      {drawing.type}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-[#FAF8F4] mb-2">{drawing.title}</h3>
                  <p className="text-xs leading-relaxed text-[#FAF8F4]/70">
                    {drawing.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Schematic Viewport */}
          <div className="lg:col-span-8 space-y-4">
            <EditorialReveal>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1E1B18] border border-white/12 px-4 py-3">
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono text-[#C5A482] uppercase tracking-[0.18em]">
                    {activeDrawing.code}
                  </span>
                  <span className="text-[#FAF8F4]/40">|</span>
                  <span className="uppercase tracking-[0.16em] text-[10px] text-[#FAF8F4]/75">
                    {activeDrawing.isIllustrative ? 'Illustrative Study (Unscaled)' : activeDrawing.type}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                    disabled={zoomLevel <= 1}
                    aria-label="Zoom out schematic drawing"
                    className="p-2 border border-white/15 text-[#FAF8F4] disabled:opacity-35 hover:border-[#C5A482] transition-colors"
                  >
                    <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-xs px-2 min-w-[3.2rem] text-center">
                    {zoomLevel.toFixed(1)}x
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.min(2, Number((z + 0.5).toFixed(1))))}
                    disabled={zoomLevel >= 2}
                    aria-label="Zoom in schematic drawing"
                    className="p-2 border border-white/15 text-[#FAF8F4] disabled:opacity-35 hover:border-[#C5A482] transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {zoomLevel !== 1 && (
                    <button
                      type="button"
                      onClick={() => setZoomLevel(1)}
                      aria-label="Reset schematic zoom"
                      className="p-2 border border-white/15 text-[#FAF8F4] hover:border-[#C5A482] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="overflow-auto border border-white/12 bg-[#0E0D0C] aspect-[16/10] flex items-center justify-center p-4 sm:p-8">
                <div
                  className="w-full h-full flex items-center justify-center transition-transform duration-300 origin-center"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  <SchematicDiagram kind={activeDrawing.diagramKind} title={activeDrawing.title} />
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function SchematicDiagram({ kind, title }) {
  const strokeMain = '#FAF8F4';
  const strokeAccent = '#C5A482';
  const strokeGrid = 'rgba(250,248,244,0.12)';

  return (
    <svg
      viewBox="0 0 800 460"
      role="img"
      aria-label={`${title} architectural schematic study`}
      className="w-full h-full max-h-[380px]"
    >
      <defs>
        <pattern id="draft-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke={strokeGrid} strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="800" height="460" fill="url(#draft-grid)" />

      {kind === 'elevation-grid' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.5">
          <line x1="80" y1="390" x2="720" y2="390" stroke={strokeAccent} strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((lvl) => {
            const y = 325 - lvl * 58;
            return (
              <g key={lvl}>
                <rect x="150" y={y} width="500" height="16" stroke={strokeMain} fill="rgba(197,164,130,0.08)" />
                {[0, 1, 2, 3, 4, 5].map((bay) => (
                  <line key={bay} x1={185 + bay * 86} y1={y + 16} x2={185 + bay * 86} y2={y + 58} stroke={strokeAccent} strokeWidth="1" />
                ))}
              </g>
            );
          })}
          <rect x="150" y="93" width="500" height="297" strokeWidth="2" />
        </g>
      )}

      {kind === 'facade-section' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.5">
          <line x1="120" y1="390" x2="680" y2="390" stroke={strokeAccent} />
          <rect x="220" y="75" width="45" height="315" fill="rgba(250,248,244,0.05)" />
          {[120, 210, 300].map((y) => (
            <g key={y}>
              <rect x="265" y={y} width="260" height="18" fill="rgba(197,164,130,0.12)" />
              <line x1="485" y1={y + 18} x2="485" y2={y + 90} stroke={strokeAccent} strokeWidth="2" />
              <rect x="470" y={y - 14} width="75" height="32" stroke={strokeAccent} />
            </g>
          ))}
        </g>
      )}

      {kind === 'structural-bay' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.5">
          <line x1="100" y1="390" x2="700" y2="390" stroke={strokeAccent} strokeWidth="2" />
          {[170, 310, 450, 590].map((x) => (
            <g key={x}>
              <rect x={x - 18} y="375" width="36" height="15" stroke={strokeAccent} />
              <line x1={x} y1="150" x2={x} y2="375" strokeWidth="3" />
            </g>
          ))}
          {[225, 300].map((y) => (
            <line key={y} x1="155" y1={y} x2="610" y2={y} strokeWidth="2.5" />
          ))}
          <path d="M 140 150 L 660 150 L 640 108 L 160 108 Z" stroke={strokeAccent} strokeWidth="2" />
          <line x1="250" y1="108" x2="310" y2="150" stroke={strokeAccent} />
          <line x1="400" y1="108" x2="450" y2="150" stroke={strokeAccent} />
          <line x1="550" y1="108" x2="590" y2="150" stroke={strokeAccent} />
        </g>
      )}

      {kind === 'pavilion-plan' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.5">
          <rect x="140" y="95" width="520" height="270" stroke="rgba(250,248,244,0.3)" strokeDasharray="6 6" />
          <rect x="170" y="115" width="460" height="115" strokeWidth="2" />
          <rect x="180" y="122" width="120" height="65" fill="rgba(197,164,130,0.12)" stroke={strokeAccent} />
          <rect x="170" y="245" width="460" height="95" stroke={strokeAccent} fill="rgba(197,164,130,0.06)" />
          <line x1="170" y1="230" x2="630" y2="230" strokeDasharray="4 4" stroke={strokeAccent} />
        </g>
      )}

      {kind === 'cantilever-section' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.5">
          <line x1="90" y1="360" x2="710" y2="360" stroke={strokeAccent} strokeWidth="2" />
          <rect x="150" y="160" width="90" height="175" fill="rgba(250,248,244,0.06)" />
          <rect x="150" y="140" width="460" height="22" strokeWidth="2" fill="rgba(197,164,130,0.15)" />
          <line x1="470" y1="162" x2="470" y2="335" stroke={strokeAccent} strokeWidth="2" />
          <rect x="150" y="335" width="380" height="25" />
          <rect x="530" y="346" width="130" height="14" stroke={strokeAccent} />
        </g>
      )}

      {kind === 'courtyard-plan' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.5">
          <rect x="175" y="75" width="450" height="310" strokeWidth="2" />
          <rect x="295" y="155" width="210" height="150" stroke={strokeAccent} fill="rgba(197,164,130,0.07)" />
          <circle cx="400" cy="230" r="24" stroke={strokeAccent} />
          <path d="M 110 230 Q 250 185 400 230 T 690 230" stroke={strokeAccent} strokeDasharray="5 5" />
        </g>
      )}

      {kind === 'interior-section' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.5">
          <rect x="160" y="80" width="480" height="300" strokeWidth="2" />
          <rect x="335" y="68" width="130" height="12" stroke={strokeAccent} fill="rgba(197,164,130,0.2)" />
          <line x1="350" y1="80" x2="275" y2="380" stroke={strokeAccent} strokeDasharray="4 5" />
          <line x1="450" y1="80" x2="525" y2="380" stroke={strokeAccent} strokeDasharray="4 5" />
          <path d="M 210 380 L 210 350 L 245 350 L 245 320 L 280 320 L 280 290 L 315 290 L 315 260 L 420 260" strokeWidth="2" />
        </g>
      )}

      <text x="24" y="34" fill={strokeAccent} fontSize="11" letterSpacing="3" fontFamily="monospace">
        ILLUSTRATIVE ARCHITECTURAL STUDY — UNSCALED SCHEMATIC
      </text>
    </svg>
  );
}
