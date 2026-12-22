# Frontend Guidelines

## Conventions
- Write functional React components in TypeScript with explicit prop interfaces.
- Keep `allowImportingTsExtensions` compatible imports consistent (`.ts` / `.tsx` extensions matching `tsconfig.json` and Node ESM).
- Use semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) before generic `<div>` containers.
- Avoid placing decorative emojis or Unicode ornament in UI text, logs, error messages, or comments.

## State Management
- Prefer local React state (`useState`, `useMemo`) for page UI such as search/filter controls, active construction stage, lightbox index, and form inputs.
- Sync URL query parameters (`useSearchParams`) for bookmarkable portfolio category filters (`/projects?category=Construction`) and pre-selected enquiry categories (`/contact?category=Architectural%20Design`).
- Never introduce global state stores unless cross-route persistence genuinely requires them.

## Forms & Validation
- Reuse `validateEnquiryPayload()` from `src/lib/validation.ts` on both client and server to prevent rule drift.
- Always render clear loading, validation error, server error, and receipt confirmation states.

## Cleanup
- Remove all `window` event listeners, `OrbitControls` listeners, animation frames, timers, and GPU resources inside `useEffect` cleanup functions.

See also: [COMPONENT_DOCUMENTATION.md](COMPONENT_DOCUMENTATION.md), [WEBSITE_ARCHITECTURE.md](WEBSITE_ARCHITECTURE.md).
