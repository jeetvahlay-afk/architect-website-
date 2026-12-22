# Routing and Navigation

## Router Setup
`src/App.jsx` wraps the application in React Router's `BrowserRouter` with route-level `React.lazy` code splitting and `<Suspense fallback={<RouteLoadingFallback />}>`. `AnimatedRoutes` handles smooth hash scrolling (`#construction-visualizer`, `#enquiry-desk`, `#studio-manifesto`) and resets scroll to top on pathname transitions. Direct nested route refreshes are supported by:
- Vite SPA middleware in development (`appType: 'spa'` inside `server.js`).
- Express catch-all `GET`/`HEAD` handler serving `dist/index.html` in `--production` mode (while returning JSON `404` for unknown `/api/*` paths).

## Active Routes
1. `/` — `HomePage` (Eager entry bundle)
2. `/construction` — `ConstructionPage` (Lazy chunk)
3. `/architecture` — `ArchitecturePage` (Lazy chunk)
4. `/interior-design` — `InteriorDesignPage` (Lazy chunk)
5. `/interiors` — Clean `<Navigate to="/interior-design" replace />` redirect
6. `/projects` — `ProjectsPage` (Lazy chunk)
7. `/projects/:slug` — `ProjectDetailPage` (Lazy chunk; invalid slugs render graceful `Study Not Found` archive recovery)
8. `/about` — `AboutPage` (Lazy chunk)
9. `/contact` — `ContactPage` (Lazy chunk)
10. `*` — `NotFoundPage` (404 monograph recovery)

## Navigation Data Source
Primary navigation items live centrally in `SITE_CONFIG.topNav` inside `src/data/siteConfig.js` (`Construction`, `Architecture`, `Interiors`, `Projects`, `About`) plus direct header CTA to `/contact`.

## Query Parameters
- `/projects?category=<Category>`: Initializes the active portfolio category filter.
- `/contact?project=<slug>&category=<Category>&brief=<Text>`: Hydrates a referenced-study pill (`?project=`), resolves the discipline category alias via `resolveEnquiryCategory()`, and pre-populates consultation requirements safely.

## Keyboard & Touch Behavior
- `NavLink` automatically sets `aria-current="page"` for active route styling.
- Mobile navigation drawer closes on route change and `Escape` key press.
- `SiteHeader` switches contrast polarity dynamically over dark cinema heroes (`/` and `/construction` top viewport) and `#construction-visualizer`.

See also: [PAGE_STRUCTURE.md](PAGE_STRUCTURE.md), [FINAL_WEBSITE_AUDIT.md](FINAL_WEBSITE_AUDIT.md).
