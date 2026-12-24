/**
 * Structured content for Construction, Architecture, and Interior Design division pages.
 */

export const CONSTRUCTION_CONTENT = {
  title: 'Structure, Craft & Execution.',
  lead: 'Ground-up civil contracting, reinforced concrete and steel framing, waterproofing, and disciplined site supervision — engineered to build architectural intent without compromise.',
  heroImage: '/assets/justdial/jd-03.jpg',
  heroAlt: 'Residential row-house street perspective built by JP Build Tech',
  metrics: [
    { label: 'Concrete Grade', value: 'M35 – M50' },
    { label: 'Formwork Tolerance', value: '±3 mm' },
    { label: 'Seismic Compliance', value: 'IS 456 / 13920' },
    { label: 'Delivery Model', value: 'Single-Point QA' },
  ],
  stages: [
    {
      num: '01',
      title: 'Foundation & Excavation',
      deliverable: 'Soil Investigation, Shoring, Raft & Pile Footings',
      qaGate: 'Plate-load bearing verification & anti-termite chemical barrier sign-off.',
      summary:
        'Controlled earthwork, dewatering, PCC blinding, and high-grade reinforced footings calibrated to geotechnical reports and groundwater tables.',
      image: '/assets/justdial/jd-19.jpg',
    },
    {
      num: '02',
      title: 'RCC & Steel Structural Frame',
      deliverable: 'Columns, Post-Tensioned Slabs & Structural Steel Bays',
      qaGate: 'Rebar spacing inspection, cube crush testing (7/28-day), and laser plumb checks.',
      summary:
        'Precision formwork for architectural fair-face concrete, seismic shear cores, and long-span structural steel roof assemblies.',
      image: '/assets/justdial/jd-18.jpg',
    },
    {
      num: '03',
      title: 'Building Envelope & Masonry',
      deliverable: 'AAC Blockwork, Glazing, Stone Cladding & Waterproofing',
      qaGate: '72-hour ponding tests on terraces/wet areas and facade air-water seal audits.',
      summary:
        'Thermal-break curtain glazing, ventilated stone rain-screens, and multi-coat crystalline waterproofing protecting the structural shell.',
      image: '/assets/justdial/jd-21.jpg',
    },
    {
      num: '04',
      title: 'MEP & Interior Fit-Out',
      deliverable: 'Concealed HVAC, Plumbing, DALI Lighting & Custom Joinery',
      qaGate: 'Hydrostatic pressure tests, megger insulation checks, and millimeter joinery dry-fits.',
      summary:
        'Clash-free service routing coordinated through BIM before wall closure, followed by honed stone flooring and bespoke timber millwork.',
      image: '/assets/justdial/jd-13.jpg',
    },
    {
      num: '05',
      title: 'Testing & Handover',
      deliverable: 'Commissioning, As-Built Drawings & Maintenance Manual',
      qaGate: '300-point snag-free walkthrough and full MEP load commissioning.',
      summary:
        'Complete architectural, structural, and MEP as-built documentation delivered alongside warranty schedules and post-handover support.',
      image: '/assets/justdial/jd-04.jpg',
    },
  ],
  editorialPair: [
    {
      title: 'Structure & craftsmanship',
      tag: 'CONSTRUCTION STUDY',
      image: '/assets/justdial/jd-44.jpg',
      alt: 'Aerial view of modern residence with curved framing and rooftop pergola',
    },
    {
      title: 'Materials brought together',
      tag: 'DESIGN STUDY',
      image: '/assets/justdial/jd-41.jpg',
      alt: 'Curved architectural fins, wood-slat facade, and rooftop greenery',
    },
  ],
  systems: [
    {
      title: 'Reinforced Concrete & Fair-Face',
      detail: 'Board-formed and architectural-grade RCC pours with tight tie-rod grids and zero plaster masking.',
    },
    {
      title: 'Hybrid Structural Steel',
      detail: 'Fabricated I-beam cantilevers and portal frames enabling column-free pavilions and deep overhangs.',
    },
    {
      title: 'Waterproofing & Thermal Envelope',
      detail: 'Crystalline admixtures, elastomeric terrace membranes, and double-glazed low-E facade assemblies.',
    },
    {
      title: 'Site QA & Schedule Control',
      detail: 'Milestone BOQ tracking, material batch certification, and daily resident engineer supervision.',
    },
  ],
  gallery: [
    { src: '/assets/justdial/jd-01.jpg', title: 'Exterior Cladding Assembly', location: 'Anand' },
    { src: '/assets/justdial/jd-02.jpg', title: 'Courtyard Villa Civil Shell', location: 'Anand' },
    { src: '/assets/justdial/jd-03.jpg', title: 'Row-House Street Elevation', location: 'Anand' },
    { src: '/assets/justdial/jd-04.jpg', title: 'Vandan Twin Structural Frame', location: 'Anand' },
    { src: '/assets/justdial/jd-07.jpg', title: 'Linear Exterior Soffit Deck', location: 'Surat' },
    { src: '/assets/justdial/jd-08.jpg', title: 'Multi-Panel Facade System', location: 'Vadodara' },
    { src: '/assets/justdial/jd-09.jpg', title: 'Brick & Stone Cladding Build', location: 'Anand' },
    { src: '/assets/justdial/jd-10.jpg', title: 'Cantilevered Slab Pour', location: 'Vadodara' },
    { src: '/assets/justdial/jd-11.jpg', title: 'Glazed Balcony Balustrade', location: 'Nadiad' },
    { src: '/assets/justdial/jd-12.jpg', title: 'Vertical Stone Facade Core', location: 'Ahmedabad' },
    { src: '/assets/justdial/jd-13.jpg', title: 'Narayan Vandan Commercial Build', location: 'Anand' },
    { src: '/assets/justdial/jd-15.jpg', title: 'Two-Story Duplex Framing', location: 'Anand' },
    { src: '/assets/justdial/jd-16.jpg', title: 'Corner Bungalow Masonry', location: 'Vadodara' },
    { src: '/assets/justdial/jd-17.jpg', title: 'Mixed-Use Structural Core', location: 'Anand' },
    { src: '/assets/justdial/jd-18.jpg', title: 'Township Road & Civil Works', location: 'Anand' },
    { src: '/assets/justdial/jd-19.jpg', title: 'Tower Crane Material Hoist', location: 'Hyderabad' },
    { src: '/assets/justdial/jd-21.jpg', title: 'Row-House Lane Execution', location: 'Anand' },
    { src: '/assets/justdial/jd-22.jpg', title: 'Terracotta Jali Facade Build', location: 'Anand' },
  ],
};

