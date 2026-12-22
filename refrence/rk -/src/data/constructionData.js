import { GENERATED_MEDIA } from './siteConfig.js';

export const EXPLODED_OFFSETS = {
  excavationAndFootings: 0,
  structuralFrame: 2.3,
  buildingEnvelope: 4.8,
  interiorAndExteriorFinish: 7.1,
  landscapeAndSiteComplete: -0.65,
  constructionProps: 2.3,
};

export const ANNOTATION_ANCHORS = [
  {
    id: 'foundation',
    code: 'A1',
    label: 'Pad Footings & Grade Beams',
    spec: 'RC isolated footings + perimeter retaining curb',
    layerKey: 'excavationAndFootings',
    point: [-4.0, 0.1, 2.6],
  },
  {
    id: 'frame',
    code: 'A2',
    label: 'RC Shear Core & Cantilever Slab',
    spec: 'Cast-in-place core + steel transfer column',
    layerKey: 'structuralFrame',
    point: [5.4, 3.85, 3.2],
  },
  {
    id: 'envelope',
    code: 'A3',
    label: 'Curtain-Wall Glazing & Skylight',
    spec: 'Recessed low-iron glazing + roof lantern',
    layerKey: 'buildingEnvelope',
    point: [1.2, 7.95, 0.2],
  },
  {
    id: 'finish',
    code: 'A4',
    label: 'Brise-Soleil Fins & Arrival Steps',
    spec: 'Anodized solar louvres + floating concrete steps',
    layerKey: 'interiorAndExteriorFinish',
    point: [-5.4, 5.6, 4.3],
  },
  {
    id: 'site',
    code: 'A5',
    label: 'Basalt Reflecting Basin & Court',
    spec: 'Limestone forecourt + east cantilever water plane',
    layerKey: 'landscapeAndSiteComplete',
    point: [5.3, 0.25, 6.1],
  },
];

export const STAGE_TO_ASSEMBLY = {
  1: 'foundation',
  2: 'frame',
  3: 'envelope',
  4: 'finish',
  5: 'all',
};

export const STRUCTURAL_SYSTEMS = [
  {
    id: 'foundation',
    code: 'SYS-01',
    title: 'Foundation & Substructure',
    elements: 'Isolated pad footings, raft slabs, grade tie beams, perimeter retaining walls',
    loadBehavior:
      'Collects concentrated column and shear-core loads and distributes bearing pressures evenly into competent soil strata while resisting hydrostatic lateral pressure.',
    coordinationNote:
      'Excavation shoring, waterproofing membranes, and starter-bar alignments are set prior to ground slab closure.',
    diagramRegion: 'foundation',
  },
  {
    id: 'concrete-core',
    code: 'SYS-02',
    title: 'Reinforced Concrete & Shear Cores',
    elements: 'Cast-in-place RC columns, stair/lift shear cores, moment-resisting edge beams',
    loadBehavior:
      'Provides primary vertical gravity capacity and lateral wind/seismic stiffness through monolithic core walls anchored into the mat footing.',
    coordinationNote:
      'Formwork tie-rod grids and pour joints are coordinated with architectural elevations when concrete remains exposed.',
    diagramRegion: 'core',
  },
  {
    id: 'steel-framing',
    code: 'SYS-03',
    title: 'Structural Steel & Cantilevers',
    elements: 'Wide-flange roof girders, cylindrical steel transfer columns, bolted moment plates',
    loadBehavior:
      'Achieves long column-free spans and crisp cantilevered roof overhangs with minimal structural depth compared to conventional concrete beams.',
    coordinationNote:
      'Embedded steel baseplates are cast accurately into concrete cores to receive shop-fabricated steel members cleanly.',
    diagramRegion: 'steel',
  },
  {
    id: 'slabs-load-transfer',
    code: 'SYS-04',
    title: 'Floor Slabs & Load Transfer',
    elements: 'Two-way RC slabs, recessed soffit drop bands, perimeter thermal edge breaks',
    loadBehavior:
      'Acts as rigid horizontal diaphragms tying perimeter columns back to the central shear core so lateral forces redistribute safely.',
    coordinationNote:
      'MEP penetrations and recessed lighting channels are boxed out before rebar inspection and concrete placement.',
    diagramRegion: 'slab',
  },
];

