import { GENERATED_MEDIA } from './siteConfig.js';

export const ARCHITECTURE_PRINCIPLES = [
  {
    index: '01',
    theme: 'Contextual Design & Climate Responsiveness',
    decision:
      'Building massing steps and opens in response to sun altitude, prevailing breeze corridors, and neighboring street scale rather than imposing an isolated object.',
  },
  {
    index: '02',
    theme: 'Spatial Clarity, Proportion & Scale',
    decision:
      'Primary circulation axes align cleanly with structural bay modules so thresholds compress and release naturally without wasted corridor clutter.',
  },
  {
    index: '03',
    theme: 'Natural Light & Material Honesty',
    decision:
      'Deep overhangs, clerestories, and inward courtyards wash daylight across raw stone, timber, and concrete planes without relying on artificial ornament.',
  },
  {
    index: '04',
    theme: 'Structural Integration & Human Experience',
    decision:
      'Column grids, shear cores, and long-span roof planes are co-authored with engineers early so quiet, column-free living volumes remain buildable.',
  },
  {
    index: '05',
    theme: 'Environmental Responsibility',
    decision:
      'Passive shading geometry, thermal mass, and durable low-maintenance assemblies reduce cooling loads and extend the building’s useful life.',
  },
];

export const TYPOLOGY_STUDIES = [
  {
    index: '01',
    title: 'Private Residences & Courtyard Villas',
    status: 'Residential Typology',
    description:
      'Inward-looking dwellings shaped around shaded central courts, sheltered outdoor dining thresholds, and natural cross-ventilation.',
    considerations:
      'Privacy from street edges, passive afternoon glare control, and quiet continuity between interior living rooms and garden planes.',
    image: GENERATED_MEDIA.envStoneCladding,
    imageAlt: 'Sandstone and concrete private residence enclosing a planted courtyard',
    projectPath: '/projects/courtyard-sandstone-residence',
    projectLabel: 'Courtyard Stone Residence',
    align: 'left',
  },
  {
    index: '02',
    title: 'Commercial & Institutional Buildings',
    status: 'Commercial Typology',
    description:
      'Multi-story workplace and civic blocks governed by rational structural column bays, repeating precast spandrel bands, and vertical solar fins.',
    considerations:
      'Daylight depth across deep floor plates, modular facade buildability, and legible street-level arrival thresholds.',
    image: GENERATED_MEDIA.civicConcrete,
    imageAlt: 'Five-story commercial building with precast spandrel bands and vertical shading fins',
    projectPath: '/projects/civic-concrete-office-block',
    projectLabel: 'Precast Commercial Block',
    align: 'right',
  },
  {
    index: '03',
    title: 'Landscape-Integrated Pavilions',
    status: 'Pavilion Typology',
    description:
      'Low horizontal concrete and stone volumes anchored to water basins, coastal horizons, or stepped terrain with minimal site disturbance.',
    considerations:
      'Long-span cantilevers framing panoramic vistas, low-iron corner glazing, and dark basalt water planes moderating microclimate.',
    image: GENERATED_MEDIA.envWaterproofingPool,
    imageAlt: 'Cantilevered architectural pavilion hovering above a calm reflecting water basin',
    projectPath: '/projects/monolithic-pavilion-study',
    projectLabel: 'Cantilevered Concrete Pavilion',
    align: 'left',
  },
];

export const CLIMATE_STRATEGIES = [
  {
    index: '01',
    title: 'Solar Orientation & Overhang Shading',
    materials: 'Deep concrete roof projections & anodized brise-soleil fins',
    note: 'Calibrates glazing depth so high summer sun is intercepted externally before reaching interior glass.',
  },
  {
    index: '02',
    title: 'Passive Daylight & Zenithal Wells',
    materials: 'Low-iron perimeter glazing & raised roof skylight lanterns',
    note: 'Balances glare-free daylight across deep interior rooms using indirect bounce off stone and concrete walls.',
  },
  {
    index: '03',
    title: 'Natural Ventilation & Thermal Mass',
    materials: 'Board-formed concrete, natural stone, operable courtyard openings',
    note: 'Cross-ventilates living volumes through sheltered courtyards while heavy stone and concrete moderate diurnal temperature swings.',
  },
  {
    index: '04',
    title: 'Timber, Water & Landscape Integration',
    materials: 'Oak acoustic baffles, dark basalt water basins, native planting',
    note: 'Evaporative cooling planes and vegetated courts soften ambient microclimate without artificial decorative clutter.',
  },
];

