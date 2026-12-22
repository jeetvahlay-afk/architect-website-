# Website Architecture & Technical Specification

## 1. Runtime Stack (Verified Existing Implementation)
- **Client:** React 19 (`19.0.1`), JavaScript (ESM + JSX), Vite 8 (`8.3.0`), Tailwind CSS v4 (`@tailwindcss/vite`), React Router (`react-router-dom` `7.18.8`)
- **Motion:** Framer Motion (`framer-motion` `15.0.3`) with `MotionConfig reducedMotion="user"` in `src/App.jsx`
- **3D Engine:** Direct Three.js (`three` `0.188.0`) with `OrbitControls`, `RoomEnvironment`, procedural PBR `CanvasTexture` generators, and WebGL capability/fallback detection (`src/three/`)
- **Icons:** `lucide-react` (`0.546.0`)
- **Server:** Express (`4.21.2` in `server.js`) mounting Vite middleware in development and serving `dist/` in production on port `3000` (with `/api/health`, `/api/enquiry/stats`, and `/api/enquiry`)
- **Tests:** Node built-in test runner (`node --test`) across pure JS modules in `src/lib/*.test.js`

## 2. Directory Structure
```text
/
├── server.js                    # Express API, security headers, rate limiter, Vite dev / dist prod static host
├── vite.config.js               # React + Tailwind v4 plugins, src/assets build copy plugin, @ alias
├── index.html                   # Meta/OG/Twitter tags, theme init script, Google Fonts, Schema.org JSON-LD
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/images/           # 4 full-bleed dark architectural cinema renders
└── src/
    ├── main.jsx                 # React root mount
    ├── App.jsx                  # ThemeProvider, MotionConfig, BrowserRouter, AnimatePresence routes, hash scroll
    ├── index.css                # Tailwind v4 @theme tokens, light/dark polarity overrides, blueprint grids
    ├── assets/images/           # 6 local daylight architectural photography/study plates
    ├── context/ThemeContext.jsx # Light (#FAF8F4) / Dark (#141210) theme state persisted in localStorage
    ├── data/
    │   ├── siteConfig.js        # Brand config, navigation, services, process steps, capabilities, story chapters
    │   └── projects.js          # PROJECTS_CATALOG study records
    ├── lib/                     # Pure JS domain modules + node:test specs (zero DOM/React coupling)
    │   ├── construction.js      # 5-stage CAD spec, layer visibility flags, camera presets, stepStage()
    │   ├── estimator.js         # Programme & phase duration calculator + brief serializer
    │   ├── portfolio.js         # filterAndSortProjects(), findRelatedProjects()
    │   └── validation.js        # Enquiry schema, sanitizer, client + server validation rules
    ├── three/                   # Isolated Three.js scene engine
    │   ├── buildConstructionModel.js
    │   ├── lightingPresets.js
    │   ├── materials.js
    │   └── webglSupport.js
    ├── components/              # Shared UI, editorial, cinema, estimator, form, and 3D components
    └── pages/                   # Route-level page compositions (8 page templates + NotFoundPage)
```

## 3. Complete Website Sitemap
```text
/                         Home — Practice Monograph & Editorial Overview
├── /construction         Construction — Cinema Film Hero + 5-Stage 3D CAD Studio + Execution Governance
├── /architecture         Architecture — Spatial Planning, Massing, Orientation & Drawings
├── /interior-design      Interior Design — Materiality, Lighting, Millwork & Atmospheric Studies
├── /projects             Projects — Filterable, Searchable & Sortable Monograph Index
│   └── /projects/:slug   Project Detail — Documentary Case Study, Drawings, Specifications & Lightbox
├── /about                About — Studio Identity, Philosophy, Methodology & Standards
├── /contact              Contact / Enquire — Consultation Process & Validated Enquiry Workflow
└── *                     NotFoundPage — 404 Recovery
```

## 4. Navigation & Routing Specification
- **Primary Header (`SiteHeader.jsx`):**
  - Brand wordmark (`RK Architect`) links to `/`.
  - Top links from `SITE_CONFIG.topNav`: `Construction` (`/construction`), `Architecture` (`/architecture`), `Interiors` (`/interior-design`), `Projects` (`/projects`), `About` (`/about`).
  - Utility actions: `ThemeToggle` (`light` / `dark`), `Enquire` CTA (`/contact`), mobile drawer (`Escape` + route-change auto-close).
  - Active state: `NavLink` applies `aria-current="page"` and `.nav-link-underline` expands to `scaleX(1)`.
  - Polarity adaptation: over `/construction` hero (`scrollY < heroThreshold`), header uses a transparent dark top gradient (`#FAF8F4` ink); over `#construction-visualizer`, header switches to `#000000/90`; elsewhere follows active light/dark theme.
- **Route Compatibility Note:** Keep `/interior-design` as the canonical route (matching `public/sitemap.xml` and `SITE_CONFIG.topNav`). Do not introduce duplicate nav items; if `/interiors` is requested in URLs, optionally redirect cleanly to `/interior-design` only if needed without duplicating sitemap entries.
- **Query & Hash Deep Links:**
  - `/projects?category=<Category>` pre-filters `ProjectsPage`.
  - `/contact?category=<Category>&brief=<Text>` pre-fills `EnquiryForm` from `ScopeEstimator` or service/project pages.
  - `/construction#construction-visualizer` scrolls directly below the film hero to the 5-stage 3D CAD studio (`App.jsx` hash handler).
