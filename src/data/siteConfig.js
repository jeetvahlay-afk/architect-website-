export const siteConfig = {
  brandName: 'RK Architect',
  tagline: 'Construction, Architecture & Interior Design',
  isPlaceholderContent: true,
  contact: {
    email: 'studio@rkarchitect.example.com',
    phone: '+00 000 000 0000',
    address: 'Address pending client confirmation',
    officeHours: 'Mon - Sat, 09:30 - 18:30 (Configurable)',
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
  servicesOverview: [
    {
      id: 'construction',
      number: '01',
      title: 'Construction & Infrastructure',
      summary:
        'End-to-end structural execution, site engineering, and turnkey building delivery with disciplined quality control.',
      path: '/construction',
      priority: 'Primary Discipline',
    },
    {
      id: 'architecture',
      number: '02',
      title: 'Architecture & Planning',
      summary:
        'Spatial master planning, building envelopes, and sustainable structural concepts shaped around site context.',
      path: '/architecture',
      priority: 'Foundation Ready',
    },
    {
      id: 'interior-design',
      number: '03',
      title: 'Interior Design',
      summary:
        'Material-driven residential, commercial, and hospitality interiors calibrated for light, proportion, and craft.',
      path: '/interior-design',
      priority: 'Foundation Ready',
    },
    {
      id: 'real-estate',
      number: '04',
      title: 'Real Estate Development',
      summary:
        'Feasibility-led residential and commercial developments integrating design intelligence with buildability.',
      path: '/projects?category=Real+Estate',
      priority: 'Configurable',
    },
    {
      id: 'renovation',
      number: '05',
      title: 'Renovation & Remodeling',
      summary:
        'Structural retrofitting, adaptive reuse, and contemporary interior transformations for existing buildings.',
      path: '/projects?category=Renovation',
      priority: 'Configurable',
    },
    {
      id: 'turnkey',
      number: '06',
      title: 'Turnkey Execution',
      summary:
        'Single-point accountability from initial site survey and approvals through final handover.',
      path: '/contact?category=Construction',
      priority: 'Configurable',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Consultation',
      description:
        'Site assessment, project brief alignment, feasibility review, and preliminary budget framing.',
    },
    {
      step: '02',
      title: 'Concept Development',
      description:
        'Massing studies, spatial zoning, structural strategy, and material direction.',
    },
    {
      step: '03',
      title: 'Architectural Planning',
      description:
        'Detailed floor plans, elevations, structural grids, and regulatory documentation.',
    },
    {
      step: '04',
      title: 'Design & Visualization',
      description:
        '3D modeling, lighting simulation, and interior material specification before groundbreak.',
    },
    {
      step: '05',
      title: 'Engineering & Execution',
      description:
        'Foundation, RCC/steel framing, MEP coordination, site supervision, and quality audits.',
    },
    {
      step: '06',
      title: 'Final Delivery',
      description:
        'Finishing inspections, commissioning, as-built documentation, and client handover.',
    },
  ],
  statistics: [
    { id: 'projects', label: 'Completed Projects', value: '[Configurable]', note: 'Pending verified count' },
    { id: 'experience', label: 'Years of Practice', value: '[Configurable]', note: 'Pending verified history' },
    { id: 'team', label: 'Engineers & Architects', value: '[Configurable]', note: 'Pending team count' },
    { id: 'locations', label: 'Active Regions', value: '[Configurable]', note: 'Pending service regions' },
  ],
  testimonials: [
    {
      id: 'placeholder-1',
      clientName: '[Client Name — Configurable Placeholder]',
      projectType: 'Commercial Construction',
      quote:
        'Verified client testimonial pending approval. This slot is structured for a residential or commercial project review.',
    },
    {
      id: 'placeholder-2',
      clientName: '[Client Name — Configurable Placeholder]',
      projectType: 'Turnkey Residence',
      quote:
        'Verified client testimonial pending approval. Replace this entry in src/data/siteConfig.js with approved client feedback.',
    },
  ],
};
