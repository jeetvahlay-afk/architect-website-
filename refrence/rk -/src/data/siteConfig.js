export const GENERATED_MEDIA = {
  heroFallback: '/src/assets/images/hero_pavilion_fallback_1797886148384.jpg',
  constructionExecution: '/src/assets/images/construction_execution_1797886150504.jpg',
  constructionSteelFrame: '/src/assets/images/construction_steel_frame_1797896168552.jpg',
  civicConcrete: '/src/assets/images/project_civic_concrete_1797886148749.jpg',
  courtyardVilla: '/src/assets/images/project_courtyard_villa_1797886149625.jpg',
  atriumInterior: '/src/assets/images/project_atrium_interior_1797886149081.jpg',
  studioModel: '/src/assets/images/studio_drafting_model_1797886150907.jpg',
  architectureMasterplan: '/src/assets/images/architecture_masterplan_aerial_1797896200728.jpg',
  architectureCourtyard: '/src/assets/images/architecture_concrete_courtyard_1797896218897.jpg',
  interiorTimberHall: '/src/assets/images/interior_timber_hall_1797896243990.jpg',
  interiorSculpturalStair: '/src/assets/images/interior_sculptural_stair_1797896248947.jpg',
  interiorMaterialTriptych: '/src/assets/images/interior_material_triptych_1797896254255.jpg',
  projectTwilightMasonry: '/src/assets/images/project_twilight_masonry_1797896523475.jpg',
  projectJoineryStone: '/src/assets/images/project_joinery_stone_1797896533383.jpg',
  aboutStudioGallery: '/src/assets/images/about_studio_gallery_1797896563178.jpg',
  aboutCantileverPavilion: '/src/assets/images/about_cantilever_pavilion_1797896713072.jpg',
  contactThresholdArrival: '/src/assets/images/contact_threshold_arrival_1797896796528.jpg',
  contactDuskMonolith: '/src/assets/images/contact_dusk_monolith_1797896811037.jpg',
  matNaturalStone: '/src/assets/images/mat_natural_stone.jpg',
  matMarble: '/src/assets/images/mat_marble.jpg',
  matConcrete: '/src/assets/images/mat_concrete.jpg',
  matTimber: '/src/assets/images/mat_timber.jpg',
  matMetal: '/src/assets/images/mat_metal.jpg',
  matGlass: '/src/assets/images/mat_glass.jpg',
  matPlaster: '/src/assets/images/mat_plaster.jpg',
  matTextiles: '/src/assets/images/mat_textiles.jpg',
  matCeramic: '/src/assets/images/mat_ceramic.jpg',
  matTerrazzo: '/src/assets/images/mat_terrazzo.jpg',
  envBoardConcrete: '/src/assets/images/env_board_concrete.jpg',
  envStoneCladding: '/src/assets/images/env_stone_cladding.jpg',
  envInsulationWall: '/src/assets/images/env_insulation_wall.jpg',
  envWaterproofingPool: '/src/assets/images/env_waterproofing_pool.jpg',
  constructionDrawingsDesk: '/src/assets/images/construction_drawings_desk.jpg',
  archMassingModel: '/src/assets/images/arch_massing_model.jpg',
  interiorCustomMillwork: '/src/assets/images/interior_custom_millwork.jpg',
  interiorSkylightGallery: '/src/assets/images/interior_skylight_gallery.jpg',
  aboutFacadeCraft: '/src/assets/images/about_facade_craft.jpg',
};

