import { GENERATED_MEDIA } from './siteConfig.js';

export const INTERIOR_PLATES = [
  {
    id: 'timber-limestone-hall',
    label: '01 · Timber & Limestone Hall',
    caption: 'Double-height timber beam ceiling, limewash plaster, and monolithic walnut stair joinery.',
    image: GENERATED_MEDIA.interiorTimberHall,
    imageAlt:
      'Double-height architectural interior with timber beam ceiling, limestone walls, limewash plaster, and sculptural walnut staircase',
  },
  {
    id: 'travertine-skylight-atrium',
    label: '02 · Travertine Skylight Atrium',
    caption: 'Honed travertine masonry, vertical oak slats, and zenithal daylight over cast concrete stair.',
    image: GENERATED_MEDIA.atriumInterior,
    imageAlt:
      'Sunlit double-height travertine atrium featuring vertical oak slats and sculptural concrete staircase',
  },
];

export const INTERIOR_PILLARS = [
  {
    index: '01',
    title: 'Spatial Harmony & Proportion',
    detail:
      'Ceiling heights, doorway datums, and furniture footprints align with structural wall lines so rooms feel quiet and settled without excessive ornament.',
  },
  {
    index: '02',
    title: 'Material Honesty & Tactile Craft',
    detail:
      'Porous travertine, quarter-sawn timber, raw limewash, and natural weaves reveal their genuine grain and patina as daylight moves across them.',
  },
  {
    index: '03',
    title: 'Natural Light & Visual Restraint',
    detail:
      'Clerestory slots, recessed glazing channels, and matte surfaces eliminate harsh glare while letting natural shadow define depth.',
  },
  {
    index: '04',
    title: 'Functional Planning & Human Comfort',
    detail:
      'Acoustic absorption, ergonomic circulation, concealed storage walls, and tactile hardware ensure spaces serve daily life effortlessly.',
  },
  {
    index: '05',
    title: 'Continuity Between Shell & Room',
    detail:
      'Architecture and interiors share one drawing discipline — concrete soffits, window reveals, and stone plinths pass seamlessly from exterior court inside.',
  },
];

