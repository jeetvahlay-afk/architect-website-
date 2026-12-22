import { GENERATED_MEDIA } from './siteConfig.js';

/**
 * Curated monograph study plates for RK Architect.
 * Replace with verified commissioned projects and photography upon final studio approval.
 */
export const PROJECTS_CATALOG = [
  {
    id: 'RKA-S01',
    slug: 'civic-concrete-office-block',
    title: 'Precast Commercial Block',
    category: 'Construction',
    typology: 'Commercial Structure',
    location: 'Urban Typology Study',
    status: 'Commercial Study',
    completionYear: null,
    year: '01',
    summary:
      'A five-level concrete and curtain-wall volume disciplined by repeating precast spandrel bands, vertical solar fins, and flush arrival glazing.',
    concept:
      'Engineered to demonstrate rhythmic facade modularity on a compact city plot. Deep structural spandrels mitigate afternoon heat gain while establishing a calm horizontal datum across every elevation.',
    narrative:
      'This typological case study examines how high-tolerance precast facade panels can resolve both solar shading and weatherproofing in a single repeating architectural assembly. Vertical fins calibrate low-angle glare while keeping structural edge slabs crisp.',
    planningApproach:
      'A consolidated service and circulation spine along the rear boundary preserves column-free daylight depth across the primary commercial plates, allowing repetitive formwork and repeatable curtain-wall mullion spacing.',
    designChallenges:
      'Coordinating continuous thermal breaks across deep concrete spandrel projections without introducing visible expansion-joint interruptions along the main street elevation.',
    structuralInfo: {
      system: 'Reinforced concrete shear core with repeating perimeter precast spandrel frames',
      lateralStrategy: 'Central circulation core paired with moment-connected perimeter mullions',
      envelopeAssembly: 'Unitized low-iron curtain wall recessed behind cast concrete solar fins',
    },
    disciplines: ['Construction Execution', 'Structural Facade'],
    materials: ['Precast concrete', 'Curtain-wall glazing', 'Vertical solar fins'],
    materialNotes: [
      {
        name: 'Precast Concrete',
        role: 'Primary Spandrel & Fin Module',
        finish: 'Off-form architectural grey matte seal',
      },
      {
        name: 'Curtain-Wall Glazing',
        role: 'Recessed Envelope Aperture',
        finish: 'Double-glazed low-iron neutral tint',
      },
      {
        name: 'Anodized Aluminium',
        role: 'Mullion & Drip Flashing',
        finish: 'Deep bronze-charcoal brushed finish',
      },
    ],
    imageSrc: GENERATED_MEDIA.civicConcrete,
    imageAlt: 'Five-story commercial facade with precast concrete spandrels and vertical solar louvres',
    gallery: [
      {
        src: GENERATED_MEDIA.civicConcrete,
        alt: 'Front elevation of commercial concrete and glass office structure',
        caption: 'Fig. 01 — Primary elevation demonstrating repeating precast spandrel rhythm.',
      },
      {
        src: GENERATED_MEDIA.constructionExecution,
        alt: 'Structural steel and concrete framing during construction execution',
        caption: 'Fig. 02 — Reference core-and-shell sequence showing slab edge discipline and frame erection.',
      },
      {
        src: GENERATED_MEDIA.constructionSteelFrame,
        alt: 'Exposed structural concrete columns and steel upper roof bays alongside tower crane',
        caption: 'Fig. 03 — Multi-bay structural frame study aligning column centers with facade modules.',
      },
      {
        src: GENERATED_MEDIA.studioModel,
        alt: 'Physical massing model resting on studio drafting desk',
        caption: 'Fig. 04 — Physical study massing verifying ground-level entry recession and parapet line.',
      },
    ],
    drawings: [
      {
        id: 'RKA-S01-D1',
        code: 'DWG-01',
        type: 'Diagrammatic Elevation',
        title: 'Repeating Spandrel & Fin Elevation Diagram',
        description:
          'Orthographic study mapping horizontal precast datum bands against recessed fenestration bays (unscaled schematic).',
        diagramKind: 'elevation-grid',
        isIllustrative: true,
      },
      {
        id: 'RKA-S01-D2',
        code: 'DWG-02',
        type: 'Diagrammatic Section',
        title: 'Spandrel Thermal Break & Mullion Section',
        description:
          'Facade section detailing how the projecting precast ledge shades lower glazing while isolating slab edges (unscaled schematic).',
        diagramKind: 'facade-section',
        isIllustrative: true,
      },
    ],
    developmentStages: [
      {
        step: '01',
        stage: 'Grid & Core Planning',
        detail: 'Establish structural bay rhythm aligned to repeating facade module increments.',
      },
      {
        step: '02',
        stage: 'Core & Slab Pour',
        detail: 'Advance central shear core ahead of perimeter cast-in-situ floor plates.',
      },
      {
        step: '03',
        stage: 'Precast Spandrel Hoisting',
        detail: 'Set pre-finished concrete spandrels and solar fins with leveled bearing shims.',
      },
      {
        step: '04',
        stage: 'Curtain-Wall Closure',
        detail: 'Seal recessed glazing units directly behind precast shade projections.',
      },
    ],
    specifications: [
      { label: 'Accession No.', value: 'RKA-S01' },
      { label: 'Primary System', value: 'Precast concrete & curtain wall' },
      { label: 'Discipline', value: 'Construction Execution' },
      { label: 'Archive Scope', value: 'Studio Case Study' },
    ],
    relatedServicePath: '/construction',
    isIllustrative: true,
    featuredOrder: 1,
  },
  {
    id: 'RKA-S02',
    slug: 'structural-frame-execution-study',
    title: 'Multi-Bay Structural Frame',
    category: 'Construction',
    typology: 'Core & Shell',
    location: 'Core & Shell Study',
    status: 'Structural Study',
    completionYear: null,
    year: '02',
    summary:
      'Reinforced concrete shear core coupled with upper-level structural steel framing, staged for clean crane logistics and predictable pour cycles.',
    concept:
      'Illustrates the engineering sequence linking substructure, lateral core stiffness, suspended slabs, and roof-level steel cantilevers prior to envelope enclosure.',
    narrative:
      'Rather than treating structural engineering as hidden scaffolding, this execution dossier documents the clean handover between cast-in-place lower concrete frames and lighter long-span steel roof members.',
    planningApproach:
      'Column alignment across all vertical levels transfers gravity loads directly into foundational pad footings while eliminating awkward transfer beams along the lower floors.',
    designChallenges:
      'Synchronizing tower crane hook time between heavy concrete bucket pours on lower decks and precision bolting of upper steel roof trusses.',
    structuralInfo: {
      system: 'Hybrid reinforced concrete frame supporting bolted upper steel roof girders',
      lateralStrategy: 'Cast-in-situ elevator and stair shear walls anchoring horizontal diaphragms',
      envelopeAssembly: 'Staged weather-tight enclosure following slab stripping and deflection checks',
    },
    disciplines: ['Construction Execution', 'Hybrid Structural Framing'],
    materials: ['Reinforced concrete', 'Structural steel'],
    materialNotes: [
      {
        name: 'Reinforced Concrete',
        role: 'Primary Columns, Slabs & Shear Core',
        finish: 'Controlled clean-formwork pour quality',
      },
      {
        name: 'Structural Steel',
        role: 'Long-Span Roof Framing',
        finish: 'Primer-coated I-section members',
      },
    ],
    imageSrc: GENERATED_MEDIA.constructionExecution,
    imageAlt: 'Multi-story reinforced concrete and structural steel frame under organized construction',
    gallery: [
      {
        src: GENERATED_MEDIA.constructionExecution,
        alt: 'Reinforced concrete columns and steel roof frame under construction',
        caption: 'Fig. 01 — Mid-construction sequence detailing floor plates and steel roof truss bays.',
      },
      {
        src: GENERATED_MEDIA.constructionSteelFrame,
        alt: 'Tower crane beside multi-level concrete column frame and steel upper structure',
        caption: 'Fig. 02 — Vertical crane reach synchronized with repeating concrete slab pours.',
      },
      {
        src: GENERATED_MEDIA.studioModel,
        alt: 'Physical architectural massing model on studio drafting table',
        caption: 'Fig. 03 — Scale massing model validating column spacing and vertical circulation cores.',
      },
    ],
    drawings: [
      {
        id: 'RKA-S02-D1',
        code: 'DWG-01',
        type: 'Structural Frame Study',
        title: 'Hybrid RC-to-Steel Bay Progression',
        description:
          'Structural axonometric mapping lower reinforced concrete columns transitioning into upper steel roof framing (unscaled schematic).',
        diagramKind: 'structural-bay',
        isIllustrative: true,
      },
    ],
    developmentStages: [
      {
        step: '01',
        stage: 'Substructure & Pad Footings',
        detail: 'Establish bearing pads, ground beams, and starter dowels aligned to structural grid.',
      },
      {
        step: '02',
        stage: 'Multi-Deck Concrete Casting',
        detail: 'Formwork erection, rebar inspection, and staged vertical slab progression.',
      },
      {
        step: '03',
        stage: 'Steel Roof Truss Erection',
        detail: 'Crane placement and torque verification of upper long-span steel girders.',
      },
    ],
    specifications: [
      { label: 'Accession No.', value: 'RKA-S02' },
      { label: 'Primary System', value: 'RC shear core with steel upper bays' },
      { label: 'Discipline', value: 'Construction Execution' },
      { label: 'Archive Scope', value: 'Studio Case Study' },
    ],
    relatedServicePath: '/construction',
    isIllustrative: true,
    featuredOrder: 2,
  },
  {
    id: 'RKA-S03',
    slug: 'monolithic-pavilion-study',
    title: 'Cantilevered Concrete Pavilion',
    category: 'Architecture',
    typology: 'Residential / Pavilion',
    location: 'Waterfront Typology Study',
    status: 'Concept Study',
    completionYear: null,
    year: '03',
    summary:
      'Board-formed concrete shell poised above a monolithic stone plinth, framed with full-height recessed glazing and a dark reflecting basin.',
    concept:
      'Conceived as an exercise in structural poise and horizontal compression. The single projecting roof plane shelters an uninterrupted living gallery while reflecting dusk light across the water edge.',
    narrative:
      'By lifting the living pavilion onto a calm masonry terrace and withdrawing window mullions deep into floor and ceiling pockets, interior warmth reads directly through the monolithic shell at twilight.',
    planningApproach:
      'A clear tripartite section separates heavy retaining walls and service cores at the rear from an open glazed gallery addressing the reflecting basin.',
    designChallenges:
      'Achieving crisp edge profiles along the cantilevered roof plane without sagging soffit lines or exposed drainage hardware.',
    structuralInfo: {
      system: 'Post-tensioned concrete roof slab anchored to rear masonry and shear wall spine',
      lateralStrategy: 'Continuous rear spine wall and concealed steel mullion knife-plates',
      envelopeAssembly: 'Floor-to-soffit recessed glazing panels with perimeter thermal channels',
    },
    disciplines: ['Architecture', 'Structural Engineering'],
    materials: ['Board-formed concrete', 'Low-iron glass', 'Natural stone plinth'],
    materialNotes: [
      {
        name: 'Board-Formed Concrete',
        role: 'Roof Plane & Spine Wall',
        finish: 'Timber-grain impression with natural matte sealer',
      },
      {
        name: 'Basalt & Dark Masonry',
        role: 'Reflecting Basin & Terrace Plinth',
        finish: 'Honed non-slip exterior stone finish',
      },
      {
        name: 'Fluted Warm Timber',
        role: 'Acoustic Interior Lining',
        finish: 'Matte oiled oak slat paneling',
      },
    ],
    imageSrc: GENERATED_MEDIA.heroFallback,
    imageAlt: 'Modern cantilevered board-formed concrete pavilion beside a reflecting pool',
    gallery: [
      {
        src: GENERATED_MEDIA.heroFallback,
        alt: 'Cantilevered board-formed concrete pavilion with illuminated interior glazing',
        caption: 'Fig. 01 — Primary elevation capturing deep concrete overhang and reflecting water plane.',
      },
      {
        src: GENERATED_MEDIA.projectTwilightMasonry,
        alt: 'Evening residence with glowing upper terrace, dark brick wall, concrete soffit and reflecting basin stepping stones',
        caption: 'Fig. 02 — Twilight arrival study pairing warm interior lantern glow with cantilevered deck and water stepping plinths.',
      },
      {
        src: GENERATED_MEDIA.architectureCourtyard,
        alt: 'Architectural concrete overhang framing a quiet landscaped courtyard',
        caption: 'Fig. 03 — Lateral perspective exploring threshold shadows along the plinth.',
      },
      {
        src: GENERATED_MEDIA.projectJoineryStone,
        alt: 'Minimalist interior combining fluted oak wall panels, dry-stack stone core and monolithic island',
        caption: 'Fig. 04 — Interior material continuation from external board-formed walls to warm timber joinery.',
      },
    ],
    drawings: [
      {
        id: 'RKA-S03-D1',
        code: 'DWG-01',
        type: 'Diagrammatic Plan',
        title: 'Pavilion Living Deck & Water Basin Plan',
        description:
          'Spatial organization diagram showing column-free glazing perimeter, rear core spine, and reflecting water edge (unscaled schematic).',
        diagramKind: 'pavilion-plan',
        isIllustrative: true,
      },
      {
        id: 'RKA-S03-D2',
        code: 'DWG-02',
        type: 'Diagrammatic Section',
        title: 'Cantilevered Roof Overhang & Plinth Section',
        description:
          'Longitudinal section examining deep solar overhang proportions over the water threshold (unscaled schematic).',
        diagramKind: 'cantilever-section',
        isIllustrative: true,
      },
    ],
    developmentStages: [
      {
        step: '01',
        stage: 'Plinth & Basin Excavation',
        detail: 'Cut and waterproof the stone terrace plinth and reflecting water basin.',
      },
      {
        step: '02',
        stage: 'Board-Formed Concrete Shell',
        detail: 'Erect timber-shuttered formwork to cast the spine wall and projecting roof slab.',
      },
      {
        step: '03',
        stage: 'Pocket Glazing & Millwork',
        detail: 'Recess full-height glass channels and fit interior timber acoustic linings.',
      },
    ],
    specifications: [
      { label: 'Accession No.', value: 'RKA-S03' },
      { label: 'Envelope', value: 'Board-formed concrete & low-iron glass' },
      { label: 'Discipline', value: 'Architecture' },
      { label: 'Archive Scope', value: 'Studio Case Study' },
    ],
    relatedServicePath: '/architecture',
    isIllustrative: true,
    featuredOrder: 3,
  },
  {
    id: 'RKA-S04',
    slug: 'courtyard-sandstone-residence',
    title: 'Courtyard Stone Residence',
    category: 'Architecture',
    typology: 'Private Residence',
    location: 'Private Dwelling Study',
    status: 'Residential Study',
    completionYear: null,
    year: '04',
    summary:
      'Interlocking stone and cast-concrete wings folded inward around a sheltered planted court, calibrated for cross-ventilation and shadow depth.',
    concept:
      'Replaces outward display with inward calm. Every living threshold opens onto the protected central garden, turning shifting daylight into the primary decorative medium.',
    narrative:
      'Designed around an introverted courtyard typology suited to intense solar climates. Solid perimeter stone walls shield private rooms from street noise while louvered pergolas filter zenithal sun across the planted core.',
    planningApproach:
      'Daytime living halls and private sleeping wings wrap three edges of the central garden so cross-breezes pass naturally through opposing operable openings.',
    designChallenges:
      'Balancing deep monsoon drainage around the planted courtyard floor with flush threshold detailing between exterior gravel terraces and interior stone slabs.',
    structuralInfo: {
      system: 'Load-bearing stone-clad concrete frame supporting slender steel courtyard pergolas',
      lateralStrategy: 'Orthogonal masonry wall wings interlocking around the central court',
    },
    disciplines: ['Architecture', 'Climate-Responsive Design'],
    materials: ['Natural stone', 'Cast concrete', 'Steel pergola'],
    materialNotes: [
      {
        name: 'Warm Sandstone',
        role: 'Primary Exterior & Courtyard Mass',
        finish: 'Split-face exterior with honed threshold copings',
      },
      {
        name: 'Cast Concrete',
        role: 'Lintels & Deep Terrace Projections',
        finish: 'Smooth trowel soffit',
      },
      {
        name: 'Slatted Blackened Steel',
        role: 'Solar Pergola Trellis',
        finish: 'Weather-resistant matte charcoal coating',
      },
    ],
    imageSrc: GENERATED_MEDIA.courtyardVilla,
    imageAlt: 'Contemporary stone and concrete residence framing a minimalist courtyard with an olive tree',
    gallery: [
      {
        src: GENERATED_MEDIA.courtyardVilla,
        alt: 'Interlocking stone courtyard residence in afternoon sunlight',
        caption: 'Fig. 01 — Internal courtyard perspective balancing solid mass with slatted shadow lines.',
      },
      {
        src: GENERATED_MEDIA.architectureCourtyard,
        alt: 'Concrete terrace overhang beside serene landscaped garden',
        caption: 'Fig. 02 — Shaded circulation cloister bordering the central garden.',
      },
      {
        src: GENERATED_MEDIA.projectTwilightMasonry,
        alt: 'Dusk residence view showing stone terrace stepping over dark water basin',
        caption: 'Fig. 03 — Evening threshold lighting emphasizing warm stone textures and water reflection.',
      },
    ],
    drawings: [
      {
        id: 'RKA-S04-D1',
        code: 'DWG-01',
        type: 'Diagrammatic Courtyard Plan',
        title: 'Inward Cloister & Cross-Ventilation Diagram',
        description:
          'Airflow diagram mapping prevailing cross-ventilation paths across the central planted court and perimeter stone wings (unscaled schematic).',
        diagramKind: 'courtyard-plan',
        isIllustrative: true,
      },
    ],
    specifications: [
      { label: 'Accession No.', value: 'RKA-S04' },
      { label: 'Primary Materials', value: 'Natural stone, cast concrete, steel' },
      { label: 'Discipline', value: 'Architecture' },
      { label: 'Archive Scope', value: 'Studio Case Study' },
    ],
    relatedServicePath: '/architecture',
    isIllustrative: true,
    featuredOrder: 4,
  },
  {
    id: 'RKA-S05',
    slug: 'travertine-atrium-fitout',
    title: 'Monolithic Atrium & Stair',
    category: 'Interior Design',
    typology: 'Lobby & Circulation',
    location: 'Circulation Volume Study',
    status: 'Interior Study',
    completionYear: null,
    year: '05',
    summary:
      'Double-height arrival hall pairing honed stone planes, rhythmic vertical timber baffles, and a sculptural cast stair under zenithal light.',
    concept:
      'Removes applied ornament in favor of spatial compression and release. Light washed across vertical stone joints directs circulation instinctively without signage clutter.',
    narrative:
      'This interior architecture dossier explores quiet tactile restraint: honed monolithic limestone walls meet precisely spaced timber joinery and hand-troweled mineral plaster around a central stair core.',
    planningApproach:
      'Vertical circulation acts as the spatial anchor of the arrival hall, drawing visitors from a compressed threshold into a tall top-lit volume.',
    designChallenges:
      'Aligning floor stone joint lines, timber slat spacing, and recessed ceiling shadow gaps along a single unified dimensional datum.',
    structuralInfo: {
      system: 'Sculptural folded steel/concrete stair stringer anchored to slab edge and concealed wall pocket',
      envelopeAssembly: 'Zenithal diffused skylight box washing light down the honed stone core',
    },
    disciplines: ['Interior Design', 'Architectural Millwork'],
    materials: ['Honed travertine', 'Raw oak slats', 'Cast concrete', 'Blackened steel'],
    materialNotes: [
      {
        name: 'Honed Travertine & Stone',
        role: 'Atrium Wall Cladding & Plinth',
        finish: 'Unfilled matte honed grain with tight shadow joints',
      },
      {
        name: 'Quarter-Sawn Oak',
        role: 'Vertical Wall Paneling & Ceiling Joists',
        finish: 'Clear raw matte protective oil',
      },
      {
        name: 'Monolithic Dark Stone',
        role: 'Integrated Kitchen & Island Mass',
        finish: 'Honed charcoal vein cut with shadow-gap base',
      },
    ],
    imageSrc: GENERATED_MEDIA.atriumInterior,
    imageAlt: 'Minimalist honed stone interior lobby with vertical slat wall and sculptural concrete staircase',
    gallery: [
      {
        src: GENERATED_MEDIA.atriumInterior,
        alt: 'Stone interior atrium illuminated by recessed skylight',
        caption: 'Fig. 01 — Zenithal daylight sculpting the double-height stair void and stone planes.',
      },
      {
        src: GENERATED_MEDIA.interiorTimberHall,
        alt: 'Double-height timber beam hall with exposed stone walls and continuous oak staircase balustrade',
        caption: 'Fig. 02 — Structural timber ceiling rhythm paired with stone masonry and concealed stair cabinetry.',
      },
      {
        src: GENERATED_MEDIA.projectJoineryStone,
        alt: 'Interior living kitchen joining fluted oak wall paneling, dry-stack stone column and dark stone island',
        caption: 'Fig. 03 — Close joinery study balancing fluted timber walls, board-formed concrete and monolithic stone.',
      },
      {
        src: GENERATED_MEDIA.interiorSculpturalStair,
        alt: 'Curved bronze and dark stone helical staircase beneath tall glazing',
        caption: 'Fig. 04 — Complementary stair study exploring indirect tread illumination and curved metal soffits.',
      },
    ],
    drawings: [
      {
        id: 'RKA-S05-D1',
        code: 'DWG-01',
        type: 'Interior Section Study',
        title: 'Zenithal Daylight & Stair Void Section',
        description:
          'Interior section tracing skylight grazing angles down honed stone walls and timber ceiling coffers (unscaled schematic).',
        diagramKind: 'interior-section',
        isIllustrative: true,
      },
    ],
    developmentStages: [
      {
        step: '01',
        stage: 'Datum & Joint Layout',
        detail: 'Establish master alignment grid governing floor tiles, timber slats, and ceiling reveals.',
      },
      {
        step: '02',
        stage: 'Primary Stair Carcass',
        detail: 'Install steel and concrete stair armature prior to stone and timber finishing.',
      },
      {
        step: '03',
        stage: 'Stone Cladding & Millwork',
        detail: 'Dry-lay natural stone blocks and install precision-milled oak paneling.',
      },
      {
        step: '04',
        stage: 'Skylight & Grazing Illumination',
        detail: 'Commission concealed linear grazing fixtures and tune natural daylight diffusers.',
      },
    ],
    specifications: [
      { label: 'Accession No.', value: 'RKA-S05' },
      { label: 'Interior Palette', value: 'Honed stone, raw oak, blackened steel' },
      { label: 'Discipline', value: 'Interior Design' },
      { label: 'Archive Scope', value: 'Studio Case Study' },
    ],
    relatedServicePath: '/interior-design',
    isIllustrative: true,
    featuredOrder: 5,
  },
  {
    id: 'RKA-S06',
    slug: 'physical-massing-coordination',
    title: 'Physical Massing Study',
    category: 'Construction',
    typology: 'Pre-Construction Study',
    location: 'Pre-Construction Archive',
    status: 'Massing Study',
    completionYear: null,
    year: '06',
    summary:
      'Hand-built plaster and basswood coordination model used to resolve courtyard sequences, structural cores, and phased build access before tendering.',
    concept:
      'Physical models catch spatial friction that flat drawings obscure. This pre-construction artifact aligns architects, engineers, and site managers around one unambiguous volumetric truth.',
    narrative:
      'Before releasing excavation and structural tender packages, working studio models test massing proportions, neighbouring shadow castings, and staging crane swing clearances in tactile physical form.',
    planningApproach:
      'Sectional removable floors let consultants inspect structural core continuity and subterranean retaining boundaries simultaneously.',
    disciplines: ['Pre-Construction Planning', 'Architecture'],
    materials: ['Plaster', 'Basswood'],
    materialNotes: [
      {
        name: 'Cast Plaster Base',
        role: 'Topographic Site Datum',
        finish: 'Uncoated chalk-matte plaster casting',
      },
      {
        name: 'Layered Basswood',
        role: 'Volumetric Massing Plates',
        finish: 'Precision-cut natural grain model plates',
      },
    ],
    imageSrc: GENERATED_MEDIA.studioModel,
    imageAlt: 'Physical scale architectural model crafted from plaster and basswood on studio table',
    gallery: [
      {
        src: GENERATED_MEDIA.studioModel,
        alt: 'Scale architectural model resting on studio drafting desk',
        caption: 'Fig. 01 — Volumetric study aligning primary shear core with surrounding slab bays.',
      },
      {
        src: GENERATED_MEDIA.architectureMasterplan,
        alt: 'Aerial masterplan site model study showing green spine and parcel volumes',
        caption: 'Fig. 02 — Contextual neighborhood study positioning building massing relative to open spines.',
      },
      {
        src: GENERATED_MEDIA.civicConcrete,
        alt: 'Finished five-story concrete facade study',
        caption: 'Fig. 03 — Envelope translation preserving the model’s horizontal floor-plate cadence.',
      },
    ],
    specifications: [
      { label: 'Accession No.', value: 'RKA-S06' },
      { label: 'Deliverable', value: 'Scale model & staging plan' },
      { label: 'Discipline', value: 'Pre-Construction Planning' },
      { label: 'Archive Scope', value: 'Studio Case Study' },
    ],
    relatedServicePath: '/construction',
    isIllustrative: true,
    featuredOrder: 6,
  },
];

