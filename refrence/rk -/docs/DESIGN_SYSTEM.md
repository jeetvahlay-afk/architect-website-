# Design System

All visual tokens are centralized inside `src/index.css` under Tailwind CSS v4 `@theme` and `:root`.

## Color Palette (60-30-10 Allocation)
| Token | Value | Role |
|---|---|---|
| `--color-canvas` | `#F5F2EC` | Warm ivory dominant canvas (~60%) |
| `--color-surface` | `#ECE7DE` | Sandstone concrete band and control surface |
| `--color-surface-elevated` | `#FAF8F4` | Crisp architectural paper panel surface |
| `--color-ink` | `#1C1B19` | Primary charcoal typography and dark structural bands |
| `--color-ink-muted` | `#5E5A52` | Secondary weathered concrete copy (WCAG AA compliant) |
| `--color-ink-subtle` | `#746F66` | Tertiary metadata and captions |
| `--color-accent` | `#8C6A4A` | Muted architectural bronze for primary CTAs and active states |
| `--color-accent-hover` | `#735539` | Bronze hover/active state |
| `--color-dark-canvas` | `#141311` | Hero staging ground and quiet footer canvas |
| `--color-danger` | `#9B2C2C` | Validation and server error messaging |
| `--color-success` | `#2F5E41` | Enquiry receipt confirmation messaging |

## Typography (2+1 Font Discipline)
Loaded via Google Fonts in `index.html`:
- **Display (`--font-display`):** `Cormorant Garamond` (`400`, `500`, `600`) for editorial headings and the wordmark. Uses `text-wrap: balance`.
- **Body & UI (`--font-sans`):** `Manrope` (`400`, `500`, `600`, `700`) for readable body copy (15–16px, line-height 1.6) and crisp single-line controls.
- **Technical Specs (`--font-mono`):** `IBM Plex Mono` (`400`, `500`) paired with `.tabular-nums` strictly for stage numbers, completion percentages, reference IDs, and specifications.

## Restraint & Anti-Slop Standards
- **Zero-pill metadata:** Category, typology, and status tags render as unboxed inline text separated by `·`.
- **No decorative dots or pulsing animations:** Clean static typography and hairline rules replace ornamental status dots.
- **No thick left accent borders:** Notices and callouts use subtle all-around 1px hairline borders (`rgba(28, 27, 25, 0.14)`).
- **No CSS `backdrop-filter` over WebGL:** Floating controls over Three.js canvases use opaque/semi-opaque `rgba` fills to preserve software-WebGL performance.

See also: [UI_UX_GUIDELINES.md](UI_UX_GUIDELINES.md), [RESPONSIVE_DESIGN.md](RESPONSIVE_DESIGN.md).
