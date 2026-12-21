# RK Architect — Developer Documentation

**Documentation status:** Synchronized with redesigned React + Vite + Three.js codebase  
**Project:** RK Architect website (`rk-architect-web`)  
**Primary development priority:** Construction, followed by Architecture and Interior Design

## Purpose
This documentation set describes the audit findings, redesigned Swiss architectural visual direction, design tokens, PBR 3D scenes, routing, placeholder cleanup, testing, deployment, and pending client items for the RK Architect website.

## Documentation index

| Document | Purpose |
|---|---|
| [Website audit](WEBSITE_AUDIT.md) | Root-cause audit of prior deployed build and codebase |
| [Design direction](DESIGN_DIRECTION.md) | Visual identity and Swiss architectural monograph rationale |
| [Design system](DESIGN_SYSTEM.md) | Implemented CSS custom properties, palette, typography |
| [Link & placeholder audit](LINK_AND_PLACEHOLDER_AUDIT.md) | Verification of domain, link, and placeholder cleanup |
| [Project overview](PROJECT_OVERVIEW.md) | Goals, scope, priorities, verified implementation status |
| [Requirements](REQUIREMENTS.md) | Functional and non-functional requirements |
| [UI/UX guidelines](UI_UX_GUIDELINES.md) | Experience and interaction principles |
| [Website architecture](WEBSITE_ARCHITECTURE.md) | Directory structure, React/Vite/R3F stack |
| [Frontend guidelines](FRONTEND_GUIDELINES.md) | React implementation and ESLint/Prettier standards |
| [3D implementation](3D_IMPLEMENTATION.md) | Three.js, React Three Fiber, PBR textures, IBL, and scenes |
| [Animation and interactions](ANIMATION_AND_INTERACTIONS.md) | GSAP ScrollTrigger, Framer Motion, reduced-motion |
| [Responsive design](RESPONSIVE_DESIGN.md) | Breakpoints and mobile navigation/canvas behavior |
| [Component documentation](COMPONENT_DOCUMENTATION.md) | Layout, Navbar, Footer, SceneViewport, ErrorBoundary |
| [Page structure](PAGE_STRUCTURE.md) | Implemented routes and distinct page compositions |
| [Routing and navigation](ROUTING_AND_NAVIGATION.md) | Route and navigation behavior |
| [Asset management](ASSET_MANAGEMENT.md) | Local architectural renders, procedural textures, dimensions |
| [Performance optimization](PERFORMANCE_OPTIMIZATION.md) | Lazy 3D loading, Three.js deduplication, offscreen pause |
| [Accessibility](ACCESSIBILITY.md) | WCAG 2.2 AA practices, WebGL fallbacks, keyboard nav |
| [SEO guidelines](SEO_GUIDELINES.md) | Metadata, `useDocumentMeta`, `robots.txt`, `sitemap.xml` |
| [Forms and integrations](FORMS_AND_INTEGRATIONS.md) | Enquiries and `VITE_ENQUIRY_ENDPOINT` |
| [Security guidelines](SECURITY_GUIDELINES.md) | Input validation, honeypot, env var hygiene |
| [Testing and QA](TESTING_AND_QUALITY_ASSURANCE.md) | Vitest, Testing Library, ESLint, Vite build |
| [Deployment guide](DEPLOYMENT_GUIDE.md) | Static/SPA build and hosting checklist |
| [Environment configuration](ENVIRONMENT_CONFIGURATION.md) | `.env.example` and `VITE_*` variables |
| [Maintenance guide](MAINTENANCE_GUIDE.md) | Updating data files and replacing concept assets |
| [Development roadmap](DEVELOPMENT_ROADMAP.md) | Completed milestone vs. upcoming client phases |
| [Known limitations](KNOWN_LIMITATIONS.md) | Browser profiling limits, pending assets & backend |

## Quick Commands
- `npm install` — Install dependencies
- `npm run dev` — Start Vite development server
- `npm run lint` — Run ESLint across `src/`
- `npm test` — Run Vitest + Testing Library suite
- `npm run build` — Build production bundle into `dist/`