export const SPATIAL_ASPECTS = [
  {
    id: 'massing-hierarchy',
    code: 'Massing',
    title: 'Building Massing & Spatial Hierarchy',
    focus: 'Primary double-height public living volumes anchored by quieter private wings',
    description:
      'Rather than extruding uniform box footprints, volumes step in height and depth to signal arrival, establish calm threshold compression, and open generously toward courts.',
    highlight: 'massing',
  },
  {
    id: 'courtyards-threshold',
    code: 'Threshold',
    title: 'Courtyards & Indoor-Outdoor Continuity',
    focus: 'Flush threshold paving and sliding low-iron glazing merging rooms into planted voids',
    description:
      'Sheltered courtyards bring daylight and planted stillness deep into the plan while extending living spaces outward under cantilevered soffits.',
    highlight: 'courtyard',
  },
  {
    id: 'circulation-proportion',
    code: 'Circulation',
    title: 'Circulation & Building Proportions',
    focus: 'Linear movement spines aligned cleanly to structural grid datums',
    description:
      'Stair voids and gallery passages trace exterior glazing or skylight apertures so movement through the building constantly connects back to daylight and sky.',
    highlight: 'circulation',
  },
  {
    id: 'light-orientation',
    code: 'Orientation',
    title: 'Natural Lighting, Views & Orientation',
    focus: 'Zenithal skylights, deep horizontal overhangs, and framed axial vistas',
    description:
      'Primary glazing faces away from low harsh sun toward water courts or woodland trees, while roof lanterns wash interior stone walls from above.',
    highlight: 'light',
  },
];

export const DEVELOPMENT_STEPS = [
  {
    index: '01',
    title: 'Site Understanding',
    summary:
      'Evaluating solar trajectory, wind direction, perimeter noise edges, drainage slopes, and contextual street heights.',
    drawingNote: 'Boundary datum, sun arc & wind vector study',
    image: GENERATED_MEDIA.architectureMasterplan,
    imageAlt: 'Aerial masterplan view illustrating site circulation and open-space corridors',
  },
  {
    index: '02',
    title: 'Initial Concept',
    summary:
      'Distilling client brief and site forces into a singular spatial idea — courtyard void, linear spine, or cantilevered horizon.',
    drawingNote: 'Primary parti diagram & section threshold',
    image: GENERATED_MEDIA.studioModel,
    imageAlt: 'Hand-built plaster and basswood massing model on studio desk',
  },
  {
    index: '03',
    title: 'Spatial Organization',
    summary:
      'Zoning public living/work volumes, quiet private wings, vertical cores, and sheltered outdoor courts.',
    drawingNote: 'Adjacency matrix & circulation spine',
    image: GENERATED_MEDIA.architectureCourtyard,
    imageAlt: 'Concrete courtyard residence balancing interior lounge and planted outdoor court',
  },
  {
    index: '04',
    title: 'Massing Development',
    summary:
      'Carving roof overhangs, upper terrace setbacks, and double-height light wells to balance solid thermal mass with transparency.',
    drawingNote: 'Physical scale massing & shadow study',
    image: GENERATED_MEDIA.archMassingModel,
    imageAlt: 'Layered white plaster and basswood volumetric architectural massing model testing courtyard cutouts',
  },
  {
    index: '05',
    title: 'Architectural Refinement',
    summary:
      'Calibrating window proportions, structural bay intervals, ceiling heights, and threshold transitions.',
    drawingNote: 'Orthographic plan & cross-section alignment',
    image: GENERATED_MEDIA.projectTwilightMasonry,
    imageAlt: 'Refined stone and cantilevered architecture at dusk with calibrated horizontal facade proportions',
  },
  {
    index: '06',
    title: 'Material & Facade Development',
    summary:
      'Developing precast spandrel bands, vertical solar louvres, tie-rod patterns, and recessed glazing channels.',
    drawingNote: '1:20 elevation bay & shading detail',
    image: GENERATED_MEDIA.envBoardConcrete,
    imageAlt: 'Board-formed architectural concrete exterior wall showing disciplined formwork grain and tie-cone datum',
  },
  {
    index: '07',
    title: 'Final Design Presentation',
    summary:
      'Synthesizing coordinated drawings, physical models, material boards, and photorealistic architectural studies for tender.',
    drawingNote: 'Complete design monograph & tender package',
    image: GENERATED_MEDIA.aboutFacadeCraft,
    imageAlt: 'Completed cantilevered concrete corner, black steel mullion glazing, and stepped stone plinth',
  },
];

export const MASTERPLAN_CAMERA_MODES = {
  perspective: { pos: [26, 20, 26], target: [0, 0.8, 0] },
  top: { pos: [0.01, 38, 0.01], target: [0, 0, 0] },
};

export const ARCH_DRAWING_CATEGORIES = [
  'All',
  'Plans',
  'Elevations & Sections',
  'Axonometrics & Details',
];
