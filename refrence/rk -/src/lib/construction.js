export const CONSTRUCTION_STAGES = [
  {
    id: 1,
    code: '01',
    title: 'Foundation & Substructure',
    shortLabel: 'Foundation',
    summary:
      'Recessed excavation pit within the layered cutaway site plinth, compacted gravel blinding, reinforced concrete pad footings, grade tie beams, perimeter retaining walls, and column starter cages.',
    deliverables: [
      'Shored excavation basin aligned to terrain contour strata',
      'Reinforced concrete pad footings and continuous grade beams',
      'Perimeter concrete retaining curb and drainage datum',
      'Column starter rebar cages prepared for ground transfer grid',
    ],
    structuralFocus: 'Load transfer into bearing strata and datum calibration',
    visibleLayers: {
      excavationAndFootings: true,
      structuralFrame: false,
      buildingEnvelope: false,
      interiorAndExteriorFinish: false,
      landscapeAndSiteComplete: false,
      constructionProps: true,
    },
    camera: {
      position: [28.4, 14.8, 29.2],
      target: [-0.8, 2.1, 0.2],
    },
    completionPercent: 20,
  },
  {
    id: 2,
    code: '02',
    title: 'Structural Framework',
    shortLabel: 'Framework',
    summary:
      'Cast-in-place concrete shear core, matte-black structural steel transfer columns, dramatic cantilevered upper floor slab, floating roof plane with skylight opening, lattice tower crane, and braced side scaffolding.',
    deliverables: [
      'Reinforced concrete shear core and vertical circulation shaft',
      'Aligned structural column grid with cantilevered steel transfer column',
      'Sculpted upper cantilever slab and roof overhang geometry',
      'Roof skylight steel framing braced strictly below coping datum',
    ],
    structuralFocus: 'Cantilever balance, shear core stiffness, and steel load paths',
    visibleLayers: {
      excavationAndFootings: true,
      structuralFrame: true,
      buildingEnvelope: false,
      interiorAndExteriorFinish: false,
      landscapeAndSiteComplete: false,
      constructionProps: true,
    },
    camera: {
      position: [32.4, 15.6, 33.4],
      target: [-0.8, 3.6, 0.0],
    },
    completionPercent: 40,
  },
  {
    id: 3,
    code: '03',
    title: 'Building Envelope',
    shortLabel: 'Envelope',
    summary:
      'Board-formed concrete shear walls, deeply recessed floor-to-ceiling low-iron glazing, slender matte-black steel mullions, minimalist terrace balustrade, and sealed roof skylight lantern.',
    deliverables: [
      'Flush architectural concrete enclosure walls and fascia returns',
      'Recessed low-iron curtain-wall glazing and matte-black mullions',
      'Sealed roof parapet coping with raised daylight skylight lantern',
      'Minimalist laminated glass guardrails along cantilevered terrace',
    ],
    structuralFocus: 'Weather envelope, deep shadow reveals, and thermal continuity',
    visibleLayers: {
      excavationAndFootings: true,
      structuralFrame: true,
      buildingEnvelope: true,
      interiorAndExteriorFinish: false,
      landscapeAndSiteComplete: false,
      constructionProps: true,
    },
    camera: {
      position: [30.8, 14.8, 31.8],
      target: [-0.7, 3.4, 0.0],
    },
    completionPercent: 60,
  },
  {
    id: 4,
    code: '04',
    title: 'Exterior & Interior Finishing',
    shortLabel: 'Finishing',
    summary:
      'Honed precast concrete accent fins, matte-black vertical brise-soleil solar louvres, slatted dark soffits with recessed neutral linear lighting, floating entry steps, and minimalist interior partitioning.',
    deliverables: [
      'Honed precast cladding piers and crisp vertical concrete fins',
      'Matte-black anodized steel brise-soleil solar shading louvres',
      'Slatted soffit ceilings with recessed neutral alabaster light strips',
      'Floating concrete entry steps and calibrated interior gallery wash',
    ],
    structuralFocus: 'Surface tolerances, solar control, and shadow-line detailing',
    visibleLayers: {
      excavationAndFootings: true,
      structuralFrame: true,
      buildingEnvelope: true,
      interiorAndExteriorFinish: true,
      landscapeAndSiteComplete: false,
      constructionProps: false,
    },
    camera: {
      position: [23.8, 10.2, 24.4],
      target: [0.2, 2.4, 0.2],
    },
    completionPercent: 80,
  },
  {
    id: 5,
    code: '05',
    title: 'Completed Structure',
    shortLabel: 'Completed',
    summary:
      'Handover condition with crane and scaffolding cleared, precision limestone forecourt paved across the cutaway plinth, mirror-dark basalt reflecting pool beneath the cantilever, stepping stones, and sculptural minimalist trees.',
    deliverables: [
      'Precision limestone arrival court aligned flush to plinth contours',
      'Basalt-coped reflecting pool tucked cleanly below the east cantilever',
      'Floating concrete stepping stones and minimalist matte-black bollards',
      'Branching architectural courtyard trees with layered neutral canopies',
    ],
    structuralFocus: 'Integrated pavilion, topography, and mirror water architecture',
    visibleLayers: {
      excavationAndFootings: true,
      structuralFrame: true,
      buildingEnvelope: true,
      interiorAndExteriorFinish: true,
      landscapeAndSiteComplete: true,
      constructionProps: false,
    },
    camera: {
      position: [25.6, 10.6, 26.8],
      target: [0.4, 2.0, 0.6],
    },
    completionPercent: 100,
  },
];

export function getStageSpec(stageId) {
  const match = CONSTRUCTION_STAGES.find((stage) => stage.id === stageId);
  return match ?? CONSTRUCTION_STAGES[0];
}

export function stepStage(current, delta) {
  const next = current + delta;
  if (next < 1) {
    return 1;
  }
  if (next > 5) {
    return 5;
  }
  return next;
}