export const SUBSECTION_GROUPS = {
  construction: {
    label: 'Construction Execution',
    items: [
      {
        label: 'Overview & Studies',
        path: '/construction',
        detail: 'Execution ethos & site coordination overview',
      },
      {
        label: '3D Building Assembly',
        path: '/construction/3d-assembly',
        detail: 'Interactive 5-stage CAD structural model',
      },
      {
        label: 'Structural Systems',
        path: '/construction/systems',
        detail: 'Foundations, RC cores & construction workflow',
      },
      {
        label: 'Envelope & Materials',
        path: '/construction/materials',
        detail: 'Concrete, steelwork, stone & thermal envelope',
      },
      {
        label: 'Drawings & Quality',
        path: '/construction/drawings',
        detail: 'Working drawings, site QA & cost estimator',
      },
    ],
  },
  architecture: {
    label: 'Architecture & Masterplanning',
    items: [
      {
        label: 'Overview & Philosophy',
        path: '/architecture',
        detail: 'Spatial clarity & environmental principles',
      },
      {
        label: '3D Masterplanning',
        path: '/architecture/masterplanning',
        detail: 'Interactive site parcel & massing study',
      },
      {
        label: 'Concept & Spatial Form',
        path: '/architecture/spatial-planning',
        detail: 'Design progression, light & courtyards',
      },
      {
        label: 'Typologies & Climate',
        path: '/architecture/typologies',
        detail: 'Residential, civic & climate strategy',
      },
      {
        label: 'Drawings & Studies',
        path: '/architecture/drawings',
        detail: 'Plans, sections & CAD drawing library',
      },
    ],
  },
  interiors: {
    label: 'Interior Architecture',
    items: [
      {
        label: 'Philosophy & Overview',
        path: '/interior-design',
        detail: 'Warm minimalism & spatial craft ethos',
      },
      {
        label: 'Interior Spaces',
        path: '/interior-design/spaces',
        detail: 'Living halls, staircases & private rooms',
      },
      {
        label: 'Materials & Lighting',
        path: '/interior-design/materials',
        detail: 'Interactive palette & daylight scenes',
      },
      {
        label: 'Furniture & Millwork',
        path: '/interior-design/millwork',
        detail: 'Bespoke joinery, cabinetry & fixtures',
      },
      {
        label: 'Process & Studies',
        path: '/interior-design/process',
        detail: 'Interior execution workflow & commissions',
      },
    ],
  },
  projects: {
    label: 'Projects Portfolio',
    items: [
      {
        label: 'Project Archive',
        path: '/projects',
        detail: 'Filterable index of studio works & studies',
      },
      {
        label: 'Featured Spotlight',
        path: '/projects/featured',
        detail: 'Selected architectural monographs in focus',
      },
      {
        label: 'Categories & Ledger',
        path: '/projects/categories',
        detail: 'Explore commissions by discipline & ledger',
      },
    ],
  },
  about: {
    label: 'Studio & Practice',
    items: [
      {
        label: 'Studio Profile',
        path: '/about',
        detail: 'Practice identity, narrative & leadership',
      },
      {
        label: 'Philosophy & Method',
        path: '/about/philosophy',
        detail: 'Core principles & 8-stage delivery method',
      },
      {
        label: 'Capabilities & Governance',
        path: '/about/governance',
        detail: 'Disciplines, QA standards & edition notes',
      },
      {
        label: 'Selected Work',
        path: '/about/work',
        detail: 'Built studies & consultation invitation',
      },
    ],
  },
  contact: {
    label: 'Project Consultation',
    items: [
      {
        label: 'Project Brief & Desk',
        path: '/contact',
        detail: 'Concise validated intake form & studio desk',
      },
      {
        label: 'Process & FAQ',
        path: '/contact/faq',
        detail: 'Review timeline, steps & common questions',
      },
    ],
  },
};

export const SITE_CONFIG = {
  brandName: 'RK Architect',
  tagline: 'Architecture, Structural Engineering & Construction',
  topNav: [
    {
      label: 'Construction',
      path: '/construction',
      subItems: SUBSECTION_GROUPS.construction.items,
    },
    {
      label: 'Architecture',
      path: '/architecture',
      subItems: SUBSECTION_GROUPS.architecture.items,
    },
    {
      label: 'Interiors',
      path: '/interior-design',
      subItems: SUBSECTION_GROUPS.interiors.items,
    },
    {
      label: 'Projects',
      path: '/projects',
      subItems: SUBSECTION_GROUPS.projects.items,
    },
    {
      label: 'About',
      path: '/about',
      subItems: SUBSECTION_GROUPS.about.items,
    },
  ],
  verifiedContact: {
    email: null,
    phone: null,
    address: null,
    mapUrl: null,
    hours: 'Monday – Saturday · By appointment',
  },
  contentNotice: '',
};

export const PRIMARY_SERVICES = [
  {
    index: '01',
    title: 'Construction & Structural Execution',
    summary:
      'Foundation systems, cast-in-place concrete cores, hybrid steel framing, building envelopes, and disciplined site supervision delivered from first excavation to final commissioning.',
    destination: '/construction',
    statusLabel: 'Construction',
  },
  {
    index: '02',
    title: 'Architecture & Masterplanning',
    summary:
      'Site-responsive massing, structural grid logic, daylight studies, and coordinated statutory documentation built to endure climatic and programmatic shifts.',
    destination: '/architecture',
    statusLabel: 'Architecture',
  },
  {
    index: '03',
    title: 'Interior Architecture',
    summary:
      'Honed stone volumes, architectural joinery, calibrated lighting hierarchies, and acoustic clarity executed with millimetric continuity from exterior shell to room edge.',
    destination: '/interior-design',
    statusLabel: 'Interiors',
  },
  {
    index: '04',
    title: 'Turnkey Delivery & Stewardship',
    summary:
      'Unified accountability spanning feasibility, procurement, subcontractor sequencing, quality audits, and structured post-handover documentation.',
    destination: '/contact?category=Turnkey%20Project',
    statusLabel: 'Turnkey',
  },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Brief & Feasibility',
    description:
      'Geotechnical reading, statutory envelope review, spatial programme, and target milestone alignment before drawing begins.',
  },
  {
    index: '02',
    title: 'Massing & Structural Grid',
    description:
      'Physical models, primary load-path selection, span economics, and early facade rhythm tested against light and context.',
  },
  {
    index: '03',
    title: 'Technical Documentation',
    description:
      'Coordinated working drawings, engineering schedules, tender quantities, and sequenced construction staging.',
  },
  {
    index: '04',
    title: 'Controlled Site Execution',
    description:
      'Tolerance verification, formwork sign-offs, structural steel erection, and photographic audit records at every pour.',
  },
  {
    index: '05',
    title: 'Material Finishing & Handover',
    description:
      'Surface detailing, systems commissioning, as-built archive transfer, and disciplined walkthrough prior to occupation.',
  },
];

