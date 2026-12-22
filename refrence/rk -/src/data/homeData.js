import { GENERATED_MEDIA } from './siteConfig.js';

export const OPENING_CALIBRATION_STAGES = [
  { threshold: 0, code: '01', label: 'Structure' },
  { threshold: 34, code: '02', label: 'Spatial Form' },
  { threshold: 68, code: '03', label: 'Materiality' },
];

export const PHILOSOPHY_THEMES = [
  {
    index: '01',
    title: 'Spatial Clarity',
    statement:
      'Circulation axes, threshold compression, and sightlines are established on a clear structural module so rooms feel intuitive before signage or furniture is introduced.',
  },
  {
    index: '02',
    title: 'Material Honesty',
    statement:
      'Board-formed concrete, natural sandstone, honed travertine, and anodized steel carry their own grain and weathering character without synthetic veneer.',
  },
  {
    index: '03',
    title: 'Environmental Responsiveness',
    statement:
      'Deep roof overhangs, vertical solar brise-soleil fins, and inward planted courtyards temper harsh sun and invite cross-ventilation passively.',
  },
  {
    index: '04',
    title: 'Structural Integrity',
    statement:
      'Columns, shear cores, and cantilevered slabs are proportioned honestly with structural engineers from schematic massing onward, avoiding hidden structural compromises.',
  },
  {
    index: '05',
    title: 'Light, Shadow & Human Scale',
    statement:
      'Zenithal skylights, recessed glazing reveals, and calibrated ceiling heights turn shifting daylight into a quiet measure of time across the interior.',
  },
];

export const EXECUTION_STAGES = [
  {
    index: '01',
    title: 'Initial Concept',
    summary:
      'Site reading, climatic orientation, and volumetric intent distilled into primary massing diagrams before formal drafting begins.',
    artifact: 'Site massing & solar orientation study',
    image: GENERATED_MEDIA.studioModel,
    imageAlt: 'Plaster and basswood architectural scale model establishing initial courtyard massing',
  },
  {
    index: '02',
    title: 'Spatial Planning',
    summary:
      'Internal programme zoning, arrival thresholds, and vertical circulation organized around natural daylight and cross-ventilation.',
    artifact: 'Courtyard & threshold plan study',
    image: GENERATED_MEDIA.courtyardVilla,
    imageAlt: 'Stone and concrete courtyard residence balancing interior living rooms around a sheltered court',
  },
  {
    index: '03',
    title: 'Architectural Development',
    summary:
      'Facade cadence, window proportions, overhang depths, and elevation datums refined into a cohesive architectural language.',
    artifact: 'Volumetric courtyard & facade massing model',
    image: GENERATED_MEDIA.archMassingModel,
    imageAlt: 'Layered plaster and basswood volumetric massing model testing courtyard cutouts',
  },
  {
    index: '04',
    title: 'Structural Coordination',
    summary:
      'Column grids, shear cores, foundation depths, and cantilevered steel transfers aligned with engineering calculations.',
    artifact: 'Steel girder & RC column frame coordination',
    image: GENERATED_MEDIA.constructionSteelFrame,
    imageAlt: 'Structural steel I-beam framing seated atop reinforced concrete piers on site',
  },
  {
    index: '05',
    title: 'Material & Detail Development',
    summary:
      'Board-formed concrete tie patterns, stone joint widths, mullion profiles, and interior millwork tolerances drawn at 1:5 scale.',
    artifact: 'Travertine, bouclé & walnut sample palette',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
    imageAlt: 'Physical material assembly combining porous travertine, heavy bouclé, and matte walnut timber',
  },
  {
    index: '06',
    title: 'Construction Execution',
    summary:
      'Sequenced excavation, formwork verification, reinforcement checks, crane logistics, and envelope sealing overseen on site.',
    artifact: 'Active structural pour & framing supervision',
    image: GENERATED_MEDIA.constructionExecution,
    imageAlt: 'Construction site frame with tower crane, shoring, and concrete floor slabs',
  },
  {
    index: '07',
    title: 'Final Architectural Result',
    summary:
      'Systems commissioning, lighting calibration, surface inspection, and complete as-built handover matching original architectural intent.',
    artifact: 'Completed cantilevered architectural pavilion',
    image: GENERATED_MEDIA.aboutCantileverPavilion,
    imageAlt: 'Completed cantilevered architectural concrete pavilion illuminated against dusk sky',
  },
];