export const ARCHITECTURE_CONTENT = {
  title: 'Site, Proportion & Light.',
  lead: 'Climate-responsive residential villas, commercial landmarks, and masterplans shaped by daylight, natural ventilation, and honest structural expression.',
  heroImage: '/assets/justdial/jd-12.jpg',
  heroAlt: 'Modern multi-story residence with vertical stone cladding and rooftop pergola',
  philosophy: [
    {
      num: '01',
      title: 'Contextual Massing & Orientation',
      detail: 'Every building responds first to solar path, prevailing winds, street edges, and Vastu alignment before form is drawn.',
    },
    {
      num: '02',
      title: 'Passive Climate Logic',
      detail: 'Deep cantilevers, ventilated courtyards, and operable timber screens cut solar heat gain while flooding interiors with indirect daylight.',
    },
    {
      num: '03',
      title: 'Structural Honesty',
      detail: 'Columns, slabs, and spans are organized on clear modular grids so architecture and engineering reinforce each other.',
    },
    {
      num: '04',
      title: 'Seamless Indoor–Outdoor Flow',
      detail: 'Pocketed glazing, shaded verandas, and water courts dissolve the threshold between built volume and landscape.',
    },
  ],
  philosophyImage: '/assets/justdial/jd-36.jpg',
  designPhases: [
    {
      num: '01',
      title: 'Site & Context Study',
      output: 'Topographic survey, sun-path & wind-rose diagram, zoning envelope',
      summary:
        'Mapping setbacks, soil conditions, neighbouring vistas, and micro-climate constraints to establish buildable potential.',
      image: '/assets/justdial/jd-14.jpg',
    },
    {
      num: '02',
      title: 'Spatial Program & Zoning',
      output: 'Adjacency matrices, circulation diagrams & Vastu grid',
      summary:
        'Separating public hospitality zones from private family quarters while keeping service cores compact and efficient.',
      image: '/assets/justdial/jd-02.jpg',
    },
    {
      num: '03',
      title: 'Massing & 3D Studies',
      output: 'Volumetric models, daylight simulation & shadow studies',
      summary:
        'Testing proportions, double-height volumes, and overhang depths in real-time 3D before committing to elevations.',
      image: '/assets/justdial/jd-10.jpg',
    },
    {
      num: '04',
      title: 'BIM & Working Drawings',
      output: 'Good-for-Construction (GFC) architectural, structural & MEP sets',
      summary:
        'Coordinating every beam drop, slab sleeve, and window sill across disciplines to prevent on-site clashes.',
      image: '/assets/justdial/jd-23.jpg',
    },
    {
      num: '05',
      title: 'Material & Facade Detailing',
      output: '1:5 / 1:20 section details, stone joints & glazing schedules',
      summary:
        'Resolving drip edges, parapet copings, louver brackets, and thermal breaks so facades weather cleanly over decades.',
      image: '/assets/justdial/jd-36.jpg',
    },
  ],
  typologies: [
    {
      title: 'Private Residences & Villas',
      detail: 'Bespoke courtyard homes, farmhouses, and urban bungalows tailored around family rituals and climate.',
    },
    {
      title: 'Commercial & Workplaces',
      detail: 'Column-free office buildings, studio headquarters, and retail flagships with high daylight autonomy.',
    },
    {
      title: 'Hospitality & Cultural',
      detail: 'Boutique retreats, galleries, and experiential pavilions anchored in local stone and timber craft.',
    },
    {
      title: 'Masterplanning',
      detail: 'Phased residential enclaves and institutional campuses balancing vehicular calm with shaded pedestrian spines.',
    },
  ],
  gallery: [
    { src: '/assets/justdial/jd-07.jpg', title: 'Contemporary Duplex Elevation', location: 'Anand' },
    { src: '/assets/justdial/jd-22.jpg', title: 'Terracotta Jali Facade', location: 'Anand' },
    { src: '/assets/justdial/jd-23.jpg', title: 'Semi-Detached Villa Pair', location: 'Vadodara' },
    { src: '/assets/justdial/jd-24.jpg', title: 'The Courtyard Villa', location: 'Anand' },
    { src: '/assets/justdial/jd-31.jpg', title: 'Gazebo Garden Bungalow', location: 'Anand' },
    { src: '/assets/justdial/jd-41.jpg', title: 'Curved Fin Residence', location: 'Vadodara' },
    { src: '/assets/justdial/jd-44.jpg', title: 'Rooftop Pergola Villa', location: 'Anand' },
    { src: '/assets/justdial/jd-01.jpg', title: 'Grey & White Duplex', location: 'Anand' },
    { src: '/assets/justdial/jd-03.jpg', title: 'Row-House Streetscape', location: 'Anand' },
    { src: '/assets/justdial/jd-04.jpg', title: 'Vandan Twin Bungalows', location: 'Anand' },
    { src: '/assets/justdial/jd-08.jpg', title: 'Vertical Glazing Residence', location: 'Surat' },
    { src: '/assets/justdial/jd-09.jpg', title: 'Brick-Clad Courtyard Home', location: 'Vadodara' },
    { src: '/assets/justdial/jd-10.jpg', title: 'Cantilevered Corner House', location: 'Nadiad' },
    { src: '/assets/justdial/jd-11.jpg', title: 'Wood-Soffit Villa Elevation', location: 'Anand' },
    { src: '/assets/justdial/jd-12.jpg', title: 'Twilight Glass Villa', location: 'Surat' },
    { src: '/assets/justdial/jd-15.jpg', title: 'Timber Accent Bungalow', location: 'Ahmedabad' },
    { src: '/assets/justdial/jd-16.jpg', title: 'Wrap-Around Balcony Home', location: 'Anand' },
    { src: '/assets/justdial/jd-17.jpg', title: 'Monolith Commercial Hub', location: 'Surat' },
  ],
};

