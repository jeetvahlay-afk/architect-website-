# 3D Implementation

## Architecture Choice: Direct Three.js
Direct `three` was selected over React Three Fiber to maintain clean React 19 compatibility, deterministic GPU resource disposal, explicit `isSoftwareGl` rendering budgets, and zero external 404 model dependencies.

## Shared Modules (`src/three/`)
- `webglSupport.ts`:
  - `detectWebGLSupport()` checks WebGL capability and inspects the unmasked GPU renderer string for software renderers (`SwiftShader`, `llvmpipe`, `softpipe`, `Software`, `Basic Render`). Immediately releases the probe context via `loseContext()`.
  - `afterDraw()` uses WebGL2 `fenceSync` + `gl.flush()` polling with an 80 ms pause so software WebGL never starves the browser main thread.
  - `disposeObject3D()` traverses and disposes unique geometries and materials cleanly.
  - `createRadialContactShadowTexture()` generates a soft grounding shadow disc.
- `materials.ts`:
  - Procedural `CanvasTexture` PBR maps for board-formed concrete (albedo + bump + tie holes), travertine ashlar stone (albedo + bump), slatted timber soffits, and stone forecourt paving.
  - Albedo maps use `THREE.SRGBColorSpace`; bump maps remain linear (`THREE.NoColorSpace`).
  - Calibrated roughness/metalness contrast across concrete (`0.84`), stone (`0.68`), timber (`0.64`), bronze (`0.28`, metalness `0.88`), steel (`0.36`, metalness `0.82`), and glazing (`MeshPhysicalMaterial`).
- `lightingPresets.ts`:
  - Three architectural mood presets (`day`, `golden`, `dusk`) defining sky/fog, directional key light, hemisphere sky/ground fill, rim light, exposure, water tint, and interior emissive glow.

## Implemented Scenes
1. **Hero Architectural Pavilion (`src/three/buildPavilion.ts` + `src/components/HeroScene3D.tsx`)**
   - Multi-part `THREE.Group`: continuous terrain receding into fog, forecourt paving, contact shadow disc, shallow reflecting pool with travertine coping, stepped plinth, board-formed concrete shear walls, cantilevered upper slab with timber soffits, glazing curtain wall with bronze mullions, `InstancedMesh` bronze solar louvres, interior glowing walls, a grounded travertine planter bed with fanned ornamental grass clusters and low boxwood mounds, and `InstancedMesh` courtyard trees.
   - Defaults to the `dusk` lighting preset framed cleanly to the right of the hero editorial copy; controls include Daylight / Golden Hour / Dusk mood buttons, Perspective / Elevation / Aerial camera presets, Reset button, OrbitControls drag/zoom, and a collapsible bottom dock (`H` shortcut).
2. **5-Stage Construction Builder (`src/three/buildConstructionModel.ts` + `src/components/ConstructionScene3D.tsx`)**
   - Stage 1 (`excavationAndFootings`): Gravel pad, retaining curb, 12 isolated pad footings, grade tie beams, ground slab, `InstancedMesh` column starter rebar cages.
   - Stage 2 (`structuralFrame`): Central shear core, multi-level column grid, suspended floor slabs, steel roof portal girders.
   - Stage 3 (`buildingEnvelope`): Precast spandrels, rear/west enclosure walls, glazing curtain walls, mullions, roof parapet.
   - Stage 4 (`interiorAndExteriorFinish`): Travertine piers, timber soffits, `InstancedMesh` anodized bronze fins, crown trim, interior glow planes, entry canopy.
   - Stage 5 (`landscapeAndSiteComplete`): Paved forecourt, entry steps, reflecting basin, bollards, `InstancedMesh` perimeter trees.
   - `constructionProps`: Active during stages 1–3, hidden during stages 4–5 (steel scaffolding, material pallet stack, multi-part tower crane whose jib swings smoothly per stage).

## Resilience & Fallbacks
- Both scenes initialize `RoomEnvironment` via `PMREMGenerator` on every device so metallic bronze and steel retain crisp reflections.
- When WebGL is unsupported or `webglcontextlost` fires, the components hide the canvas and display high-resolution generated architectural photography with contextual labels.
- Note: All 3D models are procedural **illustrative demonstration geometry** until client-provided GLB/BIM assets are commissioned.

See also: [PERFORMANCE_OPTIMIZATION.md](PERFORMANCE_OPTIMIZATION.md), [ASSET_MANAGEMENT.md](ASSET_MANAGEMENT.md).
