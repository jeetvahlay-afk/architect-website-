# Animation and Interactions

## Motion System
- Architectural settling curve: `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-architectural`).
- Routine UI transitions (button hovers, nav underlines, dock collapse, stage switches) animate strictly compositor-only properties (`transform`, `opacity`) and settle quickly (`160–220ms`).
- Subtle image hover zoom (`scale(1.03)`) on editorial project frames runs over `600ms`.

## 3D Interpolation
- Camera transitions, lighting mood cross-fades, water tint, interior emissive glow, and tower crane jib angles interpolate smoothly using frame-rate-independent exponential damping (`1 - Math.exp(-k * dt)`).
- Scripted camera preset transitions cancel immediately when the user initiates manual orbit interaction (`OrbitControls` `start` event) so automation never fights the pointer.
- On software WebGL or when `prefers-reduced-motion: reduce` is active, damping snaps immediately to target values to avoid slow multi-frame queues.

## Reduced Motion Compliance
`src/index.css` includes a `@media (prefers-reduced-motion: reduce)` rule disabling smooth scroll and reducing CSS transition/animation durations. Essential content is immediately readable in the DOM with no scroll-lock or arrival animation blocking access.

See also: [3D_IMPLEMENTATION.md](3D_IMPLEMENTATION.md), [ACCESSIBILITY.md](ACCESSIBILITY.md).