export const METHODOLOGY_STEPS = [
  {
    index: '01',
    phase: 'Site Assessment',
    summary:
      'Geotechnical soil investigation, boundary and level survey, groundwater table verification, and adjacent structure dilapidation checks before excavation drawings are finalized.',
    checkpoints: ['Topographic & benchmark survey', 'Soil bearing capacity review', 'Site access & crane logistics'],
  },
  {
    index: '02',
    phase: 'Planning & Coordination',
    summary:
      'Clash review between architectural drawings, structural bar-bending schedules, and primary service sleeves paired with critical-path pour sequencing.',
    checkpoints: ['Issued-for-construction drawing set', 'Long-lead procurement schedule', 'Formwork & staging plan'],
  },
  {
    index: '03',
    phase: 'Foundation Development',
    summary:
      'Shoring installation, excavation to bearing datum, blinding concrete, waterproofing membrane protection, footing reinforcement checks, and continuous grade tie beams.',
    checkpoints: ['Excavation level verification', 'Rebar cover & lap inspection', 'Substructure waterproofing'],
  },
  {
    index: '04',
    phase: 'Structural Execution',
    summary:
      'Vertical shear core pours, column alignment checks, suspended slab shoring, post-tensioning or rebar sign-offs, and bolted structural steel frame erection.',
    checkpoints: ['Plumb & level datum checks', 'Concrete slump & cube sampling', 'Steel weld & bolt torque logs'],
  },
  {
    index: '05',
    phase: 'Building Envelope',
    summary:
      'Masonry/precast closure, facade thermal insulation, curtain-wall subframes, low-iron glazing installation, roof parapet flashing, and skylight weatherproofing.',
    checkpoints: ['Facade anchor alignment', 'Watertightness & flashing check', 'Glazing gasket continuity'],
  },
  {
    index: '06',
    phase: 'MEP Coordination',
    summary:
      'First-fix electrical conduits, chilled-water or HVAC duct routing, acoustic isolation sleeves, and drainage pressure testing concealed cleanly prior to wall closure.',
    checkpoints: ['Hydrostatic pipe pressure test', 'Ceiling plenum clash check', 'Earthing & distribution rough-in'],
  },
  {
    index: '07',
    phase: 'Interior & Exterior Finishing',
    summary:
      'Screed leveling, honed stone laying, acoustic timber baffle installation, bespoke millwork fitting, recessed architectural lighting, and exterior court paving.',
    checkpoints: ['Shadow-gap & joint tolerances', 'Joinery & stone dry-lay review', 'Lighting aiming & dimming test'],
  },
  {
    index: '08',
    phase: 'Inspection & Handover',
    summary:
      'Systematic room-by-room snagging, MEP commissioning records, maintenance manuals, and consolidated as-built architectural and structural archive delivery.',
    checkpoints: ['Commissioning & load tests', 'Snag closure verification', 'As-built archive handover'],
  },
];

