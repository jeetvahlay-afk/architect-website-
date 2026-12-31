/**
 * Structured content for Construction, Architecture, and Interior Design division pages.
 * Every image is strictly unique across the website and categorized accurately:
 * - Construction: site execution, RCC/steel structural work & construction progress
 * - Architecture: architectural elevations & exterior renders
 * - Interior Design: indoor living, dining, bedroom & material craft spaces
 */

export const CONSTRUCTION_CONTENT = {
  title: 'Structure, Craft & Execution.',
  lead: 'Ground-up civil contracting, reinforced concrete and steel framing, waterproofing, and disciplined site supervision — engineered to build architectural intent without compromise.',
  heroImage: '/assets/construction-hero-villa.jpg',
  heroAlt: 'Contemporary luxury villa exterior during final plastering, travertine cladding, and cedar soffit finishing',
  metrics: [
    { label: 'Concrete Grade', value: 'M35 – M50' },
    { label: 'Formwork Tolerance', value: '±3 mm' },
    { label: 'Seismic Compliance', value: 'IS 456 / 13920' },
    { label: 'Delivery Model', value: 'Single-Point QA' },
  ],
  stages: [
    {
      num: '01',
      title: 'Site Survey & Foundation Prep',
      deliverable: 'Soil Investigation, Total-Station Layout & PCC Blinding',
      qaGate: 'Plate-load bearing verification & anti-termite chemical barrier sign-off.',
      summary:
        'Controlled earthwork, total-station boundary marking, PCC blinding pads, and anti-termite treatment calibrated to geotechnical reports.',
      image: '/assets/construction-site-prep.jpg',
    },
    {
      num: '02',
      title: 'Precision Masonry & Slab Screed',
      deliverable: 'AAC Blockwork, Laser-Leveled Floor Screeds & Window Framing',
      qaGate: 'Plumb alignment verification, mortar joint checks, and laser floor-level audits.',
      summary:
        'Clean, thermally insulated AAC blockwork partitions, laser-leveled concrete floor screeds, and precision-framed facade openings.',
      image: '/assets/construction-masonry-screed.jpg',
    },
    {
      num: '03',
      title: 'Building Envelope & Masonry',
      deliverable: 'AAC Blockwork, Glazing, Stone Cladding & Waterproofing',
      qaGate: '72-hour ponding tests on terraces/wet areas and facade air-water seal audits.',
      summary:
        'Thermal-break curtain glazing, ventilated stone rain-screens, and multi-coat crystalline waterproofing protecting the structural shell.',
      image: '/assets/construction-envelope-masonry.webp',
    },
    {
      num: '04',
      title: 'MEP & Interior Fit-Out',
      deliverable: 'Concealed HVAC, Plumbing, DALI Lighting & Custom Joinery',
      qaGate: 'Hydrostatic pressure tests, megger insulation checks, and millimeter joinery dry-fits.',
      summary:
        'Clash-free service routing coordinated through BIM before wall closure, followed by honed stone flooring and bespoke timber millwork.',
      image:
        '/assets/ext/photo-1497366811353-6870744d04b2.webp',
    },
    {
      num: '05',
      title: 'Testing & Handover',
      deliverable: 'Commissioning, As-Built Drawings & Maintenance Manual',
      qaGate: '300-point snag-free walkthrough and full MEP load commissioning.',
      summary:
        'Complete architectural, renovation, and MEP as-built documentation delivered alongside warranty schedules and post-handover support.',
      image:
        '/assets/ext/photo-1497366754035-f200968a6e72.webp',
    },
  ],
  editorialPair: [
    {
      title: 'Mineral plaster & stone craft',
      tag: 'SURFACE FINISH',
      image: '/assets/construction-lime-plaster.jpg',
      alt: 'Artisan troweling smooth mineral lime plaster beside honed travertine stone accents',
    },
    {
      title: 'Teak ceiling & linear joinery',
      tag: 'SITE CRAFT',
      image: '/assets/construction-teak-ceiling.jpg',
      alt: 'Site carpenter fitting quarter-sawn teak ceiling paneling and recessed linear lighting channels',
    },
  ],
  systems: [
    {
      title: 'Residential',
      detail: 'Bespoke courtyard villas, urban bungalows, and private homes built with disciplined site craft.',
    },
    {
      title: 'Commercial',
      detail: 'Contemporary offices, showrooms, and mixed-use buildings engineered for schedule and longevity.',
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
    {
      src: '/assets/construction-facade-cladding.jpg',
      title: 'Travertine Stone & Facade Cladding',
      location: 'Exterior Finishing',
    },
    {
      src: '/assets/construction-roof-waterproofing.jpg',
      title: 'Crystalline Terrace Waterproofing',
      location: 'Roofing & Screed',
    },
    {
      src: '/assets/construction-glazing-install.jpg',
      title: 'Thermal-Break Glazing Installation',
      location: 'Facade Fenestration',
    },
    {
      src: '/assets/construction-stone-flooring.jpg',
      title: 'Laser-Leveled Travertine Flooring',
      location: 'Stone Craft',
    },
    {
      src: '/assets/ext/photo-1517581177682-a085bb7ffb15.webp',
      title: 'Renovation Opening & Masonry Prep',
      location: 'Site Demolition',
    },
    {
      src: '/assets/ext/photo-1565008447742-97f6f38c985c.webp',
      title: 'Multi-Storey Facade & Safety Netting',
      location: 'Exterior Build',
    },
  ],
};

export const ARCHITECTURE_CONTENT = {
  title: 'Site, Proportion & Light.',
  lead: 'Climate-responsive residential villas, commercial landmarks, and masterplans shaped by daylight, natural ventilation, and honest structural expression.',
  heroImage:
    '/assets/ext/photo-1494526585095-c41746248156.webp',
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
      title: 'Renovation Honesty',
      detail: 'Columns, slabs, and spans are organized on clear modular grids so architecture and engineering reinforce each other.',
    },
    {
      num: '04',
      title: 'Seamless Indoor–Outdoor Flow',
      detail: 'Pocketed glazing, shaded verandas, and water courts dissolve the threshold between built volume and landscape.',
    },
  ],
  philosophyImage: '/assets/about-turnkey-handover.jpg',
  designPhases: [
    {
      num: '01',
      title: 'Structure',
      output: 'Foundation conditions, RCC frameworks & load distribution',
      summary:
        'Renovation planning considering Indian construction practices, foundation conditions, RCC frameworks, load distribution, column placement, and long-term building stability.',
      image: '/assets/arch-phase-01-site.webp',
    },
    {
      num: '02',
      title: 'Landscape',
      output: 'Native Indian plants, courtyards & shaded pathways',
      summary:
        'Designing outdoor spaces around the natural surroundings, incorporating native Indian plants, courtyards, shaded pathways, traditional gardens, and climate-responsive greenery.',
      image: '/assets/arch-phase-02-zoning.webp',
    },
    {
      num: '03',
      title: 'Vastu',
      output: 'Directional alignment, natural light & ventilation',
      summary:
        'Integrating Vastu Shastra principles into spatial planning, considering directions, room placement, natural light, ventilation, and balanced movement throughout the building.',
      image: '/assets/arch-phase-03-massing.webp',
    },
    {
      num: '04',
      title: 'Sustainability',
      output: 'Passive cooling, rainwater harvesting & solar energy',
      summary:
        'Creating climate-responsive spaces through passive cooling, cross ventilation, rainwater harvesting, solar energy, locally sourced materials, and energy-efficient planning.',
      image: '/assets/arch-phase-04-bim.webp',
    },
    {
      num: '05',
      title: 'Materials',
      output: 'Local stone, natural wood, brick & contemporary finishes',
      summary:
        'Selecting materials suited to Indian climates and architectural character, combining locally available stone, natural wood, brick, traditional finishes, and contemporary construction materials.',
      image: '/assets/arch-phase-05-facade.webp',
    },
  ],
  typologies: [
    {
      title: 'Residential',
      detail: 'Bespoke courtyard homes, farmhouses, and urban bungalows tailored around family rituals and climate.',
    },
    {
      title: 'Commercial',
      detail: 'Office buildings, studio headquarters, and retail flagships with high daylight autonomy.',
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
    {
      src: '/assets/justdial/jd-04.webp',
      title: 'Keshav Vandan Row Houses',
      location: 'Anand, Gujarat',
      desc: 'Twin two-story row-house elevation located between Ganesh Chowkdi and Vaghasi in Anand, pairing covered carports and brown-framed balconies.',
    },
    {
      src: '/assets/justdial/jd-08.webp',
      title: 'Narrow-Plot Angled Glazing House',
      location: 'Anand, Gujarat',
      desc: 'Compact urban elevation defined by tall vertical curtain glazing, angled concrete framing, and warm timber entry cladding.',
    },
    {
      src: '/assets/justdial/jd-09.webp',
      title: 'Brick & Stone Garden Bungalow',
      location: 'Anand, Gujarat',
      desc: 'Two-story residential elevation combining exposed brick upper masonry, stone tile cladding, hanging balcony planters, and a steel gate.',
    },
    {
      src: '/assets/justdial/jd-10.webp',
      title: 'Cantilevered Corner Bungalow',
      location: 'Anand, Gujarat',
      desc: 'Multi-level white-and-grey residence featuring corner glass bays, brick wall accents, and cantilevered porch slabs.',
    },
    {
      src: '/assets/justdial/jd-11.webp',
      title: 'Timber-Soffit Balcony Residence',
      location: 'Anand, Gujarat',
      desc: 'Modern white residential facade highlighted by warm wood-soffit roof overhangs, glass balcony rails, and a stone-clad entrance pier.',
    },
    {
      src: '/assets/justdial/jd-17.webp',
      title: 'Ganesh Square Commercial',
      location: 'Anand, Gujarat',
      gallery: ['/assets/justdial/jd-22.webp'],
      desc: 'Three-story commercial building featuring decorative terracotta jali panels, glass-railed balconies, and rooftop architectural fins.',
    },
  ],
};

