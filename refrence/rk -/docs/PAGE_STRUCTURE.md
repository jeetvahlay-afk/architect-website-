# Page Structure

Implemented routes under `src/pages/`:

| Route | Component | Status | Primary Sections |
|---|---|---|---|
| `/` | `HomePage` | Complete (milestone 1) | 3D Hero Pavilion, Placeholder Notice, Practice Intro, Construction Priority Band, Core Capabilities List, Asymmetric Featured Projects, 5-Step Workflow, Placeholder Metrics Strip, Closing CTA |
| `/construction` | `ConstructionPage` | Complete (milestone 1) | Dark Construction Hero, Interactive 5-Stage 3D Visualizer + Spec Panel, 6 Capabilities Grid, QA/Safety Standards, Filtered Construction Records |
| `/architecture` | `ArchitecturePage` | Foundation Ready | Editorial Header, Placeholder Notice, Prepared Expansion Slots, Illustrative Records |
| `/interior-design` | `InteriorDesignPage` | Foundation Ready | Editorial Header, Placeholder Notice, Prepared Expansion Slots, Illustrative Records |
| `/projects` | `ProjectsPage` | Complete (template) | Category Filter Bar, Keyword Search, Sort Select, Empty State, Responsive Grid |
| `/projects/:slug` | `ProjectDetailPage` | Complete (template) | Breadcrumb, Hero Lightbox Trigger, Overview & Concept, Specifications Table, Gallery Strip, Related Records |
| `/about` | `AboutPage` | Foundation Ready | Header, Integrity Notice, Story/Vision/Team/Certifications Placeholders, Metrics Row |
| `/contact` | `ContactPage` | Complete (server API) | Contact Placeholders Sidebar, Validated `EnquiryForm` |
| `*` | `NotFoundPage` | Complete | 404 heading, recovery links to Home and Construction |

All placeholder copy and demonstration records are explicitly marked until verified RK Architect content is supplied.

See also: [ROUTING_AND_NAVIGATION.md](ROUTING_AND_NAVIGATION.md), [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md).
