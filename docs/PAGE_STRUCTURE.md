# Page Structure

## Implemented Routes (`src/App.jsx`)

| Route | Component | Status | Notes |
|---|---|---|---|
| `/` | `HomePage` | Implemented | Construction-led homepage with 3D hero, services, demo projects, process, configurable stats/testimonials |
| `/construction` | `ConstructionPage` | Implemented | Primary service page with 5-stage 3D construction progress model |
| `/architecture` | `ArchitecturePage` | Foundation Implemented | Route + interactive 3D floor explorer; copy pending client approval |
| `/interior-design` | `InteriorDesignPage` | Foundation Implemented | Route + interactive 3D room configurator; copy pending client approval |
| `/projects` | `ProjectsPage` | Implemented | Category filter, search, and sort over `src/data/projects.js` |
| `/projects/:slug` | `ProjectDetailPage` | Implemented | Project overview, specifications, gallery, related projects |
| `/about` | `AboutPage` | Implemented | Configurable company profile placeholders |
| `/contact` | `ContactPage` | Implemented | Validated enquiry form with `VITE_ENQUIRY_ENDPOINT` integration |
| `*` | `NotFoundPage` | Implemented | 404 fallback |