export const ENVELOPE_TOPICS = [
  {
    id: 'concrete',
    name: 'Concrete',
    category: 'Primary Structure & Shell',
    summary:
      'Board-formed and cast-in-place architectural concrete provides both structural capacity and a durable monolithic surface with disciplined formwork tie patterns.',
    application: 'Shear cores, cantilevers, retaining walls, exposed soffits',
    image: GENERATED_MEDIA.envBoardConcrete,
    imageAlt: 'Board-formed cast-in-place architectural concrete facade showing pine grain imprint and recessed tie cones',
  },
  {
    id: 'steel',
    name: 'Steel',
    category: 'Long-Span & Mullions',
    summary:
      'Structural steel wide-flange girders and slender anodized or blackened transfer columns carry deep roof overhangs without heavy intermediate piers.',
    application: 'Roof trusses, transfer columns, canopy portals, curtain-wall mullions',
    image: GENERATED_MEDIA.constructionSteelFrame,
    imageAlt: 'Structural steel roof I-beams mounted atop concrete columns',
  },
  {
    id: 'stone',
    name: 'Natural Stone',
    category: 'Thermal Mass & Paving',
    summary:
      'Honed travertine, sandstone, and dark basalt anchor plinths, courtyard volumes, and wet-edge reflecting basins with natural mineral grain.',
    application: 'Courtyard walls, arrival courts, interior lobbies, pool copings',
    image: GENERATED_MEDIA.envStoneCladding,
    imageAlt: 'Large-format honed limestone and dry-joint sandstone ashlar cladding meeting courtyard paving',
  },
  {
    id: 'timber',
    name: 'Timber',
    category: 'Acoustic & Soffit Warmth',
    summary:
      'Quarter-sawn white oak and thermally modified exterior soffit slats soften concrete acoustics and temper interior light reflections.',
    application: 'Vertical acoustic baffles, sheltered overhang soffits, custom millwork',
    image: GENERATED_MEDIA.matTimber,
    imageAlt: 'Quarter-sawn white oak and vertical fluted walnut acoustic wall joinery',
  },
  {
    id: 'glass',
    name: 'Glass',
    category: 'Daylight & Transparency',
    summary:
      'Double-glazed low-iron insulated units set inside recessed floor and ceiling channels maximize daylight clarity while controlling solar heat gain.',
    application: 'Recessed curtain walls, corner glazing, roof skylight lanterns',
    image: '/assets/images/image_a28c41c8.webp',
    imageAlt: 'Double-height low-iron corner glazing system',
  },
  {
    id: 'cladding',
    name: 'External Cladding',
    category: 'Modular Envelope',
    summary:
      'Precast concrete spandrel panels and ventilated mineral rainscreens maintain crisp dry joints and repeatable dimensional control across multi-story facades.',
    application: 'Commercial spandrel bands, ventilated stone/precast facades',
    image: GENERATED_MEDIA.civicConcrete,
    imageAlt: 'Modular precast concrete commercial facade cladding',
  },
  {
    id: 'insulation',
    name: 'Insulation',
    category: 'Thermal Continuity',
    summary:
      'Continuous rigid mineral-wool or extruded cavity insulation paired with thermal breaks at slab projections prevents condensation and conductive heat loss.',
    application: 'Cavity walls, inverted flat roofs, cantilever thermal breaks',
    image: GENERATED_MEDIA.envInsulationWall,
    imageAlt: 'Exterior building envelope wall assembly with rigid mineral-wool cavity insulation and mounting brackets',
  },
  {
    id: 'waterproofing',
    name: 'Waterproofing',
    category: 'Substructure & Wet Zones',
    summary:
      'Multi-coat crystalline or sheet membrane barriers protect retaining walls, podium decks, reflecting basins, and buried foundation slabs against moisture ingress.',
    application: 'Retaining walls, podium slabs, reflecting pools, terraces',
    image: GENERATED_MEDIA.envWaterproofingPool,
    imageAlt: 'Monolithic honed stone plinth terrace framing a shallow reflecting water basin',
  },
  {
    id: 'roofing',
    name: 'Roofing',
    category: 'Weather Deck & Skylights',
    summary:
      'Sloped screed drainage beds, multi-layer membrane assemblies, parapet cap flashings, and thermally broken skylight curbs keep flat roofs watertight.',
    application: 'Flat parapet roofs, skylight lanterns, gravel ballast decks',
    image: '/assets/images/image_55e7d420.webp',
    imageAlt: 'Cantilevered flat architectural roof plane at twilight',
  },
  {
    id: 'facade-detailing',
    name: 'Facade Detailing',
    category: 'Solar & Shadow Control',
    summary:
      'Vertical brise-soleil fins, drip grooves beneath projecting slabs, and recessed shadow reveals protect glazing edges and prevent water streaking.',
    application: 'Brise-soleil louvres, soffit drip edges, recessed window channels',
    image: '/assets/images/image_a3b8ee02.webp',
    imageAlt: 'Deep vertical concrete fins and recessed glazing shadow band',
  },
];

export const QUALITY_PILLARS = [
  {
    term: 'Design Coordination',
    detail:
      'Architectural, structural, and MEP sets are cross-checked prior to site mobilization so slab openings, sleeves, and soffit drops align accurately.',
  },
  {
    term: 'Material Consistency',
    detail:
      'Aggregate samples, formwork finishes, precast panels, and stone batches are reviewed against approved mockups before bulk installation.',
  },
  {
    term: 'Structural Coordination',
    detail:
      'Reinforcement placement, cover blocks, embedded steel baseplates, and pour joints are checked sequentially against engineering schedules.',
  },
  {
    term: 'Construction Detailing',
    detail:
      'Drip grooves, expansion joints, waterproofing upstands, and window flashing junctions are executed from 1:5 construction details.',
  },
  {
    term: 'Site Documentation',
    detail:
      'Stage-by-stage photographic logs, inspection checklists, and redline drawing markups preserve an accurate record of concealed works.',
  },
  {
    term: 'Quality Inspection',
    detail:
      'Sequential hold-point sign-offs link substructure, framing, envelope closure, and interior finishes without skipping verification gates.',
  },
];
