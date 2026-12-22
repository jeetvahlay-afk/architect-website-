# Content Strategy, Project Audit & Media Inventory

## 1. Existing Project Audit Summary
### What Currently Exists
- **Routes & Pages (`src/pages/`):** All 8 templates exist (`HomePage.jsx`, `ConstructionPage.jsx`, `ArchitecturePage.jsx`, `InteriorDesignPage.jsx`, `ProjectsPage.jsx`, `ProjectDetailPage.jsx`, `AboutPage.jsx`, `ContactPage.jsx`, plus `NotFoundPage.jsx`).
- **Home (`/`):** Warm-linen split `CinematicHero`, `KineticMarquee`, 3-chapter scroll-pinned `PinnedStoryRail`, interactive `BlueprintSlider` (Paper vs Dark Blueprint), `PRIMARY_SERVICES` list, `HoverProjectIndex`, interactive `ScopeEstimator`, `PROCESS_STEPS`, `STUDIO_STANDARDS`, and consultation CTA.
- **Construction (`/construction`):** Redesigned full-bleed `#000000` `ConstructionCinemaHero` (4 architectural scenes), preserved 5-stage Three.js `ConstructionStageStudio` (`#construction-visualizer`), 6 `CONSTRUCTION_CAPABILITIES`, 3 QA/Site Safety rows, and filtered Construction studies.
- **Architecture (`/architecture`) & Interior Design (`/interior-design`):** Foundation pages sharing nearly identical 2-column split card layouts (`ResilientImage` + `bg-[#EFEBE3]` scope box + 2-column study grid).
- **Projects (`/projects`) & Detail (`/projects/:slug`):** Working filter/search/sort catalog (`PROJECTS_CATALOG` with 6 illustrative study records) and detail view with `LightboxModal`, accession specs, and related studies.
- **About (`/about`):** Foundation layout with 4 philosophy blocks, studio model image, and `STUDIO_STANDARDS`.
- **Contact (`/contact`):** Working client/server-validated `EnquiryForm` (`POST /api/enquiry` with rate limiting, honeypot, and `RKA-YYYY-XXXXXX` reference receipt).

### Content & Experience Gaps Identified
1. **Structural Repetition Across Secondary Pages:** `/architecture`, `/interior-design`, and `/about` reuse an almost identical header + notice + 7/5 image-and-box split + 2-col card grid.
2. **Thin Discipline Depth:**
   - `/architecture` lacks masterplanning typology breakdown, climate/orientation diagrams, drawing sets (plans/elevations/sections), and design development phases.
   - `/interior-design` lacks lighting strategy, furniture/millwork detailing, tactile material swatch/palette system, and surface specification depth.
   - `/projects/:slug` lacks structured architectural challenges, planning approach, structural/material specification lists, and architectural drawing/plan/section plates.
   - `/about` lacks structured creative approach timeline, working methodology breakdown, and explicit placeholder slots for verified studio history, team principals, and statutory registrations.
   - `/contact` lacks a clear consultation process sequence and explicit privacy/data-handling summary beside the form.
3. **Homepage vs Master Direction Gap:** `HomePage` currently opens with a light boxed split hero (`CinematicHero.jsx`) rather than a distinct full-bleed architectural visual opening, and sections 03/04/06/07 repeat similar stacked band rhythms.

## 2. Anti-Fabrication & Content Integrity Policy
- **Zero Invented Claims:** Never fabricate founding years, completed square footage, awards, client testimonials, named principals, team bios, street addresses, phone numbers, or building code certifications.
- **Explicit Placeholder Labeling:** Unverified studio details (contact phone/address, `STUDIO_STANDARDS` tolerance benchmark, and `PROJECTS_CATALOG` records) must retain `isIllustrative: true` or explicit `Sample edition pending studio sign-off` markers (`PlaceholderNotice` / `status: 'Illustrative Study'`).
- **Clear Replacement Path:** Every placeholder field lives centrally in `src/data/siteConfig.js` or `src/data/projects.js` for single-pass replacement upon studio approval.

## 3. Page-by-Page Content Hierarchy

