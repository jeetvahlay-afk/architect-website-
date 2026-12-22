# UI/UX Guidelines

## Top Bar Contract (`src/components/SiteHeader.tsx`)
Every page shares a strict one-row, three-zone header (`h-[68px]`):
1. **Brand Zone:** Single-line `RK Architect` wordmark with no attached badge or subtitle.
2. **Navigation Zone:** Five concise single-line links (`Construction`, `Architecture`, `Interiors`, `Projects`, `About`) using bottom underline indicators on hover and `aria-current="page"`.
3. **Action Zone:** One primary bronze CTA button (`Enquire`) linking to `/contact`, plus mobile drawer trigger on `< md` viewports.

## Interaction Principles
- Every interactive control has a real state transition, navigation destination, or API call.
- Controls use plain human language (`Explore Construction`, `Reset`, `Next Stage`, `Submit Project Enquiry`).
- Interactive filter buttons, stage selectors, and lighting switches expose `aria-pressed` states.
- Both 3D viewports use a **collapsible bottom control dock** so the center of the architectural model remains unobstructed. Pressing `H` toggles the hero dock visibility.

## Visual Hierarchy
- Construction is elevated directly from the hero CTA, section 02 feature band, and first item in navigation and discipline rows.
- Every viewport keeps essential copy, specifications, and enquiry pathways in standard DOM text outside the WebGL canvas.
- Placeholder notices appear quietly above configurable sections so reviewers can immediately distinguish draft copy from verified information.

See also: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [ACCESSIBILITY.md](ACCESSIBILITY.md).
