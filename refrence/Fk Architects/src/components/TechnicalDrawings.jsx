import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useGlobal } from "../context/GlobalContext";
import { blueprintDisciplines } from "../data/fkStudioData";

function CadDefs({ idPrefix }) {
  return (
    <defs>
      <pattern
        id={`${idPrefix}-slab-hatch`}
        width="10"
        height="10"
        patternTransform="rotate(45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="10" stroke="#94a3b8" strokeWidth="1" />
      </pattern>
      <pattern
        id={`${idPrefix}-wall-hatch`}
        width="8"
        height="8"
        patternTransform="rotate(-45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="8" stroke="#cbd5e1" strokeWidth="1" />
      </pattern>
      <marker
        id={`${idPrefix}-arrow-start`}
        viewBox="0 0 8 8"
        refX="1"
        refY="4"
        markerWidth="6"
        markerHeight="6"
        orient="auto"
      >
        <path d="M7 1 L1 4 L7 7" fill="none" stroke="#000392" strokeWidth="1.2" />
      </marker>
      <marker
        id={`${idPrefix}-arrow-end`}
        viewBox="0 0 8 8"
        refX="7"
        refY="4"
        markerWidth="6"
        markerHeight="6"
        orient="auto"
      >
        <path d="M1 1 L7 4 L1 7" fill="none" stroke="#000392" strokeWidth="1.2" />
      </marker>
    </defs>
  );
}

function CalloutLeader({ x1, y1, x2, y2, label, align = "start" }) {
  return (
    <g className="cad-leader-group">
      <circle cx={x1} cy={y1} r="2.6" fill="#000392" />
      <polyline
        points={`${x1},${y1} ${x2},${y2} ${align === "end" ? x2 - 14 : x2 + 14},${y2}`}
        fill="none"
        stroke="#475569"
        strokeWidth="1"
      />
      <text
        x={align === "end" ? x2 - 18 : x2 + 18}
        y={y2 + 3.5}
        textAnchor={align}
        className="cad-callout"
      >
        {label}
      </text>
    </g>
  );
}

