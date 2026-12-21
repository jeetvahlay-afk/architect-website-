# RK Architect — Developer Documentation

**Documentation status:** Synchronized with implemented React + Vite + Three.js codebase  
**Project:** RK Architect website (`rk-architect-web`)  
**Primary development priority:** Construction, followed by Architecture and Interior Design

## Purpose
This documentation set describes the implemented architecture, design tokens, 3D scenes, routing, testing, deployment, and pending client items for the RK Architect website.

## Documentation index

| Document | Purpose |
|---|---|
| [Project overview](PROJECT_OVERVIEW.md) | Goals, scope, priorities, verified implementation status |
| [Requirements](REQUIREMENTS.md) | Functional and non-functional requirements |
| [Design system](DESIGN_SYSTEM.md) | Implemented CSS custom properties, palette, typography |
| [UI/UX guidelines](UI_UX_GUIDELINES.md) | Experience and interaction principles |
| [Website architecture](WEBSITE_ARCHITECTURE.md) | Directory structure, React/Vite/R3F stack |
| [Frontend guidelines](FRONTEND_GUIDELINES.md) | React implementation and ESLint/Prettier standards |
| [3D implementation](3D_IMPLEMENTATION.md) | Three.js, React Three Fiber, Drei scenes and controls |
| [Animation and interactions](ANIMATION_AND_INTERACTIONS.md) | GSAP ScrollTrigger, Framer Motion, reduced-motion |
| [Responsive design](RESPONSIVE_DESIGN.md) | Breakpoints and mobile navigation/canvas behavior |
| [Component documentation](COMPONENT_DOCUMENTATION.md) | Layout, Navbar, Footer, SceneViewport, ErrorBoundary |
| [Page structure](PAGE_STRUCTURE.md) | Implemented routes and page composition |
| [Routing and navigation](ROUTING_AND_NAVIGATION.md) | React Router v6 routes and lazy loading |
| [Asset management](ASSET_MANAGEMENT.md) | Inline SVG data-URIs, procedural 3D geometry, manifest |
| [Performance optimization](PERFORMANCE_OPTIMIZATION.md) | Code splitting, adaptive DPR, disposal |
| [Accessibility](ACCESSIBILITY.md) | WCAG 2.2 AA practices, WebGL fallbacks, keyboard nav |
| [SEO guidelines](SEO_GUIDELINES.md) | Metadata, `useDocumentMeta`, `robots.txt`, `sitemap.xml` |
| [Forms and integrations](FORMS_AND_INTEGRATIONS.md) | Contact enquiry validation and `VITE_ENQUIRY_ENDPOINT` |
| [Security guidelines](SECURITY_GUIDELINES.md) | Input validation, honeypot, env var hygiene |
| [Testing and QA](TESTING_AND_QUALITY_ASSURANCE.md) | Vitest, Testing Library, ESLint, Vite build |
| [Deployment guide](DEPLOYMENT_GUIDE.md) | Static/SPA build and hosting checklist |
| [Environment configuration](ENVIRONMENT_CONFIGURATION.md) | `.env.example` and `VITE_*` variables |
| [Maintenance guide](MAINTENANCE_GUIDE.md) | Updating data files and swapping placeholders |
| [Development roadmap](DEVELOPMENT_ROADMAP.md) | Completed milestone vs. upcoming client phases |
| [Known limitations](KNOWN_LIMITATIONS.md) | Reference access limits, pending assets & backend |

## Quick Commands
- `npm install` — Install dependencies
- `npm run dev` — Start Vite development server
- `npm run lint` — Run ESLint across `src/`
- `npm test` — Run Vitest + Testing Library suite
- `npm run build` — Build production bundle into `dist/`
