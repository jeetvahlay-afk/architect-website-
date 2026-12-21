# 3D Implementation (`docs/3D_IMPLEMENTATION.md`)

## Architecture
All 3D experiences mount inside `src/scenes/SceneViewport.jsx`, which provides:
- WebGL capability detection (`src/hooks/useWebGLSupport.js`).
- `SceneErrorBoundary` (`src/components/SceneErrorBoundary.jsx`) for graceful fallback on context loss or errors.
- `IntersectionObserver` visibility gating (`frameloop={isVisible ? 'always' : 'demand'}`) to pause off-screen rendering loops.
- `React.lazy` code-splitting on every route so `three-vendor` does not block initial HTML/CSS/typography paint.
- Static photographic fallback (`fallbackImage` + accessible technical description) when WebGL is unsupported.
- `StudioEnvironment.jsx` using `@react-three/drei` `<Environment resolution={128}>` and `<Lightformer>` panels for physically plausible IBL reflections.

## Implemented 3D Scenes

1. **`HeroArchitecturalScene.jsx`** (`/`)
   - Multi-level architectural pavilion with stepped limestone plinth, reflecting water basin, board-formed concrete core, glazed curtain wall with vertical steel mullions, timber soffits, vertical brise-soleil fins, and rooftop clerestory monitor.
   - Daylight/Dusk lighting presets, pointer-influenced camera parallax (disabled when `prefers-reduced-motion` is true), scroll-depth camera adjustment, OrbitControls, and Reset Camera.

2. **`ConstructionStagesScene.jsx`** (`/construction`)
   - Interactive 5-stage modular engineering model driven by `src/data/constructionData.js`:
     1. Foundation & Substructure (pad footings, baseplates, perimeter grade beams)
     2. Structural Framework (steel columns, floor slabs, shear core, roof steel beams)
     3. Building Envelope & Roofing (masonry infill walls, roof deck)
     4. Exterior & Interior Finishing (curtain-wall glazing, timber soffits, travertine fins)
     5. Completed Structure & Handover (landscaped travertine plaza, reflecting basin, interior lighting)

3. **`ArchitectureExplorerScene.jsx`** (`/architecture`)
   - Interactive multi-level building with vertical structural core, travertine-textured floor slabs, direct 3D mesh click or button floor isolation (`L00`–`L03`), smooth camera lerping, Daylight/Dusk toggle, and Reset View.

4. **`InteriorRoomScene.jsx`** (`/interior-design`)
   - 360-degree orbitable architectural living space with live procedural material switching (Wall: Ivory/Concrete/Sandstone; Floor: Oak/Travertine/Concrete), Lighting Presets (Daylight/Evening/Studio), and Style Presets (Minimalist/Contemporary/Luxury).
