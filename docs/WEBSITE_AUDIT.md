# Website & Codebase Audit (`docs/WEBSITE_AUDIT.md`)

**Audit Target:** `https://architect-website.wasmer.app/` and local repository `c:\Users\Sisod\Desktop\Vahlay\websites\web-1`  
**Audit Date:** 2026-12-22  

## Inspection Scope & Method
- **Live HTTP Verification:** `https://architect-website.wasmer.app/` returned `HTTP 200` and is serving the exact Vite bundle built from this repository (`index-DZVFOlzr.js`, `motion-vendor-C95twQDB.js`, `three-vendor-BKw-BYtx.js`, `index-BfHDPokG.css`).
- **Browser DevTools Limitation:** Chrome DevTools MCP could not attach (`DevToolsActivePort` missing at `C:\Users\Sisod\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`), so live DOM inspection and visual audit were performed by inspecting the deployed bundle references and the authoritative local source codebase.

---

## Identified Problems & Root Causes

### 1. Generic AI-Generated Visual Identity
- **Location:** `src/styles/tokens.css`, `src/pages/HomePage.css`, `src/pages/HomePage.jsx`
- **Problem:** Uses a predictable dark-charcoal (`#151617`), warm-ivory (`#f4f1ea`), and copper (`#9c6644`) palette with repetitive alternating sections, uniform 3-column service cards, 2x2 capability boxes, and visible `.placeholder-tag` badges throughout production UI.
- **Root Cause:** Initial milestone prioritized scaffolding over a bespoke architectural editorial system.
- **Required Correction:** Establish a new daylight-first architectural studio visual language inspired by Swiss architectural monographs and contemporary structural engineering publications (limestone paper `#F6F5F0`, mineral white `#FFFFFF`, deep graphite ink `#121417`, oxidized slate `#3F4852`, technical blueprint/drafting cobalt-slate `#2B4C65` / travertine sand `#DDD7CB`), asymmetric grid rhythm, technical dimension rules, and zero `.placeholder-tag` UI clutter.
- **Verification:** Visual and DOM inspection across desktop and mobile viewports confirming distinctive layouts per page.

### 2. Repetitive Page Structure Across Routes
- **Location:** `src/pages/ConstructionPage.jsx`, `src/pages/ArchitecturePage.jsx`, `src/pages/InteriorDesignPage.jsx`, `src/pages/ProjectsPage.jsx`, `src/pages/AboutPage.jsx`, `src/pages/ContactPage.jsx`
- **Problem:** Every page shares the identical `.page-hero` dark top banner and identical 2-column `.construction-explorer` box on all three discipline pages.
- **Root Cause:** Shared CSS classes reused across routes without route-specific composition.
- **Required Correction:** Give every page a distinct architectural layout:
  - `/` (Home): Full-bleed split architectural monograph hero + Construction structural showcase + editorial asymmetric project index + technical methodology ledger.
  - `/construction`: Technical engineering blueprint header + wide-format interactive 5-stage structural 3D section with live telemetry/load-path specs + QA & safety matrix + construction portfolio.
  - `/architecture`: Vertical split spatial manifesto + interactive architectural pavilion with floor-by-floor isometric/cutaway exploration + daylight/sun-angle study.
  - `/interior-design`: Editorial material board + 360-degree interior room studio with tactile finish swatches and lighting temperature control.
  - `/projects`: Architectural index table/gallery toggle with asymmetrical grid.
  - `/about` & `/contact`: Clean studio dossier and two-column project brief intake.
- **Verification:** Compare route compositions and verify zero shared generic hero clone across pages.

### 3. Cross-Route CSS Coupling Bug
- **Location:** `src/pages/ConstructionPage.jsx`, `src/pages/ProjectsPage.jsx`, `src/pages/ProjectDetailPage.jsx`, `src/pages/ContactPage.jsx`, `src/pages/AboutPage.jsx`
- **Problem:** Inner pages use classes like `.project-feature-card`, `.project-feature-card__media`, `.intro-grid`, and `.intro-aside` that are only defined inside `src/pages/HomePage.css`. If a user lands directly on `/construction` or `/projects`, `HomePage.css` is not imported, leaving cards unstyled.
- **Root Cause:** Component-level styles were placed inside `HomePage.css` instead of `global.css` or shared component stylesheets.
- **Required Correction:** Extract shared layout primitives (`.project-entry`, `.editorial-split`, `.page-band`) into `src/styles/global.css` and component-scoped CSS modules/files so every route renders identically on direct entry.
- **Verification:** Direct cold-load of `/construction`, `/projects`, `/about`, and `/contact` routes.

