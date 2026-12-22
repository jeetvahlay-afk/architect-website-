# Page-by-Page Design Directions & Layout Systems

## Core Anti-Template Rule
All eight pages belong to one cohesive RK Architect visual system (`Cormorant Garamond` display, `Manrope` body/UI, `IBM Plex Mono` technical metadata; warm linen `#FAF8F4`, travertine `#EFEBE3`, espresso `#231F1B`, obsidian `#000000`/`#0A0908`, bronze `#8C6B4A`/`#C69E73`), **but no two pages may share the same hero structure, grid cadence, image placement, or section sequence.**

---

## 1. Home (`/`) — Cinematic Editorial Storytelling
- **Art Direction:** High-contrast architectural monograph moving from a full-bleed dark/luminous architectural opening into tactile sunlit linen chapters.
- **Hero Structure:** Full-bleed viewport opening (no boxed side card, no SaaS 50/50 split box) introducing the studio's visual signature and calm editorial title at bottom edge.
- **Grid & Section Rhythm:**
  1. Full-bleed visual opening + minimal bottom editorial anchor.
  2. Horizontal material/discipline ticker (`KineticMarquee`).
  3. Asymmetric 5/7 scroll-pinned monograph rail (`PinnedStoryRail`).
  4. Full-width interactive elevation-to-built comparison (`BlueprintSlider`).
  5. Full-width ruled discipline index (`PRIMARY_SERVICES` tabular rows, not cards).
  6. Split tabular-index + sticky preview plate (`HoverProjectIndex`).
  7. Interactive `ScopeEstimator` (5/7 parameter-to-timeline split).
  8. 5-column horizontal execution sequence + 4-column standards strip + monumental typographic CTA.
- **Responsive Behaviour:** Desktop uses sticky scroll rail and 12-col asymmetric spans; tablet/mobile collapses sticky rail into full-bleed stacked plates with readable margins and zero horizontal overflow.

## 2. Construction (`/construction`) — Pure Cinema + Technical 3D CAD Visualization
- **Art Direction:** Deep obsidian technical precision. Pure `#000000` full-bleed film first, followed by CAD darkroom workbench, then crisp daylight engineering matrices.
- **Hero Structure (Implemented):** 100svh pure-black edge-to-edge 4-scene architectural film (`ConstructionCinemaHero`) with zero boxed containers or glassmorphism.
- **Grid & Section Rhythm:**
  1. `ConstructionCinemaHero` (100svh full-bleed cinema).
  2. `ConstructionStageStudio` (`#construction-visualizer`, 8/4 Three.js interactive 5-stage CAD model + dark inspector).
  3. 3-column hairline-topped Construction Capabilities matrix (`CONSTRUCTION_CAPABILITIES`).
  4. 6/6 Parallax site-execution plate + definition list (`Quality Assurance & Site Safety`).
  5. 3-column Construction study plates.
- **Responsive Behaviour:** Film hero adjusts `objectPosition` per breakpoint; 3D viewport collapses dock labels cleanly (`hidden xl:inline` codes) and stacks inspector below canvas under `xl`.

## 3. Architecture (`/architecture`) — Spatial Storytelling & Plan-to-Volume Exploration
- **Art Direction:** Daylight architectural drafting table aesthetic (`#FAF8F4` with subtle `.blueprint-grid-light`). Emphasizes horizontal datums, proportion, and drawing-to-space logic.
- **Hero Structure (Distinct from Home & Construction):** Wide architectural pan/elevation header spanning 12 columns with top coordinate datum bar (`AX-01 .. AX-04`), split asymmetric title + architectural elevation plate integrated flush to the grid (no boxed `#EFEBE3` sidebar card).
- **Grid & Section Rhythm:**
  1. Architectural coordinate header + full-bleed horizontal elevation band.
  2. Interactive Typology Switcher (`Masterplanning`, `Residential`, `Commercial`) updating spatial strategy, structural span notes, and climate response.
  3. Climate & Orientation strip (solar path, ventilation, thermal mass — 3-column diagrammed rules, no rounded cards).
  4. Drawing & Design Development sequence (Plan -> Section -> Massing -> Working Drawings with interactive layer/view toggle).
  5. Selected Architecture projects in asymmetric 7/5 staggered plates.
- **Responsive Behaviour:** Typology switcher converts to horizontal scrollable tabs on mobile; elevation drawings scale cleanly within `aspect-[16/9]` viewports.