export const DETAIL_STUDIES = [
  {
    id: 'concrete-formwork',
    index: '01',
    title: 'Board-Formed Concrete & Tie Rhythm',
    material: 'Cast-in-place architectural concrete',
    specification: 'Vertical timber-grain imprint · Recessed tie-cone datum',
    role: 'Primary structural shell resisting weathering without applied cladding.',
    image: GENERATED_MEDIA.envBoardConcrete,
    imageAlt: 'Board-formed architectural concrete wall showing vertical timber grain and tie-cone holes',
    cropClass: 'object-center scale-[1.03]',
  },
  {
    id: 'stone-oak-junction',
    index: '02',
    title: 'Honed Travertine & Timber Baffle Junction',
    material: 'Honed travertine, vertical white oak, blackened steel',
    specification: 'Shadow-gap perimeter reveal · Concealed handrail anchorage',
    role: 'Absorbs acoustic reverberation while guiding zenithal daylight downward.',
    image: GENERATED_MEDIA.projectJoineryStone,
    imageAlt: 'Honed stone column meeting fluted oak joinery and monolithic architectural island',
    cropClass: 'object-center scale-[1.03]',
  },
  {
    id: 'curtain-wall-corner',
    index: '03',
    title: 'Anodized Mullion & Corner Glazing',
    material: 'Matte anodized aluminum & low-iron insulated glass',
    specification: 'Mitred structural silicone corner · Recessed floor channel',
    role: 'Eliminates corner column visual obstruction while holding thermal continuity.',
    image: GENERATED_MEDIA.aboutFacadeCraft,
    imageAlt: 'Detail of black anodized corner glazing beneath a cantilevered concrete slab',
    cropClass: 'object-center scale-[1.03]',
  },
  {
    id: 'precast-solar-fins',
    index: '04',
    title: 'Precast Spandrels & Vertical Solar Louvres',
    material: 'Honed precast concrete & vertical brise-soleil fins',
    specification: 'Repeating horizontal slab bands · Deep recessed window reveals',
    role: 'Cuts low-angle afternoon solar gain across commercial elevations.',
    image: '/assets/images/image_a3b8ee02.webp',
    imageAlt: 'Detail of vertical solar shading fins and recessed concrete window reveals',
    cropClass: 'object-center scale-[1.03]',
  },
];

export const CLIENT_APPROACH_STEPS = [
  {
    index: '01',
    phase: 'Understanding Client Requirements',
    explanation:
      'Programme priorities, operational flow, budget boundaries, and long-term maintenance expectations are established in candid initial consultations.',
  },
  {
    index: '02',
    phase: 'Site & Contextual Assessment',
    explanation:
      'Topography, setbacks, solar path, access constraints, and adjoining street grain are studied before massing begins.',
  },
  {
    index: '03',
    phase: 'Concept Development',
    explanation:
      'Physical scale models, spatial diagrams, and preliminary structural bays test proportion and daylight honestly.',
  },
  {
    index: '04',
    phase: 'Design Coordination',
    explanation:
      'Architectural intent is aligned early with structural framing and MEP service routes to prevent late site compromises.',
  },
  {
    index: '05',
    phase: 'Technical Development',
    explanation:
      'Working drawings, material schedules, and tender documentation specify assemblies clearly for transparent pricing.',
  },
  {
    index: '06',
    phase: 'Construction Coordination',
    explanation:
      'Site visits, sample approvals, tolerance checks, and sequence governance safeguard drawing quality during execution.',
  },
  {
    index: '07',
    phase: 'Project Delivery',
    explanation:
      'Disciplined snagging walkthroughs, systems commissioning, and clean as-built documentation close every commission.',
  },
];
