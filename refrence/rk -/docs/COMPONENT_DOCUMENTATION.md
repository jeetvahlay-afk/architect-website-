# Component Documentation

Catalogue of implemented reusable components under `src/components/`.

| Component | File | Responsibility |
|---|---|---|
| `SiteHeader` | `src/components/SiteHeader.tsx` | 3-zone top navigation bar with contrast shift on `/` hero and accessible mobile drawer |
| `SiteFooter` | `src/components/SiteFooter.tsx` | Quiet dark charcoal footer with discipline links, nav mirror, and contact placeholders |
| `HeroScene3D` | `src/components/HeroScene3D.tsx` | Isolated Three.js hero pavilion viewer with lighting presets, camera presets, dock toggle, static fallback |
| `ConstructionScene3D` | `src/components/ConstructionScene3D.tsx` | Interactive 5-stage Construction 3D viewer with stage selector dock, crane swing, reset, static fallback |
| `EnquiryForm` | `src/components/EnquiryForm.tsx` | Client/server validated consultation form with honeypot field, error states, and receipt confirmation |
| `LightboxModal` | `src/components/LightboxModal.tsx` | Accessible native `<dialog>` gallery viewer supporting `Escape`, `ArrowLeft`, and `ArrowRight` |
| `ResilientImage` | `src/components/ResilientImage.tsx` | `<img>` wrapper enforcing `referrerPolicy="no-referrer"` and styled architectural SVG fallback |
| `PlaceholderNotice` | `src/components/PlaceholderNotice.tsx` | Subtle hairline notice banner distinguishing configurable templates from verified client facts |
| `PageMeta` | `src/components/PageMeta.tsx` | Route-level updater for `document.title`, meta description, OpenGraph, Twitter tags, and canonical URL |

## Usage Rules
- `HeroScene3D` and `ConstructionScene3D` mount their WebGL canvases into dedicated empty `<div ref={mountRef} />` containers outside sibling overlay HUD elements.
- `ResilientImage` accepts `loading="eager"` for above-the-fold hero images and defaults to `lazy` below the fold.
- `EnquiryForm` accepts an optional `defaultCategory` prop synced from the `/contact?category=` query parameter.

See also: [FRONTEND_GUIDELINES.md](FRONTEND_GUIDELINES.md), [PAGE_STRUCTURE.md](PAGE_STRUCTURE.md).
