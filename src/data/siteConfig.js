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
};

export const SITE_CONFIG = {
  brandName: 'RK Architect',
  tagline: 'Architecture, Structural Engineering & Construction',
  topNav: [
    {
      label: 'Construction',
      path: '/construction',
      children: [
        { label: 'Engineering & Structure', path: '/construction/structure' },
        { label: 'Materials & Drawings', path: '/construction/materials' },
        { label: 'Projects & Quality', path: '/construction/projects' },
      ],
    },
    {
      label: 'Architecture',
      path: '/architecture',
      children: [
        { label: 'Masterplanning', path: '/architecture/masterplanning' },
        { label: 'Design Development', path: '/architecture/design' },
        { label: 'Drawings & Projects', path: '/architecture/documentation' },
      ],
    },
    {
      label: 'Interiors',
      path: '/interior-design',
      children: [
        { label: 'Spaces & Materials', path: '/interior-design/spaces' },
        { label: 'Light & Craft', path: '/interior-design/craft' },
        { label: 'Development & Projects', path: '/interior-design/projects' },
      ],
    },
    { label: 'Projects', path: '/projects' },
    { label: 'About', path: '/about' },
  ],
};

export const PRIMARY_SERVICES = [
  {
    index: '01',
    title: 'Construction & Structural Execution',
    summary:
      'Foundation systems, cast-in-place concrete cores, hybrid steel framing, building envelopes, and disciplined site supervision delivered from first excavation to final commissioning.',
    destination: '/construction',
    statusLabel: 'Active Discipline',
  },
  {
    index: '02',
    title: 'Architecture & Masterplanning',
    summary:
      'Site-responsive massing, structural grid logic, daylight studies, and coordinated statutory documentation built to endure climatic and programmatic shifts.',
    destination: '/architecture',
    statusLabel: 'Monograph Frame',
  },
  {
    index: '03',
    title: 'Interior Architecture',
    summary:
      'Honed stone volumes, architectural joinery, calibrated lighting hierarchies, and acoustic clarity executed with millimetric continuity from exterior shell to room edge.',
    destination: '/interior-design',
    statusLabel: 'Monograph Frame',
  },
  {
    index: '04',
    title: 'Turnkey Delivery & Stewardship',
    summary:
      'Unified accountability spanning feasibility, procurement, subcontractor sequencing, quality audits, and structured post-handover documentation.',
    destination: '/contact?category=Turnkey%20Project',
    statusLabel: 'Commission',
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
    note: 'Sample benchmark pending QA sign-off',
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
    standardsNote: 'Sample QA protocol pending SOP sign-off',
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
    image: GENERATED_MEDIA.studioModel,
    imageAlt: 'Sunlit architectural basswood and plaster scale model resting on a studio drafting table',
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
    figure: 'Fig. 03 — Double-height travertine arrival atrium with sculpted concrete stair',
    image: GENERATED_MEDIA.atriumInterior,
    imageAlt: 'Sunlit double-height travertine interior atrium with oak wall slats and sculpted concrete staircase',
  },
];
