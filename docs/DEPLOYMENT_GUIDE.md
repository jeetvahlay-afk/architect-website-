# Deployment Guide

## Build & Runtime Commands
- **Install dependencies:** `npm install` (or `bun install` matching `bun.lock`)
- **Development server:** `npm run dev` (starts `tsx server.ts` on port `3000` with Vite middleware)
- **Production build:** `npm run build` (outputs static assets and copied `src/assets/` into `dist/`)
- **Production server:** `NODE_ENV=production npm start` (runs `node server.ts` serving `dist/` and `/api/*`)

## Pre-Launch Checklist
1. Confirm hosting environment runs Node.js 22+ with TypeScript stripping support (or compile `server.ts` to JS with `esbuild` if targeting older Node LTS versions).
2. Configure environment variables (`PORT`, `APP_URL`, optional `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_NOTIFY_EMAIL`) in the hosting platform secret store.
3. Update `public/sitemap.xml` with the live production HTTPS domain.
4. Replace placeholder copy, metrics, contact details, and illustrative project records with client-approved content.
5. Verify HTTPS, security headers, and `/api/health` + `/api/enquiry` behavior after deployment.
6. Smoke-test direct reloads on nested routes (`/construction`, `/projects`, `/projects/<slug>`, `/contact`).

## Rollback
Use the hosting provider's immutable revision rollback (for example, Cloud Run revision traffic splitting) to revert to the previous healthy release immediately if smoke checks fail.

See also: [ENVIRONMENT_CONFIGURATION.md](ENVIRONMENT_CONFIGURATION.md), [MAINTENANCE_GUIDE.md](MAINTENANCE_GUIDE.md).