export const MATERIALS_CATALOG = [
  {
    id: 'natural-stone',
    name: 'Natural Stone',
    finishA: 'Honed Matte',
    finishB: 'Split / Bush-Hammered',
    description:
      'Porous travertine and sedimentary limestone provide warm mineral texture, acoustic softness, and timeless patina across walls and floors.',
    applications: 'Feature walls, plinths, fireplace surrounds, bathroom wet zones',
    detailNote: 'Open-pore travertine left unfilled or subtly grouted to preserve mineral depth.',
    image: GENERATED_MEDIA.matNaturalStone,
    crop: 'object-center',
  },
  {
    id: 'marble',
    name: 'Marble',
    finishA: 'Honed Satin',
    finishB: 'Leather / Brushed',
    description:
      'Dark veined marble and light crystalline slabs articulate monolithic stair treads, vanity blocks, and kitchen island monoliths.',
    applications: 'Curved stair treads, plinths, kitchen islands, threshold bands',
    detailNote: 'Mitred 45-degree edge returns align veining cleanly around corners.',
    image: GENERATED_MEDIA.matMarble,
    crop: 'object-center',
  },
  {
    id: 'concrete',
    name: 'Concrete',
    finishA: 'Board-Formed',
    finishB: 'Troweled Micro-Finish',
    description:
      'Exposed structural concrete ceilings and seamless troweled floor screeds deliver continuous, joint-free calm underfoot.',
    applications: 'Floors, sculptural stairs, coffered ceilings, hearth bases',
    detailNote: 'Neutral mineral sealers protect porosity without introducing plastic gloss.',
    image: GENERATED_MEDIA.matConcrete,
    crop: 'object-center',
  },
  {
    id: 'timber',
    name: 'Timber',
    finishA: 'Quarter-Sawn Matte Oil',
    finishB: 'Fluted Vertical Slat',
    description:
      'Warm walnut and white oak bring acoustic absorption and human warmth to joinery walls, ceiling joists, and built-in cabinetry.',
    applications: 'Acoustic slat walls, ceiling beams, concealed doors, millwork',
    detailNote: 'Book-matched vertical grain continuity across concealed flush door leaves.',
    image: GENERATED_MEDIA.matTimber,
    crop: 'object-center',
  },
  {
    id: 'metal',
    name: 'Metal',
    finishA: 'Brushed Bronze',
    finishB: 'Blackened Steel',
    description:
      'Hand-rubbed bronze and matte blackened steel define slender handrails, stair stringers, shadow-gap trims, and hardware.',
    applications: 'Balustrades, stair stringers, door levers, lighting channels',
    detailNote: 'Unlacquered or waxed finishes deepen naturally in high-touch zones.',
    image: GENERATED_MEDIA.matMetal,
    crop: 'object-center',
  },
  {
    id: 'glass',
    name: 'Glass',
    finishA: 'Low-Iron Clear',
    finishB: 'Smoked / Fluted',
    description:
      'Laminated low-iron partitions and lightly smoked balustrade panels maintain visual depth while separating acoustic zones.',
    applications: 'Stair guardrails, sliding room dividers, skylight apertures',
    detailNote: 'Base shoes recessed below finished stone floor level for frameless edges.',
    image: GENERATED_MEDIA.matGlass,
    crop: 'object-center',
  },
  {
    id: 'plaster',
    name: 'Plaster',
    finishA: 'Mineral Limewash',
    finishB: 'Marmorino Smooth',
    description:
      'Breathable mineral lime plaster softens upper wall planes, catching indirect skylight and grazing linear washes with subtle tonal drift.',
    applications: 'Double-height walls, ceiling coves, bedroom sanctuaries',
    detailNote: 'Hand-troweled mineral pigment avoids flat synthetic paint sheen.',
    image: GENERATED_MEDIA.matPlaster,
    crop: 'object-center',
  },
  {
    id: 'textiles',
    name: 'Textiles',
    finishA: 'Heavy Wool Bouclé',
    finishB: 'Raw Linen Weave',
    description:
      'Tactile natural upholstery and woven area rugs dampen room echo and invite physical rest against stone and timber architecture.',
    applications: 'Low lounge seating, acoustic drapery, bedroom textiles',
    detailNote: 'Undyed neutral yarns complement stone mineral variation.',
    image: GENERATED_MEDIA.matTextiles,
    crop: 'object-center',
  },
  {
    id: 'ceramic',
    name: 'Ceramic',
    finishA: 'Matte Glaze',
    finishB: 'Ribbed Kiln-Fired',
    description:
      'Hand-pressed matte ceramic tiles provide durable, non-porous surfaces for wet rooms, kitchen splashbacks, and utility walls.',
    applications: 'Bathrooms, powder rooms, kitchen work zones',
    detailNote: 'Narrow 2mm color-matched grout joints preserve quiet surface planes.',
    image: GENERATED_MEDIA.matCeramic,
    crop: 'object-center',
  },
  {
    id: 'terrazzo',
    name: 'Terrazzo',
    finishA: 'Honed Aggregate',
    finishB: 'Fine Marble Chip',
    description:
      'In-situ or precast stone-aggregate terrazzo combines mineral longevity with tailored neutral fleck scale across high-traffic floors.',
    applications: 'Arrival foyers, kitchen counters, dining terraces',
    detailNote: 'Brass divider strips mark structural expansion bays cleanly.',
    image: GENERATED_MEDIA.matTerrazzo,
    crop: 'object-[50%_100%] scale-[1.28]',
  },
];

export const LIGHTING_STUDIES = [
  {
    id: 'zenithal',
    label: 'Zenithal Skylight',
    category: 'Natural Daylight & Skylights',
    summary:
      'Overhead roof lanterns wash vertical stone and fluted timber surfaces evenly, eliminating harsh window silhouettes while anchoring double-height stairwells.',
    mood: 'Calm, crisp morning diffusion across honed travertine planes',
    image: GENERATED_MEDIA.atriumInterior,
    imageAlt: 'Double-height travertine atrium illuminated from above by recessed skylight',
  },
  {
    id: 'indirect-cove',
    label: 'Warm Indirect & Tread',
    category: 'Indirect & Accent Illumination',
    summary:
      'Concealed linear LEDs recessed beneath stone stair treads and ceiling coves highlight architectural geometry at dusk without visible glare sources.',
    mood: 'Warm grazing warmth tracing sculptural stair curves and marble veins',
    image: GENERATED_MEDIA.interiorSculpturalStair,
    imageAlt: 'Curved marble staircase illuminated softly by concealed under-tread linear light',
  },
  {
    id: 'twilight-hearth',
    label: 'Hearth & Deep Shadow',
    category: 'Shadow Composition & Ambient',
    summary:
      'Deep slate interiors balance low ambient firelight and slim vertical pendants against misty woodland aperture light for evening stillness.',
    mood: 'High-contrast stillness isolating warmth within dark mineral walls',
    image: '/assets/images/image_17c35abf.webp',
    imageAlt: 'Dark slate woodland hall lit by hearth fire and slender vertical pendant lights',
  },
  {
    id: 'raking-graze',
    label: 'Raking Surface Graze',
    category: 'Window Orientation & Task',
    summary:
      'Directional low-angle sunlight or architectural slot fixtures graze porous stone, woven linen, and timber grain to bring tactile relief to life.',
    mood: 'Crisp raking angle revealing mineral pores and woven depth',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
    imageAlt: 'Warm raking light across bouclé fabric, porous travertine, and walnut wood',
  },
];

