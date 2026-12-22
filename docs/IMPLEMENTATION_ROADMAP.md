# Implementation Roadmap & Audit Gap Analysis

## 1. Current State Summary (Post-JS Conversion & Construction Hero Upgrade)
- **What Currently Exists:**
  - Full React 19 + JavaScript + Vite 8 + Tailwind v4 + Express (`server.js`) codebase with zero TypeScript dependencies.
  - Pure-black full-bleed `ConstructionCinemaHero.jsx` + preserved `ConstructionStageStudio.jsx` (5-stage Three.js CAD model) on `/construction`.
  - Complete `/projects` filter/search/sort index and `/projects/:slug` detail + `LightboxModal`.
  - Working `/api/enquiry` backend (`server.js` + `src/lib/validation.js`) and `ScopeEstimator` brief prefill.
  - 15 passing unit tests (`npm test`) and clean production build (`npm run build`).
- **What Is Missing:**
  - Page-distinct layouts and deep discipline content on `/architecture`, `/interior-design`, and `/about`.
  - Full-bleed cinema opening on `/` (`HomePage`) aligned with its warm-linen editorial sequence.
  - Extended documentary fields (`narrative`, `designChallenges`, `planningApproach`, `structuralInfo`, `materials`, `drawings`) in `PROJECTS_CATALOG` and `/projects/:slug`.
  - Consultation process timeline and explicit privacy disclosure on `/contact`.
  - Production verified studio content (logo, team bios, addresses, phone numbers, real project photography, and CAD drawings).
- **What Must Change (Incremental Page Passes):**
  - Replace repeated 7/5 image+box template structure on `/architecture`, `/interior-design`, and `/about` with their distinct art-directed systems documented in [PAGE_DESIGN_DIRECTIONS.md](PAGE_DESIGN_DIRECTIONS.md).
  - Evolve `HomePage` hero independently in Step 1 of the next phase without disrupting `BlueprintSlider`, `HoverProjectIndex`, or `ScopeEstimator`.
  - Expand `PROJECTS_CATALOG` schema and `ProjectDetailPage` documentary sections + drawing viewer.
- **What Must Be Preserved:**
  - `ConstructionCinemaHero` + `ConstructionStageStudio` + `src/three/*` 5-stage Three.js CAD engine.
  - `ScopeEstimator` + `/contact` query prefill + `EnquiryForm` + `/api/enquiry` validation/rate-limiting/honeypot.
  - `ThemeContext` light/dark polarity rules (`[data-cinema-hero]` and `[data-blueprint-keep]` exceptions).
  - `PlaceholderNotice` and `isIllustrative` safeguards until real studio copy/assets are signed off.

---

## 2. Page-by-Page Implementation Order

| Phase | Target Route | Scope | Primary Goal |
|---|---|---|---|
| **Done** | `/construction` (Hero + 3D split) | `ConstructionCinemaHero.jsx`, `ConstructionStageStudio.jsx` | Pure-black full-bleed film hero + preserved 5-stage 3D sequence |
| **Step 1** | `/` (`HomePage`) | Independent Homepage hero & section rhythm refinement | Full-bleed visual opening, featured work, core disciplines, process, CTA |
| **Step 2** | `/construction` (Content depth) | Structural systems, envelope specs, material standards | Deepen construction engineering copy below 3D studio |
| **Step 3** | `/architecture` | Spatial storytelling layout + Typology/Climate/Drawing sections | Masterplanning, residential/commercial, climate orientation, drawing tabs |
| **Step 4** | `/interior-design` | Atmospheric editorial layout + Material Palette + Lighting/Millwork | Tactile material explorer, daylight/evening lighting, joinery tolerances |
| **Step 5** | `/projects` & `/projects/:slug` | Extended `PROJECTS_CATALOG` schema + asymmetric grid + documentary detail | Asymmetric lead plate, challenges, planning approach, drawings, materials |
| **Step 6** | `/about` | Editorial spread + scroll-linked methodology spine + verified-only slots | Design principles, process timeline, team/history/credential placeholders |
| **Step 7** | `/contact` | Consultation process strip + privacy summary + form polish | 3-step consultation clarity and explicit data-handling notice |
| **Step 8** | Cross-site QA | Bundle code-splitting, unit tests, Lighthouse/a11y, full browser QA | Verify desktop + mobile viewports, zero errors, and performance targets |

---

## 3. Acceptance Criteria by Page

1. **Home (`/`):**
   - Full-bleed opening visual statement without boxed template hero cards; preserves `ScopeEstimator`, `BlueprintSlider`, and `HoverProjectIndex`.
   - Links into `/construction#construction-visualizer`, `/architecture`, `/interior-design`, `/projects`, and `/contact` all resolve cleanly.
2. **Construction (`/construction`):**
   - First viewport is 100svh pure `#000000` full-bleed cinema (`ConstructionCinemaHero`); 5-stage 3D CAD studio sits cleanly below (`#construction-visualizer`) with all 5 stages, 3 lighting modes, CAD toggle, and WebGL fallback working.
3. **Architecture (`/architecture`):**
   - Distinct drafting-datum composition (no shared box template from Interiors/About); covers masterplanning, residential, commercial, climate orientation, structural integration, and drawing development.
4. **Interior Design (`/interior-design`):**
   - Distinct atmospheric portrait/material layout; includes interactive material palette, lighting strategy, furniture/millwork tolerances, and surface detailing.
5. **Projects (`/projects`):**
   - Asymmetric portfolio grid (no flat uniform card grid), working category filter, keyword search (including materials/typology), and sort (`featured`, `title-asc`, `title-desc`, `category`).
6. **Project Details (`/projects/:slug`):**
   - Displays full documentary model (overview, concept, challenges, planning approach, structural info, materials, drawings, gallery lightbox, related studies, and pre-filled enquiry link) with graceful handling when optional fields are absent.
7. **About (`/about`):**
   - Editorial narrative, design principles, scroll-linked methodology timeline, and clearly labeled placeholders for unverified team/history/registrations.
8. **Contact (`/contact`):**
   - Consultation workflow steps, clear privacy/storage notice, client/server validation, honeypot spam protection, and `RKA-YYYY-XXXXXX` receipt confirmation.