function SectionDrawing({ system }) {
  const pfx = system.slug;

  if (pfx === "architecture") {
    return (
      <svg
        key={pfx + "-sec"}
        viewBox="0 0 800 400"
        className="cad-svg"
        role="img"
        aria-label="Architectural longitudinal section showing cantilevered slab and courtyard"
      >
        <CadDefs idPrefix={pfx} />
        {/* Ground Datum */}
        <line x1="40" y1="336" x2="760" y2="336" className="cad-stroke-main" />
        <rect x="40" y="336" width="720" height="22" fill={`url(#${pfx}-wall-hatch)`} />

        {/* Ground Floor Courtyard Pavilion */}
        <rect x="110" y="216" width="540" height="12" fill={`url(#${pfx}-slab-hatch)`} className="cad-stroke-main" />
        <rect x="110" y="228" width="16" height="108" className="cad-metal-fill cad-stroke-main" />
        <rect x="360" y="228" width="14" height="108" className="cad-metal-fill cad-stroke-main" />
        <rect x="520" y="228" width="14" height="108" className="cad-metal-fill cad-stroke-main" />

        {/* Upper Cantilevered Volume */}
        <rect x="80" y="96" width="460" height="16" fill={`url(#${pfx}-slab-hatch)`} className="cad-stroke-main" />
        <rect x="80" y="112" width="16" height="104" className="cad-metal-fill cad-stroke-main" />
        <rect x="270" y="112" width="260" height="104" fill="#f8fafc" className="cad-stroke-main" />

        {/* Louvred Glazing & Sun Rays */}
        {[294, 314, 334, 354, 374, 394, 414].map((x) => (
          <line key={x} x1={x} y1="112" x2={x} y2="216" className="cad-stroke-thin" />
        ))}
        <line x1="650" y1="52" x2="540" y2="178" className="cad-dim-line" strokeDasharray="4 4" />
        <line x1="676" y1="76" x2="540" y2="230" className="cad-dim-line" strokeDasharray="4 4" />

        {/* Dimension Line */}
        <line
          x1="80"
          y1="66"
          x2="540"
          y2="66"
          className="cad-dim-line"
          markerStart={`url(#${pfx}-arrow-start)`}
          markerEnd={`url(#${pfx}-arrow-end)`}
        />
        <text x="310" y="56" textAnchor="middle" className="cad-dim-text">
          3,400 mm CANTILEVER + 4,800 mm STRUCTURAL BAY
        </text>

        <CalloutLeader x1="96" y1="162" x2="590" y2="132" label="POST-TENSIONED CANTILEVER" />
        <CalloutLeader x1="400" y1="282" x2="590" y2="262" label="CENTRAL COURTYARD ATRIUM" />
        <CalloutLeader x1="185" y1="336" x2="590" y2="310" label="PLINTH +450 mm DATUM" />
      </svg>
    );
  }

  if (pfx === "interior-design") {
    return (
      <svg
        key={pfx + "-sec"}
        viewBox="0 0 800 400"
        className="cad-svg"
        role="img"
        aria-label="Interior millwork, acoustic timber ceiling, and cove lighting section"
      >
        <CadDefs idPrefix={pfx} />
        {/* Structural Slab & Cove Drop */}
        <rect x="60" y="52" width="680" height="24" fill={`url(#${pfx}-slab-hatch)`} className="cad-stroke-main" />
        <path
          d="M80 76 H170 V126 H230 V106 H570 V126 H630 V76 H720"
          fill="none"
          className="cad-stroke-main"
        />

        {/* Linear Timber Ceiling Slats */}
        {Array.from({ length: 16 }).map((_, idx) => (
          <rect
            key={idx}
            x={244 + idx * 20}
            y="108"
            width="9"
            height="18"
            className="cad-metal-fill cad-stroke-thin"
          />
        ))}

        {/* Cove Lighting Glow Arrows */}
        <circle cx="216" cy="112" r="4" fill="#000392" />
        <circle cx="584" cy="112" r="4" fill="#000392" />

        {/* Travertine Feature Wall & Floating Credenza */}
        <rect x="190" y="156" width="420" height="148" fill="#f8fafc" className="cad-stroke-main" />
        <line x1="330" y1="156" x2="330" y2="304" className="cad-stroke-thin" />
        <line x1="470" y1="156" x2="470" y2="304" className="cad-stroke-thin" />
        <rect x="260" y="256" width="280" height="32" className="cad-metal-fill cad-stroke-main" />

        {/* Floor Datum */}
        <line x1="60" y1="322" x2="740" y2="322" className="cad-stroke-main" />

        <CalloutLeader x1="216" y1="112" x2="88" y2="152" label="2700K DALI COVE SLOT" align="end" />
        <CalloutLeader x1="394" y1="116" x2="635" y2="138" label="TEAK ACOUSTIC SLATS" />
        <CalloutLeader x1="470" y1="210" x2="635" y2="210" label="HONED TRAVERTINE CLAD" />
        <CalloutLeader x1="540" y1="272" x2="635" y2="272" label="FLOATING WALNUT JOINERY" />
      </svg>
    );
  }

  return (
    <svg
      key={pfx + "-sec"}
      viewBox="0 0 800 400"
      className="cad-svg"
      role="img"
      aria-label="Structural RCC foundation, column grid, and post-tensioned slab section"
    >
      <CadDefs idPrefix={pfx} />
      {/* Raft Footing & Sub-Base */}
      <rect x="90" y="302" width="620" height="36" fill={`url(#${pfx}-slab-hatch)`} className="cad-stroke-main" />
      <rect x="90" y="338" width="620" height="16" fill={`url(#${pfx}-wall-hatch)`} className="cad-stroke-thin" />

      {/* Columns */}
      <rect x="170" y="96" width="38" height="206" fill={`url(#${pfx}-slab-hatch)`} className="cad-stroke-main" />
      <rect x="440" y="96" width="38" height="206" fill={`url(#${pfx}-slab-hatch)`} className="cad-stroke-main" />

      {/* Beams & Slabs */}
      <rect x="120" y="76" width="540" height="24" fill={`url(#${pfx}-slab-hatch)`} className="cad-stroke-main" />
      <rect x="120" y="188" width="540" height="22" fill={`url(#${pfx}-slab-hatch)`} className="cad-stroke-main" />

      {/* Waterproofing & MEP Sleeves */}
      <line x1="120" y1="72" x2="660" y2="72" stroke="#000392" strokeWidth="2.4" />
      <circle cx="315" cy="199" r="6" fill="#ffffff" stroke="#000392" strokeWidth="1.6" />
      <circle cx="345" cy="199" r="6" fill="#ffffff" stroke="#000392" strokeWidth="1.6" />

      <CalloutLeader x1="360" y1="72" x2="540" y2="48" label="7-LAYER PU WATERPROOFING" />
      <CalloutLeader x1="345" y1="199" x2="540" y2="160" label="PRE-POUR MEP SLEEVES" />
      <CalloutLeader x1="478" y1="246" x2="540" y2="246" label="M35 RCC + FE-550D STEEL" />
      <CalloutLeader x1="260" y1="320" x2="540" y2="320" label="CRYSTALLINE RAFT FOOTING" />
    </svg>
  );
}

