import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext.jsx';
import { ARCHITECTURAL_EASE, DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';

const SPATIAL_ASPECTS = [
  {
    id: 'massing-hierarchy',
    code: 'Massing',
    title: 'Building Massing & Spatial Hierarchy',
    focus: 'Primary double-height public living volumes anchored by quieter private wings',
    description:
      'Rather than extruding uniform box footprints, volumes step in height and depth to signal arrival, establish calm threshold compression, and open generously toward courts.',
    highlight: 'massing',
  },
  {
    id: 'courtyards-threshold',
    code: 'Threshold',
    title: 'Courtyards & Indoor-Outdoor Continuity',
    focus: 'Flush threshold paving and sliding low-iron glazing merging rooms into planted voids',
    description:
      'Sheltered courtyards bring daylight and planted stillness deep into the plan while extending living spaces outward under cantilevered soffits.',
    highlight: 'courtyard',
  },
  {
    id: 'circulation-proportion',
    code: 'Circulation',
    title: 'Circulation & Building Proportions',
    focus: 'Linear movement spines aligned cleanly to structural grid datums',
    description:
      'Stair voids and gallery passages trace exterior glazing or skylight apertures so movement through the building constantly connects back to daylight and sky.',
    highlight: 'circulation',
  },
  {
    id: 'light-orientation',
    code: 'Orientation',
    title: 'Natural Lighting, Views & Orientation',
    focus: 'Zenithal skylights, deep horizontal overhangs, and framed axial vistas',
    description:
      'Primary glazing faces away from low harsh sun toward water courts or woodland trees, while roof lanterns wash interior stone walls from above.',
    highlight: 'light',
  },
];

export function SpatialPlanningSection() {
  const { theme } = useTheme();
  const isDarkTheme = theme === 'dark';
  const accentStroke = isDarkTheme ? '#60A5FA' : '#C69E73';
  const accentFillStrong = isDarkTheme ? 'rgba(96,165,250,0.32)' : 'rgba(198,158,115,0.28)';
  const accentFillMid = isDarkTheme ? 'rgba(96,165,250,0.20)' : 'rgba(198,158,115,0.18)';
  const accentFillBright = isDarkTheme ? 'rgba(96,165,250,0.38)' : 'rgba(198,158,115,0.34)';
  const accentFillSubtle = isDarkTheme ? 'rgba(96,165,250,0.10)' : 'rgba(198,158,115,0.08)';
  const [activeId, setActiveId] = useState(SPATIAL_ASPECTS[0].id);
  const current = SPATIAL_ASPECTS.find((item) => item.id === activeId) ?? SPATIAL_ASPECTS[0];

  return (
    <section
      data-cinema-hero="true"
      aria-label="Spatial Planning and Building Form"
      className="bg-[#1B1E21] text-[#FAF8F4] py-24 sm:py-32 border-b border-[#FAF8F4]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C69E73]">
                Spatial Planning &amp; Building Form
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#FAF8F4]">
              <RevealLine>Proportion, circulation and</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#D8B792]">
                indoor-outdoor rhythm.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#C9C1B5] max-w-md lg:ml-auto leading-relaxed">
              Explore how massing volumes, courtyards, movement axes, and daylight apertures interlock inside our spatial studies.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="dark" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Interactive Sectional Perspective SVG */}
          <div className="lg:col-span-7 border border-[#FAF8F4]/16 bg-[#131517] p-6 sm:p-8">
            <svg
              viewBox="0 0 720 420"
              role="img"
              aria-label="Illustrative architectural sectional axonometric showing massing, courtyard, circulation, and daylight aperture"
              className="w-full h-auto"
            >
              {/* Ground Plane */}
              <polygon points="60,330 360,390 660,290 360,235" fill="rgba(250,248,244,0.04)" stroke="rgba(250,248,244,0.22)" />

              {/* Massing Block Left */}
              <polygon
                points="110,295 250,322 250,180 110,155"
                fill={current.highlight === 'massing' ? accentFillStrong : 'rgba(255,255,255,0.08)'}
                stroke={current.highlight === 'massing' ? accentStroke : '#FFFFFF'}
                strokeWidth="1.5"
              />
              <polygon
                points="250,322 365,280 365,140 250,180"
                fill={current.highlight === 'massing' ? accentFillMid : 'rgba(255,255,255,0.05)'}
                stroke={current.highlight === 'massing' ? accentStroke : '#FFFFFF'}
                strokeWidth="1.5"
              />

              {/* Central Courtyard Void */}
              <polygon
                points="260,326 420,358 515,322 365,292"
                fill={current.highlight === 'courtyard' ? accentFillBright : accentFillSubtle}
                stroke={current.highlight === 'courtyard' ? accentStroke : 'rgba(255,255,255,0.38)'}
                strokeDasharray={current.highlight === 'courtyard' ? undefined : '4 4'}
              />

              {/* Right Cantilevered Wing */}
              <polygon
                points="415,280 595,315 595,205 415,172"
                fill="rgba(255,255,255,0.08)"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <polygon
                points="390,170 615,210 645,192 420,152"
                fill="rgba(255,255,255,0.16)"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />

              {/* Circulation Spine Line */}
              <polyline
                points="160,304 330,338 510,275"
                fill="none"
                stroke={current.highlight === 'circulation' ? accentStroke : 'rgba(255,255,255,0.45)'}
                strokeWidth={current.highlight === 'circulation' ? '3' : '1.5'}
                strokeDasharray="6 4"
              />

              {/* Daylight Rays & Skylight */}
              <polygon
                points="455,168 535,182 550,174 470,160"
                fill="none"
                stroke={current.highlight === 'light' ? accentStroke : '#FFFFFF'}
                strokeWidth="2"
              />
              <line
                x1="490"
                y1="92"
                x2="490"
                y2="275"
                stroke={current.highlight === 'light' ? accentStroke : 'rgba(255,255,255,0.28)'}
                strokeWidth={current.highlight === 'light' ? '2' : '1'}
                strokeDasharray="4 4"
              />
              <line
                x1="335"
                y1="100"
                x2="335"
                y2="325"
                stroke={current.highlight === 'light' ? accentStroke : 'rgba(255,255,255,0.28)'}
                strokeWidth={current.highlight === 'light' ? '2' : '1'}
                strokeDasharray="4 4"
              />

              <g fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="11">
                <text x="115" y="142">DOUBLE-HEIGHT MASSING</text>
                <text x="305" y="376" fill={accentStroke}>SHELTERED COURTYARD THRESHOLD</text>
                <text x="450" y="84">ZENITHAL DAYLIGHT APERTURE</text>
              </g>
            </svg>
          </div>

          {/* Right Spatial Controls & Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Select spatial aspect">
              {SPATIAL_ASPECTS.map((aspect) => {
                const active = aspect.id === current.id;
                return (
                  <button
                    key={aspect.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveId(aspect.id)}
                    className={`text-left border p-3.5 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FAF8F4] text-[#1B1E21] border-[#FAF8F4]'
                        : 'bg-[#131517] text-[#FAF8F4] border-[#FAF8F4]/16 hover:border-[#C69E73]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10.5px] ${
                        isDarkTheme
                          ? active
                            ? 'text-[#DBEAFE]'
                            : 'text-[#60A5FA]'
                          : active
                            ? 'text-[#8C6B4A]'
                            : 'text-[#C69E73]'
                      }`}
                    >
                      {aspect.code}
                    </span>
                    <span className="block text-xs font-medium mt-1 leading-snug">
                      {aspect.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              aria-live="polite"
              className="border border-[#FAF8F4]/14 bg-[#131517] p-6 space-y-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C69E73]">
                {current.focus}
              </p>
              <h3 className="font-display text-3xl font-light text-[#FAF8F4]">
                {current.title}
              </h3>
              <p className="text-sm text-[#C9C1B5] leading-relaxed">
                {current.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
