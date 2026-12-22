# Project Content & Data Model Specification

## 1. Purpose
Define a single reusable, backward-compatible data contract in `src/data/projects.js` and `src/lib/portfolio.js` that supports:
- Curated monograph index cards (`/projects`)
- Documentary case study detail views (`/projects/:slug`)
- Drawing, structural, and material inspection without fabricating unverified studio claims.

## 2. Current Schema (`src/data/projects.js`)
Each entry in `PROJECTS_CATALOG` currently contains:
- `slug` (string, URL key)
- `title` (string)
- `category` (`'Construction' | 'Architecture' | 'Interior Design'`)
- `location` (string)
- `status` (string, e.g. `'Illustrative Study'` or verified build status)
- `year` (string, index code `'01'..'06'` or verified completion year)
- `typology` (string)
- `summary` (string)
- `concept` (string)
- `imageSrc`, `imageAlt` (primary plate)
- `gallery` (`Array<{ src, alt, caption }>`)
- `specifications` (`Array<{ label, value }>`)
- `relatedServicePath` (route string)
- `isIllustrative` (boolean — enforces `PlaceholderNotice` display)
- `featuredOrder` (number)

## 3. Extended Documentary Schema (Target Model for Phase 2)
Extend each project record cleanly with optional structured fields (keeping all current fields backward-compatible so existing `portfolio.test.js` and UI views never break):

```js
{
  // Existing core identity & metadata
  slug: 'monolithic-pavilion-study',
  title: 'Cantilevered Concrete Pavilion',
  category: 'Architecture',
  location: 'Waterfront Typology Study',
  status: 'Illustrative Study',
  completionYear: null,              // Verified year string when approved; null for illustrative studies
  year: '03',                        // Monograph plate index
  typology: 'Residential / Pavilion',
  isIllustrative: true,
  featuredOrder: 3,
  relatedServicePath: '/architecture',

  // Editorial narrative & problem-solving
  summary: '...',
  concept: '...',
  narrative: '...',                  // Extended architectural essay / spatial sequence
  designChallenges: [                // Site, structural, or climatic constraints
    '...',
  ],
  planningApproach: '...',           // Spatial zoning, orientation, and structural grid resolution

  // Technical & material data
  structuralInfo: {                  // Optional (applicable to Construction & Architecture)
    system: 'Post-tensioned board-formed concrete cantilever',
    foundation: 'Reinforced concrete mat & perimeter retaining wall',
    spanLogic: '6.8 m clear east overhang anchored to central shear core',
  },
  materials: [
    'Board-formed architectural concrete',
    'Low-iron curtain-wall glazing',
    'Honed basalt coping',
  ],
  specifications: [
    { label: 'Accession No.', value: 'RKA-S03' },
    // ...
  ],

  // Visual & drawing documentation
  imageSrc: '...',
  imageAlt: '...',
  drawings: [                        // Floor plans, elevations, sections (verified or illustrative SVG/plates)
    {
      kind: 'Plan' | 'Elevation' | 'Section' | 'Detail',
      title: 'Ground Level Datum Plan',
      src: '...',
      alt: '...',
      caption: '...',
      isIllustrative: true,
    },
  ],
  gallery: [
    { src: '...', alt: '...', caption: '...' },
  ],
}
```

## 4. Filtering & Search Rules (`src/lib/portfolio.js`)
- `filterAndSortProjects(projects, options)` searches across:
  - `title`, `category`, `location`, `typology`, `summary`, plus optional `materials` and `structuralInfo.system` when added.
- `findRelatedProjects(projects, currentSlug, limit)` prioritizes same-category records first, then complementary disciplines, strictly excluding `currentSlug`.

## 5. Verification & Integrity Guardrails
- `completionYear` must remain `null` (never invented) when `isIllustrative === true`.
- `drawings` and `structuralInfo` on illustrative records must be clearly labeled as study diagrams until real studio CAD drawings are supplied.
- Any schema extension in `src/lib/portfolio.js` must be covered by unit tests in `src/lib/portfolio.test.js`.
