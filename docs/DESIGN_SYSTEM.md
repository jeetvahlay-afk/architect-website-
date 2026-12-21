# Design System (`docs/DESIGN_SYSTEM.md`)

## Implemented Visual Tokens (`src/styles/tokens.css`)

### Color Palette
- `--color-paper: #f5f3ee` — Primary limestone paper background
- `--color-surface: #ffffff` — Elevated gallery white surface
- `--color-stone: #e8e4da` — Secondary warm travertine surface
- `--color-slate-dark: #13171c` — Cast-iron charcoal for 3D viewports and technical bands
- `--color-slate-panel: #1b2128` — Graphite structural control panel
- `--color-ink: #111315` — Primary typography ink
- `--color-ink-muted: #4b535c` — Secondary body copy
- `--color-ink-subtle: #6d757e` — Technical captions and labels
- `--color-cobalt: #1f4e6c` — Primary technical/engineering accent
- `--color-cobalt-hover: #173b52` — Hover state
- `--color-travertine: #9b8462` — Restrained natural stone accent
- `--color-hairline: rgba(17, 19, 21, 0.11)` — Architectural drafting lines
- `--color-hairline-dark: rgba(245, 243, 238, 0.14)` — Dark-surface drafting lines

### Typography (`index.html`)
- `--font-display`: `'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif`
- `--font-editorial`: `'Newsreader', Georgia, serif`
- `--font-sans`: `'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif`
- `--font-mono`: `'IBM Plex Mono', ui-monospace, monospace`

### Spacing & Structural Grid
- Max container width: `1440px`
- Fluid outer gutter: `clamp(1.25rem, 4vw, 3.75rem)`
- Zero generic rounded cards (`--radius-sharp: 0px`, `--radius-pill: 2px`)
- Consistent drafting borders (`1px solid var(--color-hairline)`)
