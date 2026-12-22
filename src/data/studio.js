/**
 * Core studio metadata, practice standards, services showcase, and contact details.
 */

export const STUDIO_INFO = {
  brand: 'FK ARCHITECTS',
  legalName: 'FK Architects',
  tagline: 'Architecture · Interior Design · Turnkey Construction',
  foundedYear: 2014,
  collaboration: 'Integrated Design–Build Studio: Concept to Handover',
  aboutLead:
    'FK Architects is an integrated architecture, interior design, and turnkey construction practice crafting residential, commercial, and hospitality environments with single-point accountability.',
  aboutBody:
    'By uniting architectural massing, bespoke interior detailing, and ground-up civil execution under one studio roof, we eliminate the gap between drawing board and job site — ensuring every proportion, structural span, material joint, and lighting cue is realized as envisioned.',
  studioOffice:
    'Studio 402, Meridian Square, Near Ashram Road, Ahmedabad - 380 009, Gujarat, India.',
  studioTel: '+91 79 4008 4200',
  designDeskTitle: 'Architecture & Interior Studio',
  designDeskDetail:
    'Concept Design, BIM/3D Visualization, Spatial Planning & Bespoke Millwork Detailing.',
  designDeskEmail: 'design@fkarchitects.in',
  buildDeskTitle: 'Construction & Site Engineering',
  buildDeskDetail:
    'Turnkey Civil Works, RCC & Steel Framing, MEP Integration & On-Site QA Supervision.',
  buildDeskEmail: 'build@fkarchitects.in',
  website: 'https://www.fkarchitects.in',
  websiteLabel: 'www.fkarchitects.in',
  email: 'studio@fkarchitects.in',
  cities: [
    'Ahmedabad',
    'Mumbai',
    'Surat',
    'Vadodara',
    'Pune',
    'Bengaluru',
    'Delhi NCR',
    'Jaipur',
    'Udaipur',
    'Rajkot',
    'Hyderabad',
    'Goa',
  ],
};

export const HERO_CONTENT = {
  dayImage: '/assets/architecture-residence.jpg',
  nightImage: '/assets/architecture-residence.jpg',
  facadeImage: '/assets/architecture-residence.jpg',
  bandImage: '/assets/hero-ceiling-band.jpg',
  eyebrow: 'FK ARCHITECTS // ARCHITECTURE · INTERIORS · CONSTRUCTION',
  title: 'Spaces Built to Endure.',
  description:
    'An integrated design-and-build studio crafting bespoke architectural landmarks, refined interior spaces, and turnkey civil construction from concept to handover.',
  bandTitle: 'FK ARCHITECTS',
  bandKicker: 'ARCHITECTURE • INTERIOR DESIGN • TURNKEY CONSTRUCTION',
  scrollLabel: 'SCROLL TO EXPLORE',
  ctaLabel: 'VIEW PROJECTS',
  ctaTargetId: 'projects',
};

export const PRACTICE_STANDARDS = [
  {
    code: '01 // ARCHITECTURE',
    title: 'Spatial & Structural Design',
    detail: 'Site-responsive planning, Vastu alignment, massing studies & working drawings.',
  },
  {
    code: '02 // INTERIORS',
    title: 'Bespoke Spatial Craft',
    detail: 'Custom joinery, stone & timber palettes, layered lighting & turnkey styling.',
  },
  {
    code: '03 // CONSTRUCTION',
    title: 'Turnkey Civil Execution',
    detail: 'RCC & steel structures, architectural concrete, waterproofing & site QA.',
  },
  {
    code: 'BIM & 3D STUDIO',
    title: 'Coordinated Documentation',
    detail: 'Clash-free structural, MEP & interior drawings with photorealistic walkthroughs.',
  },
  {
    code: 'DESIGN–BUILD',
    title: 'Single-Point Delivery',
    detail: 'One integrated team accountable for budget, schedule, craft & final handover.',
  },
  {
    code: 'SUSTAINABILITY',
    title: 'Passive Climate Logic',
    detail: 'Daylight orientation, cross-ventilation, solar shading & low-VOC finishes.',
  },
];

export const STUDIO_ADVANTAGES = [
  'Single-Point Design & Build',
  'Climate & Vastu Responsive Planning',
  'Transparent BOQ & Milestone Costing',
  'In-House Structural Engineering',
  'Bespoke Timber & Stone Joinery',
  'BIM Clash-Free Working Drawings',
  '3D Photorealistic Walkthroughs',
  'Architectural Exposed Concrete',
  'Layered Ambient & Accent Lighting',
  'Dedicated On-Site Supervision',
  'Schedule-Locked Project Delivery',
  'Post-Handover Maintenance Support',
];

