function createArchitecturalSvg(title, subtitle, palette) {
  const { bg, accent, line } = palette;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
    <rect width="1200" height="800" fill="${bg}"/>
    <g stroke="${line}" stroke-width="1" opacity="0.25">
      <line x1="0" y1="200" x2="1200" y2="200"/>
      <line x1="0" y1="400" x2="1200" y2="400"/>
      <line x1="0" y1="600" x2="1200" y2="600"/>
      <line x1="300" y1="0" x2="300" y2="800"/>
      <line x1="600" y1="0" x2="600" y2="800"/>
      <line x1="900" y1="0" x2="900" y2="800"/>
    </g>
    <g transform="translate(220,160)">
      <rect x="0" y="180" width="760" height="280" fill="none" stroke="${line}" stroke-width="2"/>
      <rect x="80" y="60" width="380" height="400" fill="${accent}" opacity="0.16" stroke="${accent}" stroke-width="2"/>
      <rect x="340" y="120" width="340" height="340" fill="none" stroke="${line}" stroke-width="1.5"/>
      <line x1="80" y1="220" x2="460" y2="220" stroke="${line}" stroke-width="1.5"/>
      <line x1="80" y1="340" x2="460" y2="340" stroke="${line}" stroke-width="1.5"/>
      <line x1="0" y1="460" x2="760" y2="460" stroke="${accent}" stroke-width="3"/>
    </g>
    <text x="64" y="700" fill="${line}" font-family="sans-serif" font-size="16" letter-spacing="4" opacity="0.7">${subtitle.toUpperCase()}</text>
    <text x="64" y="742" fill="${line}" font-family="serif" font-size="36">${title}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const projectsData = [
  {
    slug: 'demo-structural-commercial-complex',
    name: 'Axis Structural Commercial Complex',
    isDemonstration: true,
    category: 'Construction',
    tags: ['Construction', 'Commercial'],
    location: '[Configurable Location]',
    status: 'Demonstration Concept',
    year: 'Configurable',
    area: 'Configurable sq. ft.',
    summary:
      'Demonstration commercial RCC and steel-composite building illustrating multi-level structural framing, curtain-wall facade execution, and site logistics.',
    concept:
      'Designed as a demonstration case study for RK Architect to showcase column-free commercial floor plates, exposed architectural concrete, and phased construction sequencing.',
    specifications: [
      { label: 'Structure', value: 'Reinforced Concrete & Steel Composite' },
      { label: 'Facade', value: 'Double-Glazed Low-E & Precast Cladding' },
      { label: 'Scope', value: 'Construction & Turnkey Execution (Demo)' },
      { label: 'Status', value: 'Demonstration Placeholder' },
    ],
    relatedServices: ['Construction & Infrastructure', 'Turnkey Execution'],
    image: createArchitecturalSvg('Axis Commercial Complex', 'Demo — Construction / Commercial', {
      bg: '#1c1e20',
      accent: '#9c6644',
      line: '#f4f1ea',
    }),
    gallery: [
      createArchitecturalSvg('Structural Frame Study', 'Elevation 01 — Demo', {
        bg: '#232528',
        accent: '#c59b7d',
        line: '#f4f1ea',
      }),
      createArchitecturalSvg('Facade Envelope Detail', 'Section 02 — Demo', {
        bg: '#e8e2d6',
        accent: '#9c6644',
        line: '#151617',
      }),
    ],
  },
  {
    slug: 'demo-monolith-concrete-residence',
    name: 'Monolith Concrete Residence',
    isDemonstration: true,
    category: 'Construction',
    tags: ['Construction', 'Residential', 'Architecture'],
    location: '[Configurable Location]',
    status: 'Demonstration Concept',
    year: 'Configurable',
    area: 'Configurable sq. ft.',
    summary:
      'Demonstration residential villa combining board-formed concrete cantilevers, deep sandstone overhangs, and integrated rainwater management.',
    concept:
      'Showcases precision formwork, thermally broken glazing, and seamless indoor-outdoor structural transitions.',
    specifications: [
      { label: 'Structure', value: 'Post-Tensioned Concrete Slab' },
      { label: 'Envelope', value: 'Board-Formed Concrete & Natural Stone' },
      { label: 'Scope', value: 'Civil Construction & Architecture (Demo)' },
      { label: 'Status', value: 'Demonstration Placeholder' },
    ],
    relatedServices: ['Construction & Infrastructure', 'Architecture & Planning'],
    image: createArchitecturalSvg('Monolith Concrete Residence', 'Demo — Construction / Residential', {
      bg: '#e8e2d6',
      accent: '#9c6644',
      line: '#151617',
    }),
    gallery: [
      createArchitecturalSvg('Cantilever Terrace Study', 'Elevation 01 — Demo', {
        bg: '#dcd8cf',
        accent: '#9c6644',
        line: '#151617',
      }),
    ],
  },
  {
    slug: 'demo-atrium-industrial-hub',
    name: 'Atrium Logistics & Industrial Hub',
    isDemonstration: true,
    category: 'Construction',
    tags: ['Construction', 'Commercial', 'Real Estate'],
    location: '[Configurable Location]',
    status: 'Demonstration Concept',
    year: 'Configurable',
    area: 'Configurable sq. ft.',
    summary:
      'Demonstration wide-span steel-truss facility engineered for heavy floor loading, high-bay daylighting, and phased infrastructure delivery.',
    concept:
      'Highlights industrial construction capability, laser-screeded slab tolerances, and modular expansion bays.',
    specifications: [
      { label: 'Structure', value: 'Pre-Engineered Steel Portal Frame' },
      { label: 'Flooring', value: 'High-Tolerance Reinforced Industrial Slab' },
      { label: 'Scope', value: 'Industrial Construction (Demo)' },
      { label: 'Status', value: 'Demonstration Placeholder' },
    ],
    relatedServices: ['Construction & Infrastructure', 'Real Estate Development'],
    image: createArchitecturalSvg('Atrium Industrial Hub', 'Demo — Industrial Construction', {
      bg: '#151617',
      accent: '#9c6644',
      line: '#dcd8cf',
    }),
    gallery: [],
  },
  {
    slug: 'demo-courtyard-pavilion',
    name: 'Courtyard Pavilion',
    isDemonstration: true,
    category: 'Architecture',
    tags: ['Architecture', 'Residential'],
    location: '[Configurable Location]',
    status: 'Demonstration Concept',
    year: 'Configurable',
    area: 'Configurable sq. ft.',
    summary:
      'Demonstration architectural planning study organized around a central microclimate courtyard and passive solar shading.',
    concept:
      'Demonstrates RK Architect architectural planning capabilities pending final client portfolio assets.',
    specifications: [
      { label: 'Typology', value: 'Low-Rise Courtyard Residence' },
      { label: 'Scope', value: 'Architectural Design (Demo)' },
      { label: 'Status', value: 'Demonstration Placeholder' },
    ],
    relatedServices: ['Architecture & Planning'],
    image: createArchitecturalSvg('Courtyard Pavilion', 'Demo — Architecture', {
      bg: '#dcd8cf',
      accent: '#7f5134',
      line: '#151617',
    }),
    gallery: [],
  },
  {
    slug: 'demo-travertine-penthouse-interior',
    name: 'Travertine & Oak Penthouse',
    isDemonstration: true,
    category: 'Interior Design',
    tags: ['Interior Design', 'Renovation'],
    location: '[Configurable Location]',
    status: 'Demonstration Concept',
    year: 'Configurable',
    area: 'Configurable sq. ft.',
    summary:
      'Demonstration interior architecture featuring honed travertine surfaces, custom millwork, and layered indirect illumination.',
    concept:
      'Illustrates material curation and spatial restraint for residential and hospitality interiors.',
    specifications: [
      { label: 'Palette', value: 'Honed Travertine, Smoked Oak, Brushed Bronze' },
      { label: 'Scope', value: 'Interior Design & Fit-Out (Demo)' },
      { label: 'Status', value: 'Demonstration Placeholder' },
    ],
    relatedServices: ['Interior Design', 'Renovation & Remodeling'],
    image: createArchitecturalSvg('Travertine & Oak Penthouse', 'Demo — Interior Design', {
      bg: '#232528',
      accent: '#c59b7d',
      line: '#f4f1ea',
    }),
    gallery: [],
  },
];

export const projectCategories = [
  'All',
  'Construction',
  'Architecture',
  'Interior Design',
  'Renovation',
  'Real Estate',
];
