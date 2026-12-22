# Maintenance Guide

## Common Developer Tasks

### Adding or Replacing a Project Record
1. Save approved photography under `src/assets/images/`.
2. Add or update an entry in `PROJECTS_CATALOG` inside `src/data/projects.ts`.
3. Set `isIllustrative: false` once the record represents verified RK Architect work.
4. Update the asset register inside [ASSET_MANAGEMENT.md](ASSET_MANAGEMENT.md).

### Updating Company Details & Metrics
Edit `SITE_CONFIG` and `PLACEHOLDER_METRICS` in `src/data/siteConfig.ts`. All header links, footer contact blocks, and placeholder notices read from this single module.

### Adding a New Construction Stage or Adjusting Geometry
1. Update `CONSTRUCTION_STAGES` in `src/lib/construction.ts`.
2. Add corresponding meshes to `buildConstructionModel.ts` under `src/three/`.
3. Update `ConstructionScene3D.tsx` visibility sync and unit tests in `src/lib/construction.test.ts`.

### Updating Dependencies
Review security advisories periodically and verify `npm run test`, `npm run lint`, `npm run build`, and visual browser checks after upgrading `three`, `react`, or `vite`.

See also: [WEBSITE_ARCHITECTURE.md](WEBSITE_ARCHITECTURE.md), [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md).
