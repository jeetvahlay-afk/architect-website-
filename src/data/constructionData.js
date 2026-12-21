export const constructionStages = [
  {
    id: 1,
    code: 'STAGE 01',
    name: 'Foundation & Substructure',
    summary:
      'Site excavation, soil stabilization, piling/footing layout, waterproofing membranes, and reinforced concrete grade beams.',
    deliverables: [
      'Geotechnical & survey alignment',
      'Reinforced concrete footings & plinth',
      'Underground utility & drainage sleeves',
    ],
    cameraPosition: [9, 4.5, 9],
    cameraTarget: [0, 0.5, 0],
  },
  {
    id: 2,
    code: 'STAGE 02',
    name: 'Structural Framework',
    summary:
      'Primary RCC column grid, shear walls, structural steel transfer beams, and multi-level floor slab casting.',
    deliverables: [
      'Column & beam reinforcement verification',
      'Post-tensioned / RCC slab pouring',
      'Core staircase & lift shaft erection',
    ],
    cameraPosition: [10, 6.5, 10],
    cameraTarget: [0, 2.2, 0],
  },
  {
    id: 3,
    code: 'STAGE 03',
    name: 'Building Envelope & Roofing',
    summary:
      'Masonry infill, thermal insulation layers, roof deck waterproofing, and primary structural glazing frames.',
    deliverables: [
      'Exterior wall assembly & damp-proofing',
      'Roof slab insulation & screed',
      'MEP rough-in & riser coordination',
    ],
    cameraPosition: [11, 7, 9.5],
    cameraTarget: [0, 2.5, 0],
  },
  {
    id: 4,
    code: 'STAGE 04',
    name: 'Exterior & Interior Finishing',
    summary:
      'Architectural stone/concrete cladding, bronze louver installation, interior plastering, flooring, and joinery.',
    deliverables: [
      'Facade cladding & architectural louvers',
      'Curtain-wall glazing & sealants',
      'Interior surfaces & lighting fixtures',
    ],
    cameraPosition: [9.5, 5.5, 11],
    cameraTarget: [0, 2.4, 0],
  },
  {
    id: 5,
    code: 'STAGE 05',
    name: 'Completed Structure & Handover',
    summary:
      'Site hardscaping, perimeter lighting, final MEP commissioning, quality sign-off, and as-built handover.',
    deliverables: [
      'Full commissioning & safety audit',
      'Hardscape & exterior illumination',
      'Client walkthrough & documentation',
    ],
    cameraPosition: [12, 6, 12],
    cameraTarget: [0, 2.2, 0],
  },
];

export const constructionCapabilities = [
  {
    title: 'Residential Construction',
    description:
      'Custom villas, multi-unit residences, and structural additions built with high-tolerance civil engineering.',
  },
  {
    title: 'Commercial Construction',
    description:
      'Office buildings, retail flagships, and mixed-use developments engineered for long-span flexibility.',
  },
  {
    title: 'Industrial & Infrastructure',
    description:
      'Pre-engineered steel structures, heavy-duty industrial slabs, and site utility infrastructure.',
  },
  {
    title: 'Quality Assurance & Safety',
    description:
      'Structured material testing, stage-gate inspections, and site safety protocols across every build phase.',
  },
];