## 4. Interior Design (`/interior-design`) — Atmospheric Material Editorial
- **Art Direction:** Intimate, warm, low-contrast tactile palette (`#EFEBE3` travertine & `#FAF8F4` linen with deep `#231F1B` espresso shadow accents). Focus on surface grain, light temperature, and joinery tolerances.
- **Hero Structure (Distinct):** Tall vertical/portrait-anchored editorial composition (offset right-heavy atmospheric photograph bleeding to right viewport edge with whisper-quiet left vertical title stack).
- **Grid & Section Rhythm:**
  1. Asymmetric edge-bleeding atmospheric interior hero.
  2. Interactive Material Library & Surface Palette Explorer (selecting Honed Travertine, Fluted Oak, Blackened Steel, Board-Formed Concrete updates tactile detail specs and application notes).
  3. Lighting Strategy spread (Daylight Zenithal vs Evening Recessed Wash visual/spec breakdown).
  4. Millwork, Furniture & Custom Detailing specification ledger (tabular millimetric tolerances).
  5. Interior studies showcase.
- **Responsive Behaviour:** Portrait image stacks smoothly at `aspect-[4/5]` on mobile before material swatches, which render as a clean 2x2 grid on narrow screens.

## 5. Projects (`/projects`) — Curated Visual Portfolio Index
- **Art Direction:** Gallery exhibition catalog — generous breathing room, crisp accession numbering, asymmetric rhythm breaking uniform 3-column monotony.
- **Hero Structure (Distinct):** Minimalist typographic index header + immediate ruled filter/search bar (no decorative hero banner image competing with the portfolio grid).
- **Grid & Section Rhythm:**
  1. Compact typographic index header + edition notice.
  2. Sticky/ruled filter, search, and sort toolbar.
  3. Asymmetric editorial grid: first matching study spans wide (`md:col-span-2 lg:col-span-8` with side summary `lg:col-span-4`) when viewing `All`, followed by staggered 2/3-column plates (`aspect-[4/3]` and `aspect-[16/10]` alternation).
- **Responsive Behaviour:** Filters wrap cleanly; search and sort stack full-width on `< sm`; asymmetric lead collapses cleanly to single column on mobile.

## 6. Project Detail (`/projects/:slug`) — Documentary Monograph Storytelling
- **Art Direction:** Museum monograph dossier combining large-scale documentary photography, technical accession tables, and orthographic drawing plates.
- **Hero Structure (Distinct):** Top back-navigation bar + centered/asymmetric accession title block over a full-width documentary plate with plate counter trigger.
- **Grid & Section Rhythm:**
  1. Monograph header + accession status + primary enquiry trigger.
  2. Full-width documentary hero plate (`LightboxModal` entry).
  3. 7/5 Overview, Concept, Design Challenges & Planning Approach narrative paired with sticky right-hand Accession & Material Ledger.
  4. Structural & Material Breakdown strip.
  5. Architectural Drawings & Study Plates (plans, elevations, sections, and site photographs clickable into `LightboxModal`).
  6. Related Studies continuation.
- **Responsive Behaviour:** Sticky technical ledger unsticks cleanly on `< lg`; multi-plate gallery switches from 2-column grid to single-column full-width plates on mobile.

## 7. About (`/about`) — Studio Editorial Experience
- **Art Direction:** Quiet authoritative monograph spread celebrating craft, physical models, and structural accountability.
- **Hero Structure (Distinct):** Split editorial statement anchored by a full-height vertical physical-model plate and oversized editorial numeral/statement.
- **Grid & Section Rhythm:**
  1. Studio Monograph opening + verified-content integrity notice.
  2. 4 Design Principles in a wide-margin numbered editorial list (1–4).
  3. Creative Approach & Working Methodology vertical timeline (Brief -> Model -> Engineering -> Site -> Handover).
  4. Explicit verified-pending slots for Studio Team, History, and Statutory Registrations (clearly marked, zero invented bios).
  5. 4-column `STUDIO_STANDARDS` strip + dual CTA to Construction CAD and Contact.
- **Responsive Behaviour:** Timeline rail transitions from horizontal/offset desktop layout to a crisp left-ruled vertical spine on mobile.

## 8. Contact / Enquire (`/contact`) — Minimalist Functional Interaction
- **Art Direction:** Calm architectural correspondence desk. Crisp hairline inputs on pure `#FFFFFF` (light) / `#211D19` (dark) with zero visual noise.
- **Hero Structure (Distinct):** Concise top-aligned correspondence title + compact 3-step Consultation Process strip right above the 4/8 split desk (no heavy photography distracting from form completion).
- **Grid & Section Rhythm:**
  1. Minimal correspondence header + edition notice.
  2. 3-step Consultation Process rule (Brief Review -> Site & Feasibility -> Proposal).
  3. 4/8 Split: left sticky studio contact placeholders + Privacy & Data Handling note; right `EnquiryForm` with inline validation, `ScopeEstimator` brief hydration, and `RKA-YYYY-XXXXXX` receipt view.
- **Responsive Behaviour:** Contact details sit neatly above or below form with generous `44px+` touch targets on all inputs and selects.
