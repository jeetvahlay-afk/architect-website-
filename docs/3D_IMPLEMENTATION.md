# 3D Implementation

## Architecture
All 3D scenes render inside `src/scenes/SceneViewport.jsx`, which provides:
- WebGL capability detection (`src/hooks/useWebGLSupport.js`).
- `SceneErrorBoundary` (`src/components/SceneErrorBoundary.jsx`) to catch runtime WebGL failures.
- Accessible static fallback (`<div className="scene-fallback">`) when WebGL is unavailable.
- `@react-three/drei` `useProgress` loading indicator.
- Adaptive `dpr={[1, 1.75]}`, soft shadows, and `THREE.ACESFilmicToneMapping`.

## Implemented Scenes

1. **`HeroArchitecturalScene.jsx`** (Homepage `/`)
   - Multi-level architectural building with concrete, dark steel, copper louvers, reflecting basin, and transmissive glass.
   - Day / Dusk lighting presets, pointer-influenced camera parallax (disabled when `prefers-reduced-motion` is active), scroll elevation adjustment, OrbitControls, and Reset Camera trigger.
   - Disposes custom `MeshStandardMaterial` and `MeshPhysicalMaterial` instances on unmount.

2. **`ConstructionStagesScene.jsx`** (`/construction`)
   - Interactive 5-stage modular construction sequence (`constructionStages` in `src/data/constructionData.js`):
     1. Foundation & Substructure
     2. Structural Framework
     3. Building Envelope & Roofing
     4. Exterior & Interior Finishing
     5. Completed Structure & Handover
   - Smoothly interpolates camera position and OrbitControls target per stage.

3. **`ArchitectureExplorerScene.jsx`** (`/architecture`)
   - Interactive floor selection (`ARCHITECTURE_FLOORS` in `src/data/architectureData.js`) via 3D mesh click or UI buttons, highlighting the selected level and interpolating the camera. Includes Day/Dusk toggle and Reset View.

4. **`InteriorRoomScene.jsx`** (`/interior-design`)
   - 360-degree orbitable interior room with live switching for Wall Finish (`ivory`, `concrete`, `sandstone`), Floor Material (`oak`, `travertine`, `concrete`), Lighting Preset (`daylight`, `evening`, `studio`), and Style Preset (`minimalist`, `contemporary`, `luxury`).