### 3.1 Home (`/`)
1. **Opening Visual Statement (Hero):** Studio identity (`RK Architect`), full-bleed architectural presentation with minimal signature statement and primary exploration cue.
2. **Practice Positioning:** Concise architectural introduction bridging design authorship and site execution.
3. **Featured Work & Discipline Entry:** Asymmetric curated project showcase linking directly into `/projects/:slug` and the three core disciplines (`/construction`, `/architecture`, `/interior-design`).
4. **Core Disciplines & Capabilities:** Construction, Architecture, Interior Architecture, and Turnkey Delivery clearly differentiated.
5. **Process & Methodology:** Featured architectural-to-construction process (from brief/site reading through site-cast execution and commissioning) + `ScopeEstimator`.
6. **Studio Introduction & Closing Commission CTA:** Concise studio ethos and direct entry to `/contact`.

### 3.2 Construction (`/construction`)
1. **Cinematic Architectural Film Hero (Implemented):** Full-bleed `#000000` 4-scene architectural showcase leading directly into `#construction-visualizer`.
2. **Five-Stage Building Sequence (Implemented):** Interactive 3D CAD model (`01 Foundation`, `02 Framework`, `03 Envelope`, `04 Finishing`, `05 Completed`) with deliverables and structural focus per stage.
3. **Construction Philosophy & Methodology:** Ground-upward load-path clarity and single-drawing-set site accountability.
4. **Structural Systems & Envelope Breakdown:** Substructure/retaining, RC shear cores, hybrid steel framing, curtain wall/waterproofing specifications.
5. **Materials & Execution Capabilities:** 6-division service matrix (`CONSTRUCTION_CAPABILITIES`).
6. **Quality Control & Site Coordination:** Testing protocols, stage-gate sign-offs, tolerance governance, and safety placeholder policy.
7. **Construction Project Studies:** Linked illustrative/verified construction case studies.

### 3.3 Architecture (`/architecture`)
1. **Spatial Opening:** Architectural philosophy statement centered on proportion, structure, and permanence.
2. **Typologies & Masterplanning:** Masterplanning, Residential Architecture, and Commercial Architecture scopes.
3. **Climate-Responsive Design & Orientation:** Solar path, cross-ventilation, thermal mass, and shading geometry.
4. **Structural Integration:** Aligning column grids, cantilevers, and circulation cores early in schematic design.
5. **Architectural Drawings & Design Development:** Concept massing, floor plans, elevations, sections, and tender documentation stages (paired with interactive plan/drawing inspection).
6. **Relevant Architectural Studies:** Filtered architectural portfolio records.

### 3.4 Interior Design (`/interior-design`)
1. **Atmospheric Editorial Opening:** Material restraint, volume, shadow, and tactile craft.
2. **Spatial Planning & Sequence:** Compression, release, acoustic zoning, and circulation flow.
3. **Material Selection & Surface Treatments:** Honed stone/travertine, architectural concrete, raw oak, blackened/brushed steel, lime plaster.
4. **Lighting Strategy:** Zenithal daylight, recessed linear architectural washes, shadow-gap reveals, evening warm calibration.
5. **Furniture, Millwork & Custom Detailing:** Bespoke joinery tolerances, concealed hardware, built-in architectural elements.
6. **Interior Execution & Studies:** Site installation control and interior study records.

### 3.5 Projects (`/projects`)
1. **Editorial Index Header:** Monograph archive framing and `PlaceholderNotice`.
2. **Interactive Controls:** Category filter (`All`, `Construction`, `Architecture`, `Interior Design`), keyword search across title/typology/materials/location/summary, sort (`featured`, `title-asc`, `title-desc`, `category`).
3. **Asymmetric Portfolio Layout:** Featured lead plate + curated editorial grid showing project metadata (`Accession No.`, category, typology, status), summary, and direct detail route.

### 3.6 Individual Project Details (`/projects/:slug`)
1. **Documentary Header:** Breadcrumb, project name, category, location, status, and verified completion year (or `Illustrative Study` marker).
2. **Hero Architectural Plate + Lightbox Trigger.**
3. **Narrative & Design Context:** Architectural narrative, design concept, design challenges, and planning approach.
4. **Technical & Material Ledger:** Structural system, primary materials, specifications table, and studio accession metadata.
5. **Architectural Drawings & Visual Documentation:** Floor plans, elevations, sections, and annotated study photographs (`LightboxModal` inspection).
6. **Project-to-Project Continuation:** Related studies + pre-filled enquiry CTA.

