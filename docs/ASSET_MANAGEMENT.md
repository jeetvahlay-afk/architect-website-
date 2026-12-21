# Asset Management (`docs/ASSET_MANAGEMENT.md`)

## Local Architectural Visual Assets (`src/assets/images/`)
All image assets are bundled locally via Vite ES imports in `src/data/projects.js` with explicit width/height attributes to prevent CLS.

| Filename | Dimensions | Size | Format | Usage | Provenance / Classification |
|---|---|---|---|---|---|
| `construction-commercial.jpg` | `1248x832` | `725,185` B | JPEG | Homepage Construction Spotlight, Construction Hero & Study | AI-generated concept visualization (Demonstration) |
| `residence-monolith.jpg` | `1344x756` | `710,658` B | JPEG | Hero fallback & Monolith Residence Study | AI-generated concept visualization (Demonstration) |
| `industrial-steel-hub.jpg` | `1344x756` | `634,270` B | JPEG | Atrium Logistics & Industrial Hub Study | AI-generated concept visualization (Demonstration) |
| `courtyard-pavilion.jpg` | `1248x832` | `745,317` B | JPEG | Architecture Page & Courtyard Pavilion Study | AI-generated concept visualization (Demonstration) |
| `interior-travertine.jpg` | `1248x832` | `687,392` B | JPEG | Interior Design Page & Travertine Interior Study | AI-generated concept visualization (Demonstration) |

## Procedural 3D Textures (`src/scenes/materials/proceduralTextures.js`)
- `createBoardFormedConcreteTexture()` — 512x512 procedural formwork bands, aggregate grain, and tie-rod recesses.
- `createTravertineTexture()` — 512x512 procedural sedimentary veining and stone slab joints.
- `createOakTimberTexture()` — 512x512 procedural smoked oak planks.

All procedural `THREE.CanvasTexture` and material instances are memoized and explicitly `.dispose()`d on component unmount.

## Replacing With Verified Client Assets
Replace `.jpg` files in `src/assets/images/` (or update imports in `src/data/projects.js`) and update `projectsData` metadata when verified RK Architect photography or compressed `.glb`/`.gltf` models are supplied.