export const MILLWORK_DISCIPLINES = [
  {
    index: '01',
    title: 'Wall Paneling & Concealed Doors',
    detail:
      'Full-height timber cladding hides bedroom and service doors flush within continuous vertical grain planes and 3mm shadow reveals.',
  },
  {
    index: '02',
    title: 'Kitchen Millwork & Wardrobes',
    detail:
      'Monolithic stone worktops meet handleless quarter-sawn veneer cabinetry, recessed finger pulls, and integrated appliance pockets.',
  },
  {
    index: '03',
    title: 'Staircase Detailing & Balustrades',
    detail:
      'Folded walnut balustrades, sculptural cast-concrete flights, and curved bronze stringers integrate handrails cleanly into wall planes.',
  },
  {
    index: '04',
    title: 'Built-In Storage, Furniture & Hardware',
    detail:
      'Recessed display niches, low platform seating, and matte blackened/bronze lever hardware unify fixed architecture with loose furnishings.',
  },
];

export const CRAFTSMANSHIP_DETAILS = [
  {
    index: '01',
    title: 'Stone-to-Timber Flush Junctions',
    note: 'Recessed vertical reveal aligning open-pore limestone masonry cleanly against oiled walnut cabinetry without overlapping trim.',
    image: GENERATED_MEDIA.interiorCustomMillwork,
    crop: 'object-center scale-[1.03]',
  },
  {
    index: '02',
    title: 'Sculptural Curved Stair & Under-Tread Light',
    note: 'Veined marble treads cantilevered from curved brushed-bronze stringers with concealed linear warm edge illumination.',
    image: GENERATED_MEDIA.interiorSculpturalStair,
    crop: 'object-[26%_68%] scale-[1.24]',
  },
  {
    index: '03',
    title: 'Travertine, Bouclé & Walnut Dialogue',
    note: 'Raw tactile contrast pairing hand-woven upholstery yarns with open-pore travertine mineral pockets and satin walnut.',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
    crop: 'object-center scale-[1.04]',
  },
  {
    index: '04',
    title: 'Skylight Plaster Aperture & Limestone Court',
    note: 'Crisp knife-edge plaster ceiling skylight washing quiet limewash walls and honed limestone thresholds from above.',
    image: GENERATED_MEDIA.interiorSkylightGallery,
    crop: 'object-center scale-[1.03]',
  },
];

export const INTERIOR_STAGES = [
  {
    index: '01',
    title: 'Understanding Requirements',
    summary:
      'Daily living patterns, acoustic privacy needs, art/storage inventory, and desired sensory atmosphere are mapped before spatial sketching.',
    visualMode: 'Brief & Spatial Audit',
    image: GENERATED_MEDIA.archMassingModel,
  },
  {
    index: '02',
    title: 'Space Planning',
    summary:
      'Furniture clearances, circulation sightlines, kitchen ergonomics, and threshold sequences are blocked out across scaled floor plans.',
    visualMode: 'Zoning & Movement Study',
    image: GENERATED_MEDIA.architectureCourtyard,
  },
  {
    index: '03',
    title: 'Concept Development',
    summary:
      'Establishing the architectural mood — ceiling rhythm, primary volume contrasts, and natural material hierarchy.',
    visualMode: 'Spatial Volume Study',
    image: GENERATED_MEDIA.interiorTimberHall,
  },
  {
    index: '04',
    title: 'Material Selection',
    summary:
      'Physical stone, timber, plaster, metal, and textile samples are tested together under actual project daylight orientation.',
    visualMode: 'Tactile Material Board',
    image: GENERATED_MEDIA.interiorMaterialTriptych,
  },
  {
    index: '05',
    title: 'Lighting Development',
    summary:
      'Reflected ceiling plans coordinate recessed coves, wall-washing slots, stair tread lights, and warm task dimming circuits.',
    visualMode: 'Illumination Hierarchy',
    image: GENERATED_MEDIA.interiorSkylightGallery,
  },
  {
    index: '06',
    title: 'Furniture & Millwork Coordination',
    summary:
      'Custom cabinetry elevations, concealed door hardware, kitchen islands, and loose furniture scales are locked in.',
    visualMode: 'Joinery & Piece Layout',
    image: GENERATED_MEDIA.interiorCustomMillwork,
  },
  {
    index: '07',
    title: 'Technical Detailing',
    summary:
      '1:5 junction drawings resolve stone-to-wood shadow gaps, concealed curtain pockets, and skirting-free wall terminations.',
    visualMode: 'Construction Shop Drawings',
    image: GENERATED_MEDIA.matMarble,
  },
  {
    index: '08',
    title: 'Final Interior Execution',
    summary:
      'Site installation supervision, dry-lay stone sign-offs, fixture aiming, and final tactile styling before handover.',
    visualMode: 'Completed Spatial Handover',
    image: GENERATED_MEDIA.atriumInterior,
  },
];
