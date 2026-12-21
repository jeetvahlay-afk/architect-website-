# Deployment Guide

## Build Output
Run `npm run build` to generate the optimized static SPA bundle in `dist/`, with code-split chunks for `three-vendor`, `motion-vendor`, and lazy-loaded route pages.

## Hosting Requirements
- Configure SPA history fallback so all routes (`/construction`, `/architecture`, `/interior-design`, `/projects/:slug`, `/about`, `/contact`) serve `index.html`.
- Set `VITE_ENQUIRY_ENDPOINT` and `VITE_SITE_URL` in the hosting environment before building.
- Verify `public/robots.txt` and `public/sitemap.xml` match the production domain.
