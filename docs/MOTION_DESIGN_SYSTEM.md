# Motion Design System

## 1. Motion Philosophy & Technical Principles
- **Purpose Over Decoration:** Every motion communicates spatial scale, structural progression, camera perspective, or material craft. Zero bouncing SaaS cards, zero pulsing status dots, zero random floating circles.
- **GPU Compositing Only:** Animate `transform` (`translate3d`, `scale`, `rotateX/Y`), `opacity`, and restrained `clipPath` insets. Never animate `width`, `height`, `top`, `left`, or `filter` blur on large surfaces during transitions.
- **Easing Tokens:**
  - `ARCHITECTURAL_EASE`: `[0.16, 1, 0.3, 1]` (crisp deceleration, zero overshoot — UI reveals, hairline rules, editorial text masks).
  - `CINEMA_EASE`: `[0.22, 1, 0.36, 1]` (long, weighted filmic settle for cross-dissolves and aperture reveals).
  - `CAMERA_EASE`: `[0.25, 0.1, 0.25, 1]` (continuous studio dolly / crane motion across `8–10s` scene durations).
- **Reduced Motion Contract:**
  - `MotionConfig reducedMotion="user"` in `src/App.jsx`.
  - `useReducedMotion()` inside hero/cinema components replaces multi-axis camera panning/parallax with gentle `0.25s–0.3s` opacity fades.
  - `src/index.css` `@media (prefers-reduced-motion: reduce)` disables smooth scroll and clamps CSS durations.

---

## 2. Page-Specific Motion Directions

### 2.1 Home (`/`)
- **Direction:** Cinematic camera movement, image transitions, and scroll-linked editorial cadence.
- **Mechanics:**
  - Hero: Continuous multi-scene camera push/pull/pan + cross-dissolve (`1.4s`) + subtle scroll-out parallax.
  - `PinnedStoryRail`: Scroll-progress driven chapter crossfade (`useScroll` + `useMotionValueEvent` thresholds `0.34` / `0.68`).
  - `BlueprintSlider`: Direct 1:1 pointer-captured `clipPath` scrub with zero lag.
  - `HoverProjectIndex`: Smooth scale-and-opacity plate swap (`0.5s`) synced to row hover/focus.

### 2.2 Construction (`/construction`)
- **Direction:** Cinematic architectural film opening transitioning into interactive exploded/staged 3D construction progression.
- **Mechanics:**
  - `ConstructionCinemaHero` (Implemented): Per-scene bespoke camera choreography (`scale`, `x`, `y`, subtle `rotateX`/`rotateY` perspective drift, `transformOrigin` anchored to structural focal points) + `clipPath` directional aperture reveal + depth vignette parallax.
  - `ConstructionStageStudio` / `ConstructionScene3D` (Implemented): Frame-rate-independent Three.js exponential damping (`1 - Math.exp(-5.8 * dt)`) interpolating camera position/target, crane jib yaw (`(stage - 1) * 0.2 - 0.1`), lighting preset colors, and interior emissive glow. Instant snap on software WebGL or reduced motion; manual orbit `start` immediately cancels camera interpolation.

### 2.3 Architecture (`/architecture`)
- **Direction:** Spatial exploration, plan-to-model transitions, and orthographic datum reveals.
- **Mechanics:**
  - Hairline coordinate axes (`DraftRule` horizontal & vertical axis lines) draw across the viewport before spatial typography enters.
  - Typology switcher (`Masterplanning`, `Residential`, `Commercial`) uses crisp directional slide/clip transitions (`0.4s`, `ARCHITECTURAL_EASE`) between plan/elevation views and structural notes.
  - Drawing stage scrubber transitions cleanly between schematic grid, section cut, and elevation massing.

### 2.4 Interior Design (`/interior-design`)
- **Direction:** Material-focused transitions, atmospheric light shifts, and tactile reveals.
- **Mechanics:**
  - Slow aperture `CurtainMedia` reveals (`0.95s`) emphasizing texture over speed.
  - Interactive Material Palette uses smooth cross-dissolve swaps with restrained surface sheen/luminance transitions (no harsh jumps).
  - Lighting strategy comparison smoothly transitions between daylight and warm recessed evening ambience.

### 2.5 Projects (`/projects`)
- **Direction:** Editorial image reveals, asymmetric layout settling, and responsive filtering.
- **Mechanics:**
  - Filter pill uses Framer Motion `layoutId` spring indicator (`stiffness: 380, damping: 32`).
  - Filtered grid uses `AnimatePresence mode="popLayout"` with staggered `0.04s` entrance so category switches reorganize cleanly without jarring jumps.
  - Hover zoom (`scale(1.035)`, `760ms`) stays strictly inside `overflow-hidden` plates.

### 2.6 Project Details (`/projects/:slug`)
- **Direction:** Documentary storytelling, scroll-linked plate reveals, and architectural drawing inspection.
- **Mechanics:**
  - Hero documentary plate opens with subtle upward curtain clip; narrative sections reveal cleanly once on scroll (`viewport={{ once: true, amount: 'some' }}`).
  - Drawing/plate gallery opens `LightboxModal` with clean keyboard/button navigation.

### 2.7 About (`/about`)
- **Direction:** Editorial transitions, studio storytelling, and purposeful methodology timeline progression.
- **Mechanics:**
  - Working methodology timeline uses a scroll-linked hairline spine (`scaleY` driven by `useScroll`) lighting up each stage sequentially as the reader moves down the page.
  - Typographic `RevealLine` headlines stay tight (`0.7s`) with zero bounce.

### 2.8 Contact (`/contact`)
- **Direction:** Restrained transitions, precise form focus states, and calm confirmation feedback.
- **Mechanics:**
  - No distracting scroll parallax or cursor followers over form fields.
  - Crisp `160ms` border-color focus transitions (`#8C6B4A` / `#C69E73`), inline validation error mount, and a single `0.4s` upward settle when displaying the `RKA-YYYY-XXXXXX` confirmation receipt.

## 3. Performance & Compatibility Rules
- Avoid running `requestAnimationFrame` loops when a 3D scene is static (`ConstructionScene3D` renders on demand and stops when camera/lighting damping settles).
- Preload only active + next hero image; use `loading="lazy"` and `decoding="async"` on downstream plates.
- Keep `Route` transitions short (`0.36s`) inside `App.jsx` so navigation never feels sluggish.
