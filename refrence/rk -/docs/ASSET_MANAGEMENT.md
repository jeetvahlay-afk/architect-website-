# Asset Management

All raster photography in this milestone is locally hosted under `src/assets/images/` and copied into `dist/src/assets/` during build by the `copy-unbundled-src-assets` plugin inside `vite.config.ts`. No unverified external image CDNs are used.

## Asset Register

| Path | Aspect | Source / Owner | Role | Status |
|---|---|---|---|---|
| `/src/assets/images/hero_pavilion_fallback_1797886148384.jpg` | 16:9 | AI-generated project asset | Hero 3D fallback & Pavilion demo record | Illustrative |
| `/src/assets/images/construction_execution_1797886150504.jpg` | 16:9 | AI-generated project asset | Construction priority band, QA section, Construction demo fallback | Illustrative |
| `/src/assets/images/project_civic_concrete_1797886148749.jpg` | 4:3 | AI-generated project asset | Precast Commercial Block demo record | Illustrative |
| `/src/assets/images/project_courtyard_villa_1797886149625.jpg` | 4:3 | AI-generated project asset | Courtyard Stone Residence demo & Architecture foundation | Illustrative |
| `/src/assets/images/project_atrium_interior_1797886149081.jpg` | 4:3 | AI-generated project asset | Travertine Atrium demo & Interior Design foundation | Illustrative |
| `/src/assets/images/studio_drafting_model_1797886150907.jpg` | 16:9 | AI-generated project asset | Homepage intro, About foundation, Massing study demo | Illustrative |

## 3D Textures
All 3D textures (board-formed concrete, travertine stone, timber slats, paving slabs, radial contact shadow) are generated procedurally in `src/three/materials.ts` and `src/three/webglSupport.ts` via HTML5 Canvas (`CanvasTexture`). Zero external `.glb`, `.hdr`, or `.png` fetches occur at runtime.

## Replacing With Real Client Assets
1. Add verified photography under `src/assets/images/` using descriptive filenames (prefer WebP/AVIF for production compression).
2. Update `GENERATED_MEDIA` paths in `src/data/siteConfig.ts` and project entries in `src/data/projects.ts`.
3. Update `alt` descriptions, set `isIllustrative: false`, and record license/photographer details in this register.

See also: [3D_IMPLEMENTATION.md](3D_IMPLEMENTATION.md), [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).