export const PORTFOLIO_CATEGORY_SHOWCASE = [
  {
    name: 'Construction',
    route: '/construction',
    description: 'Substructure systems, hybrid concrete-and-steel framing, and envelope sequencing.',
    image: GENERATED_MEDIA.constructionExecution,
    imageAlt: 'Multi-bay reinforced concrete and structural steel frame under construction',
  },
  {
    name: 'Architecture',
    route: '/architecture',
    description: 'Site-responsive massing, daylight courtyards, cantilevers, and masterplanning.',
    image: GENERATED_MEDIA.courtyardVilla,
    imageAlt: 'Stone and concrete courtyard residence in afternoon sunlight',
  },
  {
    name: 'Interior Design',
    route: '/interior-design',
    description: 'Honed travertine, vertical oak joinery, sculptural stairs, and zenithal light.',
    image: GENERATED_MEDIA.atriumInterior,
    imageAlt: 'Double-height travertine atrium with fluted oak wall and concrete stair',
  },
];

export const ASYMMETRIC_GRID_SLOTS = [
  { wrapperClass: 'lg:col-span-7', aspectClass: 'aspect-[16/10]' },
  { wrapperClass: 'lg:col-span-5', aspectClass: 'aspect-[4/5]' },
  { wrapperClass: 'lg:col-span-4 lg:pt-8', aspectClass: 'aspect-square' },
  { wrapperClass: 'lg:col-span-8', aspectClass: 'aspect-[16/9]' },
  { wrapperClass: 'lg:col-span-6', aspectClass: 'aspect-[4/3]' },
  { wrapperClass: 'lg:col-span-6 lg:pt-14', aspectClass: 'aspect-[4/3]' },
];