- **Project-to-Project Navigation:** `ProjectDetailPage` includes breadcrumb (`Back to Monograph Index`), `LightboxModal` plate navigation (`Prev`/`Next`/keyboard), `Related Studies` cross-links, and direct `Enquire on Similar Scope` pre-filled link.

## 5. Shared Component Inventory (Existing & Planned)
| Component | File | Current Role | Reuse / Scope Boundary |
|---|---|---|---|
| `SiteHeader` | `src/components/SiteHeader.jsx` | Fixed navigation, theme toggle, mobile drawer | Shared shell across all routes |
| `SiteFooter` | `src/components/SiteFooter.jsx` | 4-column studio footer + monumental wordmark | Shared shell across all routes |
| `PageMeta` | `src/components/PageMeta.jsx` | Updates `<title>`, meta description, OG/Twitter tags, canonical URL | Shared SEO helper on every page |
| `ArchitecturalCursor` / `MagneticAction` | `src/components/ArchitecturalCursor.jsx` | Pointer label badge (`[data-cursor]`) and subtle button magnet | Use sparingly on interactive plates/CTAs; omit over full-bleed film hero |
| `MotionPrimitives` | `src/components/MotionPrimitives.jsx` | `ScrollProgressBar`, `EditorialReveal`, `RevealLine`, `DraftRule`, `CurtainMedia`, `ParallaxFrame`, `KineticMarquee` | Shared primitives; do not force identical cadence on every page |
| `ResilientImage` | `src/components/ResilientImage.jsx` | Lazy image wrapper with graceful architectural fallback | Shared across editorial & portfolio plates |
| `PlaceholderNotice` | `src/components/PlaceholderNotice.jsx` | Edition notice flagging sample studies/placeholders | Shared integrity notice until studio sign-off |
| `LightboxModal` | `src/components/LightboxModal.jsx` | Accessible `<dialog>` gallery viewer with keyboard support | Used on `ProjectDetailPage` (expandable for drawings/plans) |
| `EnquiryForm` | `src/components/EnquiryForm.jsx` | Validated client/server brief form posting to `/api/enquiry` | Used on `ContactPage` |
| `ConstructionCinemaHero` | `src/components/ConstructionCinemaHero.jsx` | Full-bleed pure-black 4-scene architectural film hero | `/construction` Section 1 |
| `ConstructionStageStudio` & `ConstructionScene3D` | `src/components/ConstructionStageStudio.jsx`, `src/components/ConstructionScene3D.jsx` | Interactive 5-stage Three.js CAD visualizer + stage inspector | `/construction#construction-visualizer` |
| `CinematicHero`, `PinnedStoryRail`, `BlueprintSlider`, `HoverProjectIndex`, `ScopeEstimator` | `src/components/*.jsx` | Homepage editorial, comparison, index, and timeline estimator modules | Homepage (`/`) components — subject to Phase 2 Homepage evolution |

## 6. Key Architectural Boundaries & Constraints
- **`src/lib/` Purity:** Zero React or browser-only DOM dependencies so Node tests and `server.js` share identical validation and domain logic.
- **`src/three/` Isolation:** React communicates with Three.js via refs (`stageRef`, `lightingRef`, `showCadRef`) so changing stage/lighting/CAD lines never tears down or recreates the WebGLRenderer.
- **No Unnecessary Frameworks:** Keep React 19 + Vite 8 + Tailwind CSS v4 + Framer Motion + Three.js. Introduce GSAP, Lenis, or React Three Fiber only if a specific page interaction genuinely cannot be solved cleanly with the existing `framer-motion` + `three` stack (avoid overlapping animation engines fighting for scroll/RAF control).

## 7. Accessibility & Performance Requirements
- **WCAG 2.2 AA:** Minimum 4.5:1 body contrast (`3:1` large display), visible `:focus-visible` rings (`#8C6B4A` light / `#C69E73` dark), semantic landmarks (`header`, `main`, `nav`, `footer`), skip link (`#main-content`), keyboard operation for sliders, tabs, lightboxes, and 3D stage stepping.
- **Reduced Motion:** `MotionConfig reducedMotion="user"`, CSS `@media (prefers-reduced-motion: reduce)`, and JS `useReducedMotion()` disabling camera panning, scroll parallax, and WebGL damping transitions.
- **Performance Budgets:**
  - Eager-load only above-the-fold hero media (`fetchPriority="high"`); lazy-load downstream plates and queue next-scene film preloads cleanly.
  - Animate strictly GPU-composited properties (`transform`, `opacity`, `clip-path`).
  - Preserve software-WebGL pacing (`detectWebGLSupport()`, `afterDraw` `fenceSync` guard) and keep CSS `backdrop-filter` off WebGL viewports.
  - Code-split heavy route/3D chunks in future optimization passes (note Vite build currently warns on single >500 kB bundle containing `three` + `framer-motion`).
