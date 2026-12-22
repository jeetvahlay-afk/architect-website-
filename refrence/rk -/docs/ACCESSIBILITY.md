# Accessibility

## Target
WCAG 2.2 AA baseline across navigation, typography, contrast, forms, and 3D alternatives.

## Implemented Measures
- **Skip Link:** Hidden `.skip-link` jumps keyboard focus directly to `<main id="main-content">`.
- **Semantic Landmarks & Hierarchy:** Proper `<header>`, `<nav aria-label="...">`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, and single `<h1>` per route.
- **Focus Visibility:** Consistent `2px solid #8C6A4A` `:focus-visible` outlines with `3px` offset.
- **3D Accessibility:** WebGL canvases are marked `aria-hidden="true"`. Every interactive 3D capability (stage switching 01–05, progress indicator, structural focus, deliverables list, camera reset, lighting mood toggles) is mirrored as native keyboard-accessible DOM controls and live text (`aria-live="polite"`) outside the canvas.
- **Forms:** Explicit `<label htmlFor>`, `aria-invalid`, `aria-describedby` linked error paragraphs, `role="alert"` for server errors, and `role="status"` for confirmation receipts.
- **Media:** Descriptive `alt` text on all content images; `LightboxModal` uses native `<dialog>` with `Escape` and arrow key support.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables smooth scrolling, minimizes transitions, and snaps 3D camera/lighting changes cleanly.

## Manual Testing Reminder
Automated checks do not prove WCAG conformance. Complete screen-reader testing (NVDA/VoiceOver), full keyboard-only traversal, and zoomed-viewport checks before public launch.

See also: [UI_UX_GUIDELINES.md](UI_UX_GUIDELINES.md), [TESTING_AND_QUALITY_ASSURANCE.md](TESTING_AND_QUALITY_ASSURANCE.md).
