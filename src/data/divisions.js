/**
 * Structured content for Construction, Architecture, and Interior Design division pages.
 */

export const CONSTRUCTION_CONTENT = {
  title: 'Structure, Craft & Execution.',
  lead: 'Ground-up civil contracting, reinforced concrete and steel framing, waterproofing, and disciplined site supervision — engineered to build architectural intent without compromise.',
  heroImage:
    'https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?auto=format&fit=crop&w=1920&h=1080&q=85',
  heroAlt: 'Exposed concrete slab and timber structural framing at construction site',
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
      image:
        'https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      num: '02',
      title: 'RCC & Steel Structural Frame',
      deliverable: 'Columns, Post-Tensioned Slabs & Structural Steel Bays',
      qaGate: 'Rebar spacing inspection, cube crush testing (7/28-day), and laser plumb checks.',
      summary:
        'Precision formwork for architectural fair-face concrete, seismic shear cores, and long-span structural steel roof assemblies.',
      image:
        'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      num: '03',
      title: 'Building Envelope & Masonry',
      deliverable: 'AAC Blockwork, Glazing, Stone Cladding & Waterproofing',
      qaGate: '72-hour ponding tests on terraces/wet areas and facade air-water seal audits.',
      summary:
        'Thermal-break curtain glazing, ventilated stone rain-screens, and multi-coat crystalline waterproofing protecting the structural shell.',
      image:
        'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      num: '04',
      title: 'MEP & Interior Fit-Out',
      deliverable: 'Concealed HVAC, Plumbing, DALI Lighting & Custom Joinery',
      qaGate: 'Hydrostatic pressure tests, megger insulation checks, and millimeter joinery dry-fits.',
      summary:
        'Clash-free service routing coordinated through BIM before wall closure, followed by honed stone flooring and bespoke timber millwork.',
      image:
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      num: '05',
      title: 'Testing & Handover',
      deliverable: 'Commissioning, As-Built Drawings & Maintenance Manual',
      qaGate: '300-point snag-free walkthrough and full MEP load commissioning.',
      summary:
        'Complete architectural, structural, and MEP as-built documentation delivered alongside warranty schedules and post-handover support.',
      image:
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
  ],
  editorialPair: [
    {
      title: 'Structure & craftsmanship',
      tag: 'CONSTRUCTION STUDY',
      image:
        'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1400&h=1000&q=85',
      alt: 'Precision timber and concrete framing under natural daylight',
    },
    {
      title: 'Materials brought together',
      tag: 'DESIGN STUDY',
      image:
        'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&h=1000&q=85',
      alt: 'Limestone, teak cladding, and landscaped courtyard threshold',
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
    { src: '/assets/sys-150f-exterior.jpg', title: 'Exterior Cladding Assembly', location: 'Ahmedabad' },
    { src: '/assets/sys-cladding-38r.jpg', title: 'Ventilated Metal Rain-Screen', location: 'Rajkot' },
    { src: '/assets/sys-sun-louvre.jpg', title: 'Architectural Sun Louvres', location: 'Jaipur' },
    { src: '/assets/sys-modular-beam.jpg', title: 'Modular Structural Beam Grid', location: 'Pune' },
    { src: '/assets/sys-linear-rf.jpg', title: 'Linear Exterior Soffit Deck', location: 'Surat' },
    { src: '/assets/sys-multi-c.jpg', title: 'Multi-Panel Facade System', location: 'Vadodara' },
    { src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Laser Plumb Alignment', location: 'Mumbai' },
    { src: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Post-Tensioned Slab Pour', location: 'Vadodara' },
    { src: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Curtain Wall Mullion Fixing', location: 'Delhi NCR' },
    { src: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Site Excavation & Shoring', location: 'Mumbai' },
    { src: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1200&h=900&q=85', title: 'High-Grade RCC Core', location: 'Pune' },
    { src: 'https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Cantilevered Deck Shuttering', location: 'Goa' },
    { src: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&w=1200&h=900&q=85', title: 'MEP Conduit Coordination', location: 'Hyderabad' },
    { src: 'https://images.unsplash.com/photo-1574359411659-15573a27fd0c?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Steel Rebar Foundation Cage', location: 'Ahmedabad' },
    { src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Structural Steel Welding QA', location: 'Bengaluru' },
    { src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Tower Crane Material Hoist', location: 'Hyderabad' },
    { src: 'https://images.unsplash.com/photo-1521790797524-b2497295b8a0?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Resident Engineer Walkthrough', location: 'Jaipur' },
    { src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Geotechnical Survey & Datum', location: 'Udaipur' },
  ],
};

export const ARCHITECTURE_CONTENT = {
  title: 'Site, Proportion & Light.',
  lead: 'Climate-responsive residential villas, commercial landmarks, and masterplans shaped by daylight, natural ventilation, and honest structural expression.',
  heroImage:
    'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1920&h=1080&q=85',
  heroAlt: 'Contemporary architectural residence with cantilevered volumes and twilight pool reflection',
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
  philosophyImage:
    'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1400&h=1000&q=85',
  designPhases: [
    {
      num: '01',
      title: 'Site & Context Study',
      output: 'Topographic survey, sun-path & wind-rose diagram, zoning envelope',
      summary:
        'Mapping setbacks, soil conditions, neighbouring vistas, and micro-climate constraints to establish buildable potential.',
      image:
        'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      num: '02',
      title: 'Spatial Program & Zoning',
      output: 'Adjacency matrices, circulation diagrams & Vastu grid',
      summary:
        'Separating public hospitality zones from private family quarters while keeping service cores compact and efficient.',
      image:
        'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      num: '03',
      title: 'Massing & 3D Studies',
      output: 'Volumetric models, daylight simulation & shadow studies',
      summary:
        'Testing proportions, double-height volumes, and overhang depths in real-time 3D before committing to elevations.',
      image:
        'https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      num: '04',
      title: 'BIM & Working Drawings',
      output: 'Good-for-Construction (GFC) architectural, structural & MEP sets',
      summary:
        'Coordinating every beam drop, slab sleeve, and window sill across disciplines to prevent on-site clashes.',
      image:
        'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      num: '05',
      title: 'Material & Facade Detailing',
      output: '1:5 / 1:20 section details, stone joints & glazing schedules',
      summary:
        'Resolving drip edges, parapet copings, louver brackets, and thermal breaks so facades weather cleanly over decades.',
      image:
        'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&h=1000&q=85',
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
    { src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Minimalist White Stucco House', location: 'Goa' },
    { src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Timber Louvered Elevation', location: 'Jaipur' },
    { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Urban Mixed-Use Tower', location: 'Mumbai' },
    { src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Daylit Atrium Residence', location: 'Udaipur' },
    { src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Stepped Terrace Villa', location: 'Hyderabad' },
    { src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Double-Height Veranda', location: 'Ahmedabad' },
    { src: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Stone Plinth Courtyard', location: 'Rajkot' },
    { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Corporate Studio Campus', location: 'Bengaluru' },
    { src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Reflecting Pool Pavilion', location: 'Surat' },
    { src: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Limestone & Glass Bungalow', location: 'Vadodara' },
    { src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Cantilevered Roof Villa', location: 'Pune' },
    { src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Sunlit Garden Colonnade', location: 'New Delhi' },
    { src: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Pitched Gable Retreat', location: 'Lonavala' },
    { src: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Hillside Timber Residence', location: 'Shimla' },
    { src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Civic Facade Geometry', location: 'Chandigarh' },
    { src: 'https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Monolithic Concrete Stairwell', location: 'Mumbai' },
    { src: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Evening Courtyard Lantern', location: 'Ahmedabad' },
    { src: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Masterplan Street Edge', location: 'Gandhinagar' },
  ],
};

export const INTERIOR_CONTENT = {
  title: 'Materiality, Light & Craft.',
  lead: 'Tactile residential and hospitality interiors composed with natural stone, quarter-sawn timber, lime plaster, and layered 2700K architectural lighting.',
  heroImage:
    'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1920&h=1080&q=85',
  heroAlt: 'Warm evening interior with linear timber ceiling slats and concealed cove lighting',
  materials: [
    {
      id: 'travertine',
      name: 'Honed Roman Travertine',
      category: 'NATURAL STONE',
      finish: 'Open-pore matte honed, 18 mm slab',
      application: 'Feature walls, plinths, fireplace hearths & vanity monoliths',
      lighting: 'Grazed by 2700K linear wall-washers to reveal sedimentary veining.',
      image:
        'https://images.unsplash.com/photo-1616486701797-0f33f61038ec?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      id: 'teak',
      name: 'Quarter-Sawn Burma Teak',
      category: 'TIMBER & JOINERY',
      finish: 'Natural oil-rubbed, acoustic felt-backed slats',
      application: 'Coffered ceilings, concealed pivot doors & bespoke cabinetry',
      lighting: 'Recessed perimeter coves soften grain transitions across ceiling planes.',
      image:
        'https://images.unsplash.com/photo-1616593969747-4797dc75033e?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      id: 'plaster',
      name: 'Lime-Washed Mineral Plaster',
      category: 'WALL SURFACE',
      finish: 'Hand-troweled matte slaked lime',
      application: 'Arched portals, gallery corridors & double-height living volumes',
      lighting: 'Captures shifting daylight shadows without glare or synthetic sheen.',
      image:
        'https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
    {
      id: 'bronze',
      name: 'Brushed Bronze & Dark Steel',
      category: 'METALWORK',
      finish: 'Hand-patinated architectural brass & powder-coated aluminium',
      application: 'Slimline curtain mullions, stair balustrades & custom hardware',
      lighting: 'Creates crisp dark shadow reveals framing exterior landscape views.',
      image:
        'https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?auto=format&fit=crop&w=1600&h=1000&q=85',
    },
  ],
  editorialPair: [
    {
      title: 'Spatial continuity & light',
      tag: 'INTERIOR STUDY',
      image:
        'https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&w=1400&h=1000&q=85',
      alt: 'Sculptural arched plaster doorway and dark oak dining table in natural light',
    },
    {
      title: 'Bespoke millwork & acoustics',
      tag: 'CRAFT STUDY',
      image:
        'https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1400&h=1000&q=85',
      alt: 'Linear timber slat ceiling and concealed lighting in contemporary living room',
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
    { src: '/assets/sys-u-baffle.jpg', title: 'Acoustic Baffle Ceiling', location: 'Pune' },
    { src: '/assets/sys-open-cell.jpg', title: 'Architectural Ceiling Grid', location: 'Vadodara' },
    { src: '/assets/sys-linear-c.jpg', title: 'Linear Metal Ceiling', location: 'Ahmedabad' },
    { src: '/assets/sys-clipin-600.jpg', title: 'Flush Clip-In Ceiling', location: 'Mumbai' },
    { src: '/assets/sys-layin-tegular.jpg', title: 'Tegular Acoustic Grid', location: 'Bengaluru' },
    { src: '/assets/sys-access-flooring.jpg', title: 'Raised Studio Flooring', location: 'Hyderabad' },
    { src: '/assets/sys-fasttrak-cubicles.jpg', title: 'Modular Workplace Joinery', location: 'Delhi NCR' },
    { src: '/assets/sys-clipin-254.jpg', title: 'Perforated Acoustic Panels', location: 'Surat' },
    { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Double-Height Staircase', location: 'Hyderabad' },
    { src: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Lime Plaster Living Room', location: 'Goa' },
    { src: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Private Study Millwork', location: 'Delhi NCR' },
    { src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Honed Marble Bath Sanctuary', location: 'Mumbai' },
    { src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Sculptural Accent Seating', location: 'Jaipur' },
    { src: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Timber Slat Reception', location: 'Bengaluru' },
    { src: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Bespoke Kitchen Island', location: 'Ahmedabad' },
    { src: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Walnut Dining Pavilion', location: 'Udaipur' },
    { src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Master Suite Cove Lighting', location: 'Pune' },
    { src: 'https://images.unsplash.com/photo-1615875605825-5eb9bb5d52ac?auto=format&fit=crop&w=1200&h=900&q=85', title: 'Travertine Vanity Suite', location: 'Jaipur' },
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
