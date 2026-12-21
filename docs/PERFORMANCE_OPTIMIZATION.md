# Performance Optimization

## Targets
Use Core Web Vitals as targets, measured on representative pages and devices:
- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

These are targets, not measured project results.

## Frontend
- Split code by route and feature.
- Lazy-load non-critical components and 3D scenes.
- Avoid unnecessary dependencies and large bundles.
- Reserve image and media dimensions to prevent layout shifts.
- Prioritize only the actual above-the-fold hero asset.
- Use responsive images and modern formats.

## 3D and media
- Compress models and textures.
- Limit draw calls, shader complexity and real-time effects.
- Use LOD or simplified assets where appropriate.
- Pause offscreen scenes.
- Provide static fallbacks for constrained devices.
- Avoid autoplaying large video or audio.

## Measurement
Record Lighthouse and field metrics by route, viewport and test conditions. Do not claim a performance score without a dated test report.