export const PROJECT_SECTORS = [
  {
    code: '01',
    name: 'Private Residences & Villas',
    note: 'Bespoke courtyard homes, cantilevered villas & turnkey estates.',
  },
  {
    code: '02',
    name: 'Luxury Penthouses & Apartments',
    note: 'Tailored spatial layouts, stone millwork & acoustic comfort.',
  },
  {
    code: '03',
    name: 'Corporate Offices & Studios',
    note: 'High-performance workspaces, boardrooms & executive suites.',
  },
  {
    code: '04',
    name: 'Hospitality, Lounges & Dining',
    note: 'Atmospheric restaurants, boutique stays & experiential retail.',
  },
  {
    code: '05',
    name: 'Commercial & Mixed-Use',
    note: 'Contemporary glass-and-concrete facades, showrooms & plazas.',
  },
  {
    code: '06',
    name: 'Institutional & Cultural',
    note: 'Galleries, learning campuses & civic spaces built to endure.',
  },
];

export const ABOUT_GALLERY = {
  leadParagraphs: [STUDIO_INFO.aboutLead, STUDIO_INFO.aboutBody],
  leftColumn: [
    '/assets/architecture-residence.jpg',
    '/assets/studio-interior.png',
    '/assets/construction-craft.jpg',
    '/assets/hero-ceiling-day.jpg',
    '/assets/hero-ceiling-facade.jpg',
  ],
  rightColumn: [
    '/assets/hero-ceiling-night.jpg',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&h=1100&q=85',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&h=1100&q=85',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&h=1100&q=85',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&h=1100&q=85',
  ],
};

export const SERVICES = [
  {
    title: '01 · Architectural Design & Masterplanning',
    price: 'Concept · BIM · Approvals',
    routeTo: '/architecture',
    routeLabel: 'Explore Architecture Division',
    image: '/assets/architecture-residence.jpg',
    desc: 'Site feasibility, Vastu & passive solar orientation, 3D massing studies, municipal sanction sets, and coordinated BIM working drawings for residences and commercial landmarks.',
  },
  {
    title: '02 · Interior Architecture & Bespoke Fit-Outs',
    price: 'Spatial · Millwork · Lighting',
    routeTo: '/interior-design',
    routeLabel: 'Explore Interior Design Division',
    image: '/assets/studio-interior.png',
    desc: 'Tailored floor layouts, custom timber & stone joinery, layered architectural lighting, acoustic comfort, furniture curation, and turnkey interior execution.',
  },
  {
    title: '03 · Turnkey Civil Construction & Structural Build',
    price: 'RCC · Facade · Site QA',
    routeTo: '/construction',
    routeLabel: 'Explore Construction Division',
    image: '/assets/construction-craft.jpg',
    desc: 'Ground-up excavation, RCC & steel framing, architectural fair-face concrete, waterproofing, MEP integration, and milestone-tracked turnkey handover.',
  },
  {
    title: '04 · Integrated Design–Build Management',
    price: 'Single-Point Turnkey',
    routeTo: '/projects',
    routeLabel: 'View Built Portfolio',
    image: '/assets/hero-ceiling-night.jpg',
    desc: 'One accountable team bridging architecture, interiors, and construction — eliminating contractor friction, cost overruns, and site-to-drawing compromises.',
  },
];

export const CONTACT_CONTENT = {
  email: STUDIO_INFO.email,
  website: STUDIO_INFO.websiteLabel,
  websiteHref: STUDIO_INFO.website,
  studioOffice: STUDIO_INFO.studioOffice,
  studioTel: STUDIO_INFO.studioTel,
  hours: 'Mon – Sat · By appointment',
  mapHref: 'https://maps.google.com/?q=Meridian+Square+Ashram+Road+Ahmedabad',
  designDeskTitle: STUDIO_INFO.designDeskTitle,
  designDeskDetail: STUDIO_INFO.designDeskDetail,
  designDeskEmail: STUDIO_INFO.designDeskEmail,
  buildDeskTitle: STUDIO_INFO.buildDeskTitle,
  buildDeskDetail: STUDIO_INFO.buildDeskDetail,
  buildDeskEmail: STUDIO_INFO.buildDeskEmail,
  cities: STUDIO_INFO.cities,
};
