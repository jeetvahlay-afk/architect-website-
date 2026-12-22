# Requirements

## Functional Requirements Status

| Requirement | Status | Implementation |
|---|---|---|
| Consistent 3-zone top navigation and responsive mobile drawer | Implemented | `src/components/SiteHeader.tsx` |
| Construction-led homepage with real-time 3D pavilion hero | Implemented | `src/pages/HomePage.tsx`, `src/components/HeroScene3D.tsx` |
| Daylight / Golden Hour / Dusk lighting switcher | Implemented | `src/three/lightingPresets.ts` |
| Complete Construction page with 5-stage 3D builder | Implemented | `src/pages/ConstructionPage.tsx`, `src/components/ConstructionScene3D.tsx` |
| Architecture and Interior Design route foundations | Implemented | `src/pages/ArchitecturePage.tsx`, `src/pages/InteriorDesignPage.tsx` |
| Filterable, searchable, sortable portfolio and detail views | Implemented | `src/pages/ProjectsPage.tsx`, `src/pages/ProjectDetailPage.tsx` |
| Lightbox gallery viewer with keyboard controls | Implemented | `src/components/LightboxModal.tsx` |
| About foundation page with verified-data placeholders | Implemented | `src/pages/AboutPage.tsx` |
| Validated server-backed enquiry API and form | Implemented | `server.ts`, `src/components/EnquiryForm.tsx`, `src/lib/validation.ts` |
| Catch-all 404 page | Implemented | `src/pages/NotFoundPage.tsx` |
| Interactive Architecture floor selector | Planned | Deferred until post-Construction milestone |
| Interactive 3D Interior room configurator | Planned | Deferred until post-Construction milestone |
| External email / CRM relay for enquiries | Pending config | Optional `ENQUIRY_WEBHOOK_URL` documented in `.env.example` |

## Non-Functional Requirements
- Responsive layouts tested across desktop (`1440x900`) and mobile (`390x844`) viewports with no horizontal overflow.
- WCAG 2.2 AA accessibility targets including skip link, semantic landmarks, keyboard operation, visible focus indicators, and static text equivalents for 3D scenes.
- Graceful WebGL detection and static architectural photography fallback when WebGL is unavailable or lost.
- Security headers, strict input validation, honeypot spam trap, and per-IP rate limiting on `/api/enquiry`.

See also: [TESTING_AND_QUALITY_ASSURANCE.md](TESTING_AND_QUALITY_ASSURANCE.md), [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).
