# RK Architect — Developer Documentation

**Project:** RK Architect Website
**Status:** Architecture & Content Blueprint Synchronized with Local React + JavaScript Codebase
**Stack:** React 19, JavaScript (JSX/ESM), Vite 8, Tailwind CSS v4, Framer Motion, Three.js, Express (`server.js`)

This directory documents the website architecture blueprint, page-by-page content strategy, distinct page design directions, motion system, project data model, 3D scene engine, server API, and verification workflows for RK Architect.

## Blueprint & Core Architecture Index

| Document | Scope |
|---|---|
| [WEBSITE_ARCHITECTURE.md](WEBSITE_ARCHITECTURE.md) | Runtime stack, directory layout, complete sitemap, navigation/routing, component inventory, a11y & performance |
| [CONTENT_STRATEGY.md](CONTENT_STRATEGY.md) | Existing project audit, anti-fabrication rules, 8-page content hierarchy, full media & asset register |
| [PAGE_DESIGN_DIRECTIONS.md](PAGE_DESIGN_DIRECTIONS.md) | Distinct art direction, layout structure, and responsive rules for each of the 8 pages |
| [MOTION_DESIGN_SYSTEM.md](MOTION_DESIGN_SYSTEM.md) | Page-specific motion directions, easing curves, Three.js damping, and reduced-motion rules |
| [PROJECT_CONTENT_MODEL.md](PROJECT_CONTENT_MODEL.md) | Reusable project & documentary case-study schema for `PROJECTS_CATALOG` |
| [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) | Audit gap analysis, phased page rollout sequence, and per-page acceptance criteria |

## Supporting Technical Reference

| Document | Scope |
|---|---|
| [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) | Goals, priorities, brand identity, content integrity |
| [REQUIREMENTS.md](REQUIREMENTS.md) | Functional and non-functional requirements and status |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Tailwind v4 tokens, typography, spacing, anti-slop rules |
| [UI_UX_GUIDELINES.md](UI_UX_GUIDELINES.md) | Navigation contract, interaction states, UX rules |
| [FRONTEND_GUIDELINES.md](FRONTEND_GUIDELINES.md) | React/JavaScript coding conventions and state rules |
| [3D_IMPLEMENTATION.md](3D_IMPLEMENTATION.md) | Three.js 5-stage Construction model, PBR materials, WebGL pacing |
| [ANIMATION_AND_INTERACTIONS.md](ANIMATION_AND_INTERACTIONS.md) | Baseline animation & reduced-motion compliance notes |
| [RESPONSIVE_DESIGN.md](RESPONSIVE_DESIGN.md) | Mobile, tablet, and desktop layout behavior |
| [COMPONENT_DOCUMENTATION.md](COMPONENT_DOCUMENTATION.md) | Reusable UI and 3D component catalogue |
| [PAGE_STRUCTURE.md](PAGE_STRUCTURE.md) | Route composition overview |
| [ROUTING_AND_NAVIGATION.md](ROUTING_AND_NAVIGATION.md) | React Router setup, active state, 404 handling |
| [ASSET_MANAGEMENT.md](ASSET_MANAGEMENT.md) | Local image register and fallback policy |
| [PERFORMANCE_OPTIMIZATION.md](PERFORMANCE_OPTIMIZATION.md) | Rendering budgets, software-WebGL pacing, lazy loading |
| [ACCESSIBILITY.md](ACCESSIBILITY.md) | WCAG 2.2 AA implementation and 3D equivalents |
| [SEO_GUIDELINES.md](SEO_GUIDELINES.md) | Metadata, OpenGraph, JSON-LD, robots, sitemap |
| [FORMS_AND_INTEGRATIONS.md](FORMS_AND_INTEGRATIONS.md) | Enquiry form contract and `/api/enquiry` backend |
| [SECURITY_GUIDELINES.md](SECURITY_GUIDELINES.md) | Headers, validation, honeypot, rate limiting |
| [TESTING_AND_QUALITY_ASSURANCE.md](TESTING_AND_QUALITY_ASSURANCE.md) | Unit tests, build checks, browser QA |
| [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) | Build, server start, hosting checklist |
| [ENVIRONMENT_CONFIGURATION.md](ENVIRONMENT_CONFIGURATION.md) | Environment variables and server-only boundaries |
| [MAINTENANCE_GUIDE.md](MAINTENANCE_GUIDE.md) | Updating projects, copy, 3D scenes, dependencies |
| [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) | Historical milestone log |
| [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md) | Open client inputs and demo assets |

## Quick Commands

```bash
npm run dev     # Starts Express + Vite middleware on http://localhost:3000
npm test        # Runs Node built-in unit tests (node --test src/lib/*.test.js)
npm run build   # Builds frontend bundle into dist/
npm start       # Starts production Express server (node server.js --production)
```

## Source of Truth
Source files under `src/`, `public/`, and `server.js` are authoritative. Update the relevant Markdown document whenever code, routes, data models, or environment variables change.