export const INTERIOR_CONTENT = {
  title: 'Materiality, Light & Craft.',
  lead: 'Tactile residential and hospitality interiors composed with natural stone, quarter-sawn timber, lime plaster, and layered 2700K architectural lighting.',
  heroImage: '/assets/justdial/jd-37.jpg',
  heroAlt: 'Recessed coffered false ceiling with dark wood trim and ambient bedroom lighting',
  materials: [
    {
      id: 'travertine',
      name: 'Honed Roman Travertine',
      category: 'NATURAL STONE',
      finish: 'Open-pore matte honed, 18 mm slab',
      application: 'Feature walls, plinths, fireplace hearths & vanity monoliths',
      lighting: 'Grazed by 2700K linear wall-washers to reveal sedimentary veining.',
      image: '/assets/justdial/jd-25.jpg',
    },
    {
      id: 'teak',
      name: 'Quarter-Sawn Burma Teak',
      category: 'TIMBER & JOINERY',
      finish: 'Natural oil-rubbed, acoustic felt-backed slats',
      application: 'Coffered ceilings, concealed pivot doors & bespoke cabinetry',
      lighting: 'Recessed perimeter coves soften grain transitions across ceiling planes.',
      image: '/assets/justdial/jd-29.jpg',
    },
    {
      id: 'plaster',
      name: 'Lime-Washed Mineral Plaster',
      category: 'WALL SURFACE',
      finish: 'Hand-troweled matte slaked lime',
      application: 'Arched portals, gallery corridors & double-height living volumes',
      lighting: 'Captures shifting daylight shadows without glare or synthetic sheen.',
      image: '/assets/justdial/jd-32.jpg',
    },
    {
      id: 'bronze',
      name: 'Brushed Bronze & Dark Steel',
      category: 'METALWORK',
      finish: 'Hand-patinated architectural brass & powder-coated aluminium',
      application: 'Slimline curtain mullions, stair balustrades & custom hardware',
      lighting: 'Creates crisp dark shadow reveals framing exterior landscape views.',
      image: '/assets/justdial/jd-27.jpg',
    },
  ],
  editorialPair: [
    {
      title: 'Spatial continuity & light',
      tag: 'INTERIOR STUDY',
      image: '/assets/justdial/jd-26.jpg',
      alt: 'Bedroom sitting corner with accent armchairs and abstract diptych art',
    },
    {
      title: 'Bespoke millwork & acoustics',
      tag: 'CRAFT STUDY',
      image: '/assets/justdial/jd-28.jpg',
      alt: 'Modern bedroom with tall tufted headboard, pendant lights, and marble-look floor',
    },
  ],
  environments: [
    {
      title: 'Living Pavilions',
      detail: 'Double-height gathering rooms anchored by stone hearths, acoustic timber ceilings, and unobstructed garden glazing.',
    },
    {
      title: 'Culinary & Dining',
      detail: 'Monolithic stone islands, pocket-door sculleries, and integrated appliance walls detailed to millimeter tolerances.',
    },
    {
      title: 'Private Suites',
      detail: 'Quiet sleeping sanctuaries with walk-in timber dressing rooms, spa-grade stone wet areas, and blackout cove pockets.',
    },
    {
      title: 'Lighting & Acoustics',
      detail: 'DALI 2700K–3000K scene programming, glare-free deep-recessed downlights, and NRC 0.85 acoustic slat treatments.',
    },
  ],
  gallery: [
    { src: '/assets/justdial/jd-30.jpg', title: 'Wood-Paneled Media Suite', location: 'Anand' },
    { src: '/assets/justdial/jd-34.jpg', title: 'Channel-Tufted Master Suite', location: 'Anand' },
    { src: '/assets/justdial/jd-38.jpg', title: 'Textured Headboard Wall', location: 'Vadodara' },
    { src: '/assets/justdial/jd-39.jpg', title: 'Wood-Trimmed Ceiling & Study', location: 'Surat' },
    { src: '/assets/justdial/jd-40.jpg', title: 'Fluted Timber Bedroom Joinery', location: 'Nadiad' },
    { src: '/assets/justdial/jd-45.jpg', title: 'Vertical Timber & Corner Suite', location: 'Anand' },
    { src: '/assets/justdial/jd-05.jpg', title: 'Furnished Living Pavilion', location: 'Anand' },
    { src: '/assets/justdial/jd-06.jpg', title: 'Dining & Timber Ceiling', location: 'Anand' },
    { src: '/assets/justdial/jd-20.jpg', title: 'Sage Fluted Bedroom Suite', location: 'Anand' },
    { src: '/assets/justdial/jd-25.jpg', title: 'Travertine Living Suite', location: 'Anand' },
    { src: '/assets/justdial/jd-26.jpg', title: 'Bedroom Sitting Alcove', location: 'Vadodara' },
    { src: '/assets/justdial/jd-27.jpg', title: 'Open Living & Breakfast Bar', location: 'Anand' },
    { src: '/assets/justdial/jd-28.jpg', title: 'Tufted Headboard Sanctuary', location: 'Surat' },
    { src: '/assets/justdial/jd-29.jpg', title: 'Warm Wood-Slat Bedroom', location: 'Anand' },
    { src: '/assets/justdial/jd-32.jpg', title: 'Arched Living Room Moldings', location: 'Ahmedabad' },
    { src: '/assets/justdial/jd-33.jpg', title: 'Glass Partition Living Suite', location: 'Anand' },
    { src: '/assets/justdial/jd-35.jpg', title: 'Open-Plan Kitchen & Lounge', location: 'Vadodara' },
    { src: '/assets/justdial/jd-42.jpg', title: 'Marble Lounge & Seating', location: 'Ahmedabad' },
  ],
};