export const STUDIO_STANDARDS = [
  {
    value: '05',
    label: 'Integrated Delivery Stages',
    note: 'Feasibility through commissioning',
  },
  {
    value: '03',
    label: 'Unified Disciplines',
    note: 'Construction, Architecture, Interiors',
  },
  {
    value: '1:1',
    label: 'Design-to-Site Continuity',
    note: 'Single coordinated drawing set',
  },
  {
    value: '±3 mm',
    label: 'Target Structural Tolerance',
    note: 'Exposed concrete & framing benchmark',
  },
];

export const CONSTRUCTION_CAPABILITIES = [
  {
    index: '01',
    title: 'Private Residences & Villas',
    scope:
      'Bespoke cantilevered homes, courtyard dwellings, and structural extensions governed by exposed concrete tolerances and quiet material junctions.',
    standardsNote: 'Residential commission scope',
  },
  {
    index: '02',
    title: 'Commercial & Institutional Blocks',
    scope:
      'Multi-bay precast and cast-in-place frames engineered for long-span column efficiency, high-performance glazing, and durable envelopes.',
    standardsNote: 'Commercial commission scope',
  },
  {
    index: '03',
    title: 'Substructure & Hybrid Framing',
    scope:
      'Raft and piled foundations, retaining walls, concrete shear cores, and long-span structural steel roof trusses coordinated on tight urban sites.',
    standardsNote: 'Core & shell engineering',
  },
  {
    index: '04',
    title: 'Quality Audits & Site Governance',
    scope:
      'Concrete cube compression logs, rebar inspections, steel mill certification tracking, and weekly visual progress dispatches.',
    standardsNote: 'Site QA & testing protocol',
  },
  {
    index: '05',
    title: 'Adaptive Reuse & Retrofitting',
    scope:
      'Surgical structural intervention, load-bearing strengthening, seismic bracing, and thermally upgraded facades for existing stock.',
    standardsNote: 'Structural renewal scope',
  },
  {
    index: '06',
    title: 'Turnkey Contracting',
    scope:
      'Integrated trade procurement, critical-path scheduling, architectural fit-out, and consolidated handover documentation under one lead.',
    standardsNote: 'End-to-end delivery scope',
  },
];

export const STORY_CHAPTERS = [
  {
    index: '01',
    kicker: 'Groundwork',
    title: 'Every quiet room begins with honest earthwork.',
    body:
      'Architecture fails when structure is treated as an afterthought. At RK Architect, excavation depth, groundwater control, and primary footing geometry are drawn and engineered alongside daylight and proportion.',
    detail: 'Datum calibration · Reinforced foundations · Drainage integrity',
    figure: 'Fig. 01 — Structural massing model establishing datum levels and courtyard bays',
    image: GENERATED_MEDIA.archMassingModel,
    imageAlt: 'Layered plaster and basswood volumetric architectural massing model resting on dark studio table',
  },
  {
    index: '02',
    kicker: 'Structure',
    title: 'Load paths expressed with brutal clarity.',
    body:
      'Exposed concrete shear cores, disciplined slab edges, and long-span steel framing eliminate visual noise. Every column sits on a rational module that simplifies construction while freeing interior space.',
    detail: 'RC shear cores · Hybrid steel bays · Formwork rhythm',
    figure: 'Fig. 02 — Multi-bay structural frame and vertical tower crane sequence',
    image: GENERATED_MEDIA.constructionExecution,
    imageAlt: 'Daylight view of a multi-story reinforced concrete and structural steel frame rising under a tower crane',
  },
  {
    index: '03',
    kicker: 'Atmosphere',
    title: 'Weight balanced by light, stone, and stillness.',
    body:
      'Once the shell stands true, finishes retreat to essential tactile planes: honed travertine, warm oak timber baffles, brushed steel, and deep shadow reveals that let natural light animate the building all day.',
    detail: 'Zenithal daylight · Monolithic joinery · Acoustic restraint',
    figure: 'Fig. 03 — Linear roof skylight corridor casting zenithal wash onto honed stone',
    image: GENERATED_MEDIA.interiorSkylightGallery,
    imageAlt: 'Double-height minimalist stone corridor illuminated from above by continuous linear roof skylight',
  },
];

export const FOOTER_DISCIPLINE_LINKS = [
  { label: 'Construction', to: '/construction', primary: true },
  { label: 'Architecture', to: '/architecture', primary: false },
  { label: 'Interior Design', to: '/interior-design', primary: false },
];

export const FOOTER_STUDIO_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];