### 4. Invalid CSS Property in `HomePage.css`
- **Location:** `src/pages/HomePage.css:183`
- **Problem:** `.project-feature-card` contains invalid CSS declaration `group: true;`.
- **Root Cause:** Leftover Tailwind/utility mental artifact in plain CSS.
- **Required Correction:** Remove invalid declaration and validate CSS cleanly.
- **Verification:** Clean Vite CSS build and style inspection.

### 5. Rudimentary Box-Primitive 3D Scenes & Wireframe SVG Images
- **Location:** `src/scenes/*.jsx`, `src/data/projects.js`
- **Problem:** 3D scenes consist of flat-colored `boxGeometry` blocks without PBR textures, architectural mullions, structural steel profiles, site context, or environment lighting (`Environment`). Project images in `src/data/projects.js` are minimal 4-box wireframes.
- **Root Cause:** Placeholder procedural geometry without procedural PBR maps, IBL lighting, or architectural detail.
- **Required Correction:** Upgrade 3D scenes with:
  - Procedural PBR CanvasTextures (architectural board-formed concrete with tie-rod grid & roughness variation, warm oak timber grain, honed travertine stone, ribbed metal cladding) properly memoized and disposed on unmount.
  - Real procedural `<Environment>` IBL lighting using Drei `Lightformer` panels so glass, steel, and concrete reflect realistic sky/ground gradients.
  - Architectural detailing: steel I-beams/columns, window mullions, cantilevered slabs with soffits, terrace parapets, structural trusses, site contour plinths, and sun-path directional lighting.
  - Upgrade project visuals to bespoke high-resolution architectural renders/illustrations generated cleanly or crisp architectural plates stored locally with explicit dimensions.
- **Verification:** WebGL rendering check, zero shader/console errors, geometry/texture disposal verification.

### 6. Eager 3D Bundle Blocking Initial Load & Duplicate Three.js Warning
- **Location:** `src/pages/HomePage.jsx`, `vite.config.js`
- **Problem:** `HeroArchitecturalScene` is imported synchronously in `HomePage.jsx`, forcing `three-vendor` (`971.62 kB` minified / `268.82 kB` gzip) onto the critical path. Vitest also logs `WARNING: Multiple instances of Three.js being imported`.
- **Root Cause:** Missing lazy import for the hero 3D canvas and missing `resolve.dedupe` in `vite.config.js`.
- **Required Correction:** Lazy-load `HeroArchitecturalScene` via `React.lazy` with an immediate architectural poster surface, add `resolve: { dedupe: ['three', 'react', 'react-dom'] }` in `vite.config.js`, and pause offscreen/background rendering where applicable.
- **Verification:** `npm run build` chunk inspection and `npm test` without Three.js duplicate warnings.

### 7. Placeholder Domains (`example.com`), Fake Contact Strings & Missing Favicon
- **Location:** `index.html`, `public/robots.txt`, `public/sitemap.xml`, `.env.example`, `src/data/siteConfig.js`, `src/components/Footer.jsx`
- **Problem:** `https://rkarchitect.example.com`, `studio@rkarchitect.example.com`, and `+00 000 000 0000` exist in production-facing files. `index.html` also lacks a favicon, causing `/favicon.ico` 404 requests in browsers. Note: User also reported `rkarticuter.example.com` from an earlier build/deployment — full grep confirmed it is absent from current source, while `rkarchitect.example.com` is present and must be eliminated.
- **Root Cause:** Default placeholder values were left in SEO files and `siteConfig.js`.
- **Required Correction:** Remove all `example.com` domains and fake phone numbers/emails. Use `VITE_SITE_URL` only when configured (never inventing a domain), omit unverified `mailto:`/`tel:` links, render non-clickable informational status for unverified studio coordinates, and embed a crisp inline SVG architectural monogram favicon in `index.html`.
- **Verification:** Full repository grep in `docs/LINK_AND_PLACEHOLDER_AUDIT.md` confirming zero `example.com`, `rkarticuter`, or fake contact strings in source/public files.