function FloorPlan({ system }) {
  const pfx = system.slug;

  return (
    <svg
      key={pfx + "-plan"}
      viewBox="0 0 800 400"
      className="cad-svg"
      role="img"
      aria-label={`${system.shortName} coordinated floor and grid plan`}
    >
      <CadDefs idPrefix={pfx + "-plan"} />
      {/* Architectural Grid Lines */}
      {[120, 290, 460, 630].map((x, idx) => (
        <g key={x}>
          <line x1={x} y1="36" x2={x} y2="352" stroke="#cbd5e1" strokeDasharray="6 4" />
          <circle cx={x} cy="24" r="10" fill="#ffffff" stroke="#000392" strokeWidth="1.2" />
          <text x={x} y="28" textAnchor="middle" className="cad-dim-text">
            {idx + 1}
          </text>
        </g>
      ))}
      {[86, 200, 314].map((y, idx) => (
        <g key={y}>
          <line x1="76" y1={y} x2="710" y2={y} stroke="#cbd5e1" strokeDasharray="6 4" />
          <circle cx="58" cy={y} r="10" fill="#ffffff" stroke="#000392" strokeWidth="1.2" />
          <text x="58" y={y + 4} textAnchor="middle" className="cad-dim-text">
            {["A", "B", "C"][idx]}
          </text>
        </g>
      ))}

      {/* Plan Perimeter */}
      <rect x="120" y="86" width="510" height="228" fill="#f8fafc" className="cad-stroke-main" />
      <rect x="290" y="138" width="170" height="114" fill="#ffffff" stroke="#000392" strokeDasharray="4 3" />
      <text x="375" y="198" textAnchor="middle" className="cad-sec-heading">
        {pfx === "architecture"
          ? "CENTRAL COURTYARD"
          : pfx === "interior-design"
            ? "LIVING PAVILION"
            : "PT TRANSFER BAY"}
      </text>

      {/* Structural Columns at Grid Intersections */}
      {[120, 290, 460, 630].flatMap((x) =>
        [86, 200, 314].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x - 6}
            y={y - 6}
            width="12"
            height="12"
            fill="#000392"
          />
        )),
      )}

      <text x="375" y="378" textAnchor="middle" className="cad-dim-text">
        GRID MODULE: 4,800 mm × 6,000 mm  |  ALL DIMENSIONS IN MM
      </text>
    </svg>
  );
}

