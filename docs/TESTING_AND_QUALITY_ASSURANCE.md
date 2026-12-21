# Testing and Quality Assurance

## Automated Verification Commands
- `npm run lint` — ESLint 9 across all `.js` and `.jsx` files (0 errors, 0 warnings target)
- `npm test` — Vitest + React Testing Library (`src/test/App.test.jsx`)
- `npm run build` — Vite production bundle verification (`dist/`)

## Implemented Test Coverage (`src/test/App.test.jsx`)
1. Homepage rendering, RK Architect branding, and Construction-first hero CTA.
2. Construction page route loading and 5-stage interactive tab switching.
3. Architecture page floor selection (`L01 Level 01`) and spatial spec display.
4. Interior Design page material & lighting preset controls.
5. Projects portfolio category filtering.
6. Contact form validation, error states, and unconfigured-endpoint handling (no fake success).

## Pending Verification
- Live headless/manual browser WebGL visual inspection and Lighthouse profiling (blocked in current environment because Chrome DevTools remote debugging `DevToolsActivePort` was unavailable).
