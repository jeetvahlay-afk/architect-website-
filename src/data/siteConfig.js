export const siteConfig = {
  brandName: 'RK Architect',
  tagline: 'Construction, Architecture & Interior Design',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://architect-website.wasmer.app',
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || '',
    phone: import.meta.env.VITE_CONTACT_PHONE || '',
    address: import.meta.env.VITE_OFFICE_ADDRESS || '',
    availabilityNote: 'Direct studio coordinates provided upon consultation confirmation.',
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'Construction', path: '/construction' },
    { label: 'Architecture', path: '/architecture' },
    { label: 'Interior Design', path: '/interior-design' },
    { label: 'Projects', path: '/projects' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
  disciplines: [
    {
      id: 'construction',
      code: '01',
      title: 'Construction & Structural Execution',
      role: 'Primary Practice',
      summary:
        'Ground-up civil engineering, reinforced concrete and steel framing, site logistics, and turnkey project delivery governed by strict tolerances.',
      deliverables: [
        'Residential & Commercial RCC Structures',
        'Pre-Engineered Steel & Industrial Builds',
        'Stage-Gate Quality & Site Safety Audits',
      ],
      path: '/construction',
    },
    {
      id: 'architecture',
      code: '02',
      title: 'Architecture & Spatial Planning',
      role: 'Core Discipline',
      summary:
        'Site-responsive massing, building envelope engineering, passive daylighting, and permit-ready architectural documentation.',
      deliverables: [
        'Feasibility & Master Planning',
        'Elevations, Sections & 3D Massing',
        'Envelope & Environmental Coordination',
      ],
      path: '/architecture',
    },
    {
      id: 'interior-design',
      code: '03',
      title: 'Interior Design & Fit-Out',
      role: 'Core Discipline',
      summary:
        'Material-driven interior architecture integrating honed stone, custom millwork, acoustic detailing, and calibrated lighting.',
      deliverables: [
        'Residential & Executive Workspaces',
        'Bespoke Joinery & Surface Specification',
        'Turnkey Fit-Out & Lighting Commissioning',
      ],
      path: '/interior-design',
    },
  ],
  extendedCapabilities: [
    {
      code: '04',
      title: 'Real Estate Development',
      summary: 'Buildability-first planning for residential and mixed-use property developments.',
      path: '/projects?category=Real+Estate',
    },
    {
      code: '05',
      title: 'Renovation & Structural Retrofit',
      summary: 'Adaptive reuse, structural strengthening, and modern envelope upgrades.',
      path: '/projects?category=Renovation',
    },
    {
      code: '06',
      title: 'Turnkey Execution',
      summary: 'Single-point accountability from site survey and engineering through handover.',
      path: '/contact?category=Construction',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Site & Brief Consultation',
      description: 'Geotechnical context review, spatial requirements, budget framing, and schedule feasibility.',
    },
    {
      step: '02',
      title: 'Structural Concept & Massing',
      description: 'Preliminary structural grid, spatial zoning, daylight orientation, and material direction.',
    },
    {
      step: '03',
      title: 'Architectural & Engineering Drawings',
      description: 'Coordinated floor plates, structural calculations, MEP integration, and regulatory drawings.',
    },
    {
      step: '04',
      title: '3D Visualization & Specification',
      description: 'Interactive model review, finish mockups, and bill-of-quantities verification prior to groundbreak.',
    },
    {
      step: '05',
      title: 'Civil & Structural Execution',
      description: 'Excavation, foundation, RCC/steel framing, envelope assembly, and daily site supervision.',
    },
    {
      step: '06',
      title: 'Commissioning & Handover',
      description: 'MEP testing, surface snagging, as-built archive delivery, and client walkthrough.',
    },
  ],
};
