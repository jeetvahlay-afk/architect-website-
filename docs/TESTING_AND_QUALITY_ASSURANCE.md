# Testing and Quality Assurance (`docs/TESTING_AND_QUALITY_ASSURANCE.md`)

## Automated Verification Commands
- `npm run lint` — ESLint 9 (`eslint.config.js`) across all `.js` and `.jsx` files.
- `npm test` — Vitest + React Testing Library (`src/test/App.test.jsx`).
- `npm run build` — Vite production bundle verification (`dist/`).

## Verified Automated Coverage (`src/test/App.test.jsx`)
1. Homepage rendering, `RK Architect` branding, and Construction-first hero CTA (`/construction`).
2. Construction route loading and 5-stage interactive tab switching (`01` -> `02` / `40% COMPLETE`).
3. Architecture page floor selection (`L01 Level 01`) and spatial spec update.
4. Interior Design page material & lighting preset switching.
5. Projects portfolio category filtering.
6. Contact form validation, accessible error messages, and unconfigured-endpoint handling (no false success).

## Browser & Performance Profiling Status
- Live HTTP inspection of `https://architect-website.wasmer.app/` confirmed `HTTP 200`.
- Automated Chrome DevTools MCP inspection and Lighthouse profiling could not execute in this environment because `DevToolsActivePort` was unavailable (no Chrome remote debugging session active).