const PROJECT_SLUG_BY_TITLE = {
  'The Courtyard Villa': 'the-courtyard-villa',
  'Twilight Glass Villa': 'twilight-glass-villa',
  'Monolith Commercial Hub': 'monolith-commercial-hub',
  'Travertine Living Suite': 'travertine-living-suite',
  'Fluted Stone Gallery': 'fluted-stone-gallery',
};

const DIVISION_MAP = {
  construction: { label: 'Construction', items: CONSTRUCTION_CONTENT.gallery },
  architecture: { label: 'Architecture', items: ARCHITECTURE_CONTENT.gallery },
  'interior-design': { label: 'Interior Design', items: INTERIOR_CONTENT.gallery },
};

export function toStudySlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getGalleryStudyHref(divisionSlug, item) {
  const projectSlug = PROJECT_SLUG_BY_TITLE[item.title];
  if (projectSlug) return `/projects/${projectSlug}`;
  return `/studies/${divisionSlug}/${toStudySlug(item.title)}`;
}

export function findDivisionStudy(divisionSlug, studySlug) {
  const entry = DIVISION_MAP[divisionSlug];
  if (!entry) return null;
  const item = entry.items.find((g) => toStudySlug(g.title) === studySlug);
  if (!item) return null;
  return {
    divisionSlug,
    divisionLabel: entry.label,
    item,
    related: entry.items.filter((g) => toStudySlug(g.title) !== studySlug).slice(0, 3),
  };
}
