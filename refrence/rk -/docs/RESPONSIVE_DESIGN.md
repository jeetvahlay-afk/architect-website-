# Responsive Design

## Layout Strategy
Layouts are deliberately composed for desktop, tablet, and mobile rather than uniformly scaled down:
- **Desktop (`>= 1024px`):** Full-width editorial grids up to `max-w-[1440px]`, 3-zone single-row header, hero semantic headline positioned on the left flank over a measured gradient scrim leaving the 3D pavilion center unobstructed, Construction 3D canvas paired side-by-side (`8 / 4` columns) with the stage specification panel.
- **Tablet (`768px–1023px`):** Balanced 2-column capability and project grids, stacked Construction viewer above full-width stage specification card, single-row top navigation.
- **Mobile (`< 768px`):** Compact `68px` sticky header (under 9% of an 844px mobile viewport height), accessible slide-down navigation drawer, Hero intro text stacked cleanly **above** the `460px` 3D canvas so mobile users never encounter text-over-model crowding, full-width form fields, wrapping toolbar controls inside bottom 3D docks, and generous touch targets.

## Target Verification Widths
Verify at: `360px`, `375px`, `390px`, `414px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`. Enforce `overflow-x: hidden` only as a safety guard while fixing root wrapping/sizing causes directly.

See also: [UI_UX_GUIDELINES.md](UI_UX_GUIDELINES.md), [TESTING_AND_QUALITY_ASSURANCE.md](TESTING_AND_QUALITY_ASSURANCE.md).