export const INTERIOR_CONTENT = {
  title: 'Materiality, Light & Craft.',
  lead: 'Tactile residential and hospitality interiors composed with natural stone, quarter-sawn timber, lime plaster, and layered 2700K architectural lighting.',
  heroImage: '/assets/hero-ceiling-night.webp',
  heroAlt: 'Warm evening interior with linear timber ceiling slats and concealed cove lighting',
  materials: [
    {
      id: 'travertine',
      name: 'Honed Roman Travertine',
      category: 'NATURAL STONE',
      finish: 'Open-pore matte honed, 18 mm slab',
      application: 'Feature walls, plinths, fireplace hearths & vanity monoliths',
      lighting: 'Grazed by 2700K linear wall-washers to reveal sedimentary veining.',
      image: '/assets/mat-travertine.webp',
    },
    {
      id: 'teak',
      name: 'Quarter-Sawn Burma Teak',
      category: 'TIMBER & JOINERY',
      finish: 'Natural oil-rubbed, acoustic felt-backed slats',
      application: 'Coffered ceilings, concealed pivot doors & bespoke cabinetry',
      lighting: 'Recessed perimeter coves soften grain transitions across ceiling planes.',
      image: '/assets/mat-burma-teak.webp',
    },
    {
      id: 'plaster',
      name: 'Lime-Washed Mineral Plaster',
      category: 'WALL SURFACE',
      finish: 'Hand-troweled matte slaked lime',
      application: 'Arched portals, gallery corridors & double-height living volumes',
      lighting: 'Captures shifting daylight shadows without glare or synthetic sheen.',
      image: '/assets/mat-lime-plaster.webp',
    },
    {
      id: 'bronze',
      name: 'Brushed Bronze & Dark Steel',
      category: 'METALWORK',
      finish: 'Hand-patinated architectural brass & powder-coated aluminium',
      application: 'Slimline curtain mullions, stair balustrades & custom hardware',
      lighting: 'Creates crisp dark shadow reveals framing exterior landscape views.',
      image: '/assets/mat-bronze-steel.webp',
    },
  ],
  editorialPair: [
    {
      title: 'Spatial continuity & light',
      tag: 'INTERIOR STUDY',
      image: '/assets/studio-interior.webp',
      alt: 'Sculptural arched plaster doorway and dark oak dining table in natural light',
    },
    {
      title: 'Bespoke millwork & acoustics',
      tag: 'CRAFT STUDY',
      image: '/assets/hero-ceiling-day.webp',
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
    {
      src: '/assets/justdial/jd-06.webp',
      title: 'Warm Cove-Lit Dining Room',
      location: 'Anand, Gujarat',
      desc: 'Executed residential dining area featuring upholstered dining chairs, textured wallpaper, cove-lit timber ceiling, and dark wood display shelving.',
    },
    {
      src: '/assets/justdial/jd-28.webp',
      title: 'Lavender Chevron Suite',
      location: 'Anand, Gujarat',
      gallery: ['/assets/justdial/jd-45.webp'],
      desc: 'Master bedroom with chevron timber flooring, tall upholstered headboard, vertical metallic wall trims, and a corner window lounge.',
    },
    {
      src: '/assets/justdial/jd-39.webp',
      title: 'Teak-Trim & Study Bedroom',
      location: 'Anand, Gujarat',
      gallery: ['/assets/justdial/jd-40.webp'],
      desc: 'Bedroom interior combining a teak-trimmed coffered ceiling, ring LED chandelier, fluted timber bedside paneling, and a corner study desk.',
    },
  ],
};

const PROJECT_SLUG_BY_TITLE = {
  'The Courtyard Bungalow': 'the-courtyard-bungalow',
  'Curved Ribbon Villa': 'curved-ribbon-villa',
  'Grey & White Duplex Residence': 'grey-white-duplex-residence',
  'Madhav Vandan Row-House Society': 'madhav-vandan-enclave',
  'Brick & Glass Corner Bungalow': 'brick-glass-corner-bungalow',
  'Narayan Vandan Commercial': 'narayan-vandan-commercial',
  'Tufted Arched-Wall Living Suite': 'tufted-arched-living-suite',
  'Crystal Chandelier Living Suite': 'crystal-chandelier-living-suite',
  'Open-Plan Living & Bar Suite': 'open-plan-living-bar-suite',
  'Sage Fluted Bedroom Suite': 'sage-fluted-bedroom-suite',
  'Plum Channel-Tufted Suite': 'plum-channel-tufted-suite',
  'Teak-Slat Coffered Bedroom': 'teak-slat-coffered-bedroom',
  'RCC Frame & Brick Infill Structure': 'rcc-cantilever-frame-build',
  'Duplex Masonry & Cantilever Shell': 'duplex-masonry-rcc-shell',
  'Bare-Shell Slab & MEP Rough-In': 'bare-shell-mep-rough-in',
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