### 3.7 About (`/about`)
1. **Studio Introduction & Identity:** Practice overview uniting architecture, structural engineering, and construction.
2. **Studio Philosophy & Design Principles:** Numbered enduring principles (ground-up honesty, structural clarity, climatic calm, material longevity).
3. **Creative Approach & Working Methodology:** Sequential studio-to-site workflow.
4. **Team, History & Credentials (Verified-Only Slots):** Explicit structured placeholders for principals, studio timeline/history, and statutory registrations pending studio sign-off.
5. **Professional Values & Standards:** Verifiable process metrics (`STUDIO_STANDARDS`).

### 3.8 Contact / Enquire (`/contact`)
1. **Minimalist Opening & Direct Channels:** Verified-ready placeholders for studio address, email, telephone, and appointment hours.
2. **Consultation Process:** 3–4 step pre-commission clarity (Brief submission -> Feasibility & site review -> Scope & fee proposal -> Kick-off).
3. **Validated Project Enquiry Form (`EnquiryForm`):** Full name, email, optional phone, project category, location, budget range, requirements (supports prefill from `ScopeEstimator`), additional notes, honeypot spam guard.
4. **Privacy & Data Handling Notice:** Clear disclosure of how submitted enquiry details are validated, stored/forwarded (`server.js` memory + optional `ENQUIRY_WEBHOOK_URL`), and never sold/shared.
5. **Confirmation Experience:** Immediate receipt card displaying `RKA-YYYY-XXXXXX` reference ID, UTC timestamp, category, and reset action.

## 4. Media & Asset Inventory

### 4.1 Cinema Renders (`public/assets/images/`)
| File | Subject | Intended Usage | Status |
|---|---|---|---|
| `/assets/images/image_a28c41c8.webp` | Two-story anodized steel & corner-glazed pavilion at night | `ConstructionCinemaHero` Scene 01 (`Corner Glass Pavilion`) | Illustrative |
| `/assets/images/image_55e7d420.webp` | Cantilevered white blade-wall residence at twilight | `ConstructionCinemaHero` Scene 02 (`Sculpted Twilight House`) | Illustrative |
| `/assets/images/image_17c35abf.webp` | Double-height dark slate hall with hearth and woodland arch | `ConstructionCinemaHero` Scene 03 (`Monolithic Forest Hall`) | Illustrative |
| `/assets/images/image_a3b8ee02.webp` | Fluted brutalist cantilevered concrete building in rain | `ConstructionCinemaHero` Scene 04 (`Cantilevered Concrete Archive`) | Illustrative |

### 4.2 Daylight & Monograph Plates (`src/assets/images/`)
| File | Subject | Intended Usage | Status |
|---|---|---|---|
| `/src/assets/images/hero_pavilion_fallback_1797886148384.jpg` | Cantilevered board-formed concrete pavilion & reflecting pool | Homepage, BlueprintSlider, Project `monolithic-pavilion-study` | Illustrative |
| `/src/assets/images/construction_execution_1797886150504.jpg` | Multi-bay RC & steel frame with tower crane | Construction QA, Story Chapter 02, Project `structural-frame-execution-study` | Illustrative |
| `/src/assets/images/project_civic_concrete_1797886148749.jpg` | Five-story precast concrete commercial facade | Project `civic-concrete-office-block` | Illustrative |
| `/src/assets/images/project_courtyard_villa_1797886149625.jpg` | Stone and concrete courtyard residence | `/architecture`, Project `courtyard-sandstone-residence` | Illustrative |
| `/src/assets/images/project_atrium_interior_1797886149081.jpg` | Double-height travertine atrium with oak slats & stair | `/interior-design`, Story Chapter 03, Project `travertine-atrium-fitout` | Illustrative |
| `/src/assets/images/studio_drafting_model_1797886150907.jpg` | Physical plaster & basswood architectural model | `/about`, Story Chapter 01, Project `physical-massing-coordination` | Illustrative |

### 4.3 Future Required Verified Media (Before Production Launch)
- Architectural drawings: floor plans, site plans, elevations, and cross-sections (SVG/high-res plates) for `ArchitecturePage` and `ProjectDetailPage`.
- Material detail close-ups (stone, timber, brushed steel, concrete formwork) for `InteriorDesignPage`.
- Verified studio photography, team portraits, and built project plates to replace illustrative study assets.