export default function TechnicalDrawings({ initialSlug, compact = false }) {
  const { inquireAboutSystem } = useGlobal();
  const navigate = useNavigate();

  const [selectedSlug, setSelectedSlug] = useState(
    initialSlug && blueprintDisciplines.some((d) => d.slug === initialSlug)
      ? initialSlug
      : blueprintDisciplines[0].slug,
  );
  const [viewMode, setViewMode] = useState("section");

  const system =
    blueprintDisciplines.find((d) => d.slug === selectedSlug) ||
    blueprintDisciplines[0];

  const handleEnquire = () => {
    const el = document.getElementById("contact");
    if (el) {
      inquireAboutSystem(`${system.shortName} — Consultation`);
    } else {
      navigate({ to: "/", hash: "contact" });
    }
  };

  return (
    <section
      id={compact ? undefined : "drawings"}
      data-section={!compact ? true : undefined}
      className={`cad-section ${compact ? "is-compact" : ""}`}
    >
      <div className="cad-shell">
        <div className="cad-head">
          <div>
            <p className="cad-eyebrow">
              {compact
                ? "PROJECT BLUEPRINTS // COORDINATED CAD & SPECS"
                : "STUDIO BLUEPRINTS // ARCHITECTURE · INTERIORS · CONSTRUCTION"}
            </p>
            <h2 className="cad-title">
              {compact
                ? `Technical Details: ${system.shortName}`
                : "Architectural Drawings & Build Specs."}
            </h2>
          </div>

          <div className="cad-view-tabs" role="tablist" aria-label="Drawing view mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "section"}
              className={viewMode === "section" ? "is-active" : ""}
              onClick={() => setViewMode("section")}
            >
              Section Blueprint
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "plan"}
              className={viewMode === "plan" ? "is-active" : ""}
              onClick={() => setViewMode("plan")}
            >
              Grid &amp; Floor Plan
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "schedule"}
              className={viewMode === "schedule" ? "is-active" : ""}
              onClick={() => setViewMode("schedule")}
            >
              QA &amp; Material Benchmarks
            </button>
          </div>
        </div>

        {!compact && (
          <div className="cad-selector-bar">
            <div className="cad-system-tabs" role="tablist" aria-label="Practice divisions">
              {blueprintDisciplines.map((sys) => (
                <button
                  key={sys.slug}
                  type="button"
                  className={sys.slug === system.slug ? "is-active" : ""}
                  onClick={() => setSelectedSlug(sys.slug)}
                >
                  <span className="cad-sys-code">{sys.code}</span>
                  <span className="cad-sys-name">{sys.shortName}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="cad-workspace">
          <div className="cad-board">
            <div className="cad-board-bar">
              <span className="cad-board-tag">{system.pageRef}</span>
              <span className="cad-board-note">
                {viewMode === "section"
                  ? system.sectionNote
                  : viewMode === "plan"
                    ? system.planNote
                    : system.metricsLabel.toUpperCase()}
              </span>
            </div>

            <div className="cad-canvas-wrap">
              {viewMode === "section" && <SectionDrawing system={system} />}
              {viewMode === "plan" && <FloorPlan system={system} />}
              {viewMode === "schedule" && (
                <div className="perf-acoustic-stack">
                  <div className="nrc-acoustic-box">
                    <div className="nrc-box-head">
                      <div>
                        <span className="nrc-badge">FK ARCHITECTS // QA INDEX</span>
                        <h4>{system.metricsLabel}</h4>
                      </div>
                      <p className="nrc-sub">{system.subtitle}</p>
                    </div>
                    <div className="nrc-bars">
                      {system.schedule.map((row) => (
                        <div key={row.code} className="nrc-bar-col">
                          <span className="nrc-val">{row.value}%</span>
                          <div className="nrc-track">
                            <div
                              className="nrc-fill"
                              style={{ height: `${row.value}%` }}
                            />
                          </div>
                          <span className="nrc-hz">{row.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="cad-title-block">
              <span>FK ARCHITECTS // INTEGRATED DESIGN &amp; BUILD STUDIO</span>
              <span>UNIT: MM</span>
              <span>ARCHITECTURE · INTERIORS · CONSTRUCTION</span>
            </div>
          </div>

          <aside className="cad-specs-panel">
            <div>
              {!compact && (
                <div className="cad-preview-thumb">
                  <img src={system.image} alt={system.name} loading="lazy" />
                  <span className="cad-preview-chip">{system.code}</span>
                </div>
              )}

              <div className="cad-specs-head">
                <span className="cad-specs-badge">{system.subtitle}</span>
                <h3>{system.name}</h3>
                <p>{system.desc}</p>
              </div>

              <dl className="cad-specs-list">
                {system.specs.map((sp) => (
                  <div key={sp.label} className="cad-spec-row">
                    <dt>{sp.label}</dt>
                    <dd>{sp.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="cad-panel-actions">
              <button
                type="button"
                className="cad-enquire-btn"
                onClick={handleEnquire}
              >
                <span>REQUEST CONSULTATION</span>
                <span aria-hidden="true">↗</span>
              </button>
              {!compact && (
                <Link
                  to={`/${system.slug}`}
                  className="cad-datasheet-link"
                >
                  <span>Explore {system.shortName} Division</span>
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
