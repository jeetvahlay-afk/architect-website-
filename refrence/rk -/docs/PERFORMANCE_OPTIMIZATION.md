# Performance Optimization

## Targets (Not Yet Field-Measured)
- LCP: `<= 2.5s`
- INP: `<= 200ms`
- CLS: `<= 0.1`

Field Web Vitals must be measured after production deployment on real devices before claiming target scores.

## Rendering & 3D Optimizations Implemented
- **On-Demand Rendering:** Both `HeroScene3D` and `ConstructionScene3D` use a coalesced `requestRender()` queue rather than spinning an unconditional 60Hz loop when static.
- **Software WebGL Detection:** On software renderers (`SwiftShader`, `llvmpipe`, etc.), pixel ratio is capped at `1`, antialiasing/shadows/transmission are skipped, and frame follow-ups pace via `afterDraw()` (`gl.fenceSync` + 80ms wait).
- **Hardware GPU Budgets:** Pixel ratio capped at `2`, single shadow-casting directional light (`1024x1024` tight orthographic frustum), and shared procedural `CanvasTexture` PBR materials.
- **Instancing:** Repeated bronze louvres, rebar starter bars, trees, and linear grasses use `THREE.InstancedMesh` with `computeBoundingSphere()`.
- **No `backdrop-filter` Over WebGL:** Overlays use solid/semi-opaque `rgba` surfaces to avoid costly GPU/CPU compositing stalls.
- **Zero Per-Frame Allocations:** Module-level scratch `THREE.Vector3` and `THREE.Color` instances avoid garbage collection during transitions.

## Media & Layout Optimizations
- Below-the-fold images use `loading="lazy"` inside explicit aspect-ratio containers (`aspect-[4/3]`, `aspect-[16/10]`, `aspect-[16/9]`) to prevent cumulative layout shifts.
- CSS transitions animate only compositor properties (`transform`, `opacity`).

See also: [3D_IMPLEMENTATION.md](3D_IMPLEMENTATION.md), [TESTING_AND_QUALITY_ASSURANCE.md](TESTING_AND_QUALITY_ASSURANCE.md).
