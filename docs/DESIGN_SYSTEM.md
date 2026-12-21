# Design System

## Implemented Visual Tokens (`src/styles/tokens.css`)
All visual tokens are centralized in `src/styles/tokens.css` and consumed across page stylesheets and `src/styles/global.css`.

### Color Palette
- `--color-bg-primary: #f4f1ea` (Warm Ivory)
- `--color-bg-secondary: #e8e2d6` (Sandstone)
- `--color-bg-concrete: #dcd8cf` (Concrete Grey)
- `--color-bg-dark: #151617` (Charcoal)
- `--color-bg-graphite: #1f2123` (Graphite)
- `--color-text-primary: #151617`
- `--color-text-secondary: #484a4d`
- `--color-text-muted: #6f7276`
- `--color-text-inverse: #f4f1ea`
- `--color-accent: #9c6644` (Architectural Copper)
- `--color-accent-hover: #7f5134`

### Typography
Loaded via Google Fonts in `index.html`:
- `--font-display`: `'Cormorant Garamond', Georgia, serif`
- `--font-sans`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- `--font-mono`: `'IBM Plex Mono', ui-monospace, monospace`

### Layout & Surfaces
- Sharp architectural edges (`--radius-none: 0px`)
- Max container width `--container-max: 1400px`
- Fluid gutter `--gutter: clamp(1.25rem, 4vw, 3.5rem)`
- Hairline dividers (`1px solid var(--color-border-light)` / `var(--color-border-dark)`)
