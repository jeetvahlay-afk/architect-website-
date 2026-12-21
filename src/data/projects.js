import constructionCommercialImg from '../assets/images/construction-commercial.jpg';
import residenceMonolithImg from '../assets/images/residence-monolith.jpg';
import industrialSteelHubImg from '../assets/images/industrial-steel-hub.jpg';
import courtyardPavilionImg from '../assets/images/courtyard-pavilion.jpg';
import interiorTravertineImg from '../assets/images/interior-travertine.jpg';

export const studioMedia = {
  constructionCommercial: constructionCommercialImg,
  residenceMonolith: residenceMonolithImg,
  industrialSteelHub: industrialSteelHubImg,
  courtyardPavilion: courtyardPavilionImg,
  interiorTravertine: interiorTravertineImg,
};

export const projectsData = [
  {
    slug: 'demo-structural-commercial-complex',
    name: 'Axis Structural Commercial Complex',
    isDemonstration: true,
    category: 'Construction',
    tags: ['Construction', 'Commercial'],
    location: 'Concept Study — Location Configurable',
    status: 'Demonstration Concept',
    year: 'Concept Study',
    area: 'Multi-level RCC & Steel Frame',
    summary:
      'Demonstration commercial RCC and steel-composite building illustrating cantilevered floor plates, exposed structural columns, and vertical site logistics.',
    concept:
      'Developed as a demonstration engineering dossier for RK Architect to illustrate column-free commercial floor plates, exposed structural concrete, and phased crane-assisted erection.',
    specifications: [
      { label: 'Structure', value: 'Reinforced Concrete & Steel Composite' },
      { label: 'Facade', value: 'Curtain-Wall Glazing & Precast Cladding' },
      { label: 'Scope', value: 'Construction & Turnkey Execution (Demo)' },
      { label: 'Classification', value: 'Demonstration Study' },
    ],
    relatedServices: ['Construction & Structural Execution', 'Turnkey Execution'],
    image: constructionCommercialImg,
    gallery: [courtyardPavilionImg, residenceMonolithImg],
  },
  {
    slug: 'demo-monolith-concrete-residence',
    name: 'Monolith Concrete Residence',
    isDemonstration: true,
    category: 'Construction',
    tags: ['Construction', 'Residential', 'Architecture'],
    location: 'Concept Study — Location Configurable',
    status: 'Demonstration Concept',
    year: 'Concept Study',
    area: 'Cantilevered Residential Villa',
    summary:
      'Demonstration residential villa combining board-formed concrete cantilevers, deep limestone overhangs, and a dark-stone reflecting court.',
    concept:
      'Showcases architectural formwork precision, thermally broken glazing assemblies, and continuous structural transitions between interior and landscape.',
    specifications: [
      { label: 'Structure', value: 'Post-Tensioned Concrete Slab' },
      { label: 'Envelope', value: 'Board-Formed Concrete & Honed Limestone' },
      { label: 'Scope', value: 'Civil Construction & Architecture (Demo)' },
      { label: 'Classification', value: 'Demonstration Study' },
    ],
    relatedServices: ['Construction & Structural Execution', 'Architecture & Spatial Planning'],
    image: residenceMonolithImg,
    gallery: [interiorTravertineImg],
  },
  {
    slug: 'demo-atrium-industrial-hub',
    name: 'Atrium Logistics & Industrial Hub',
    isDemonstration: true,
    category: 'Construction',
    tags: ['Construction', 'Commercial', 'Real Estate'],
    location: 'Concept Study — Location Configurable',
    status: 'Demonstration Concept',
    year: 'Concept Study',
    area: 'Wide-Span Portal Structure',
    summary:
      'Demonstration wide-span structural steel facility engineered for heavy slab loading, clerestory daylighting, and modular bay expansion.',
    concept:
      'Highlights industrial construction execution, high-tolerance slab finishing, and weather-protected cantilevered loading canopies.',
    specifications: [
      { label: 'Structure', value: 'Pre-Engineered Steel Portal Frame' },
      { label: 'Flooring', value: 'High-Tolerance Reinforced Industrial Slab' },
      { label: 'Scope', value: 'Industrial Construction (Demo)' },
      { label: 'Classification', value: 'Demonstration Study' },
    ],
    relatedServices: ['Construction & Structural Execution', 'Real Estate Development'],
    image: industrialSteelHubImg,
    gallery: [constructionCommercialImg],
  },
  {
    slug: 'demo-courtyard-pavilion',
    name: 'Limestone Courtyard Pavilion',
    isDemonstration: true,
    category: 'Architecture',
    tags: ['Architecture', 'Residential'],
    location: 'Concept Study — Location Configurable',
    status: 'Demonstration Concept',
    year: 'Concept Study',
    area: 'Single-Axis Colonnade Plan',
    summary:
      'Demonstration architectural planning study organized around a shaded limestone colonnade, gravel court, and passive solar overhangs.',
    concept:
      'Illustrates RK Architect spatial planning methodology focused on microclimate shading and structural proportion.',
    specifications: [
      { label: 'Typology', value: 'Low-Rise Courtyard Pavilion' },
      { label: 'Structure', value: 'Limestone Piers & Blackened Steel Roof' },
      { label: 'Scope', value: 'Architectural Design (Demo)' },
      { label: 'Classification', value: 'Demonstration Study' },
    ],
    relatedServices: ['Architecture & Spatial Planning'],
    image: courtyardPavilionImg,
    gallery: [residenceMonolithImg],
  },
  {
    slug: 'demo-travertine-penthouse-interior',
    name: 'Travertine & Smoked Oak Interior',
    isDemonstration: true,
    category: 'Interior Design',
    tags: ['Interior Design', 'Renovation'],
    location: 'Concept Study — Location Configurable',
    status: 'Demonstration Concept',
    year: 'Concept Study',
    area: 'Minimalist Living Suite',
    summary:
      'Demonstration interior architecture featuring honed travertine stone walls, wide-plank smoked oak flooring, and blackened steel glazing frames.',
    concept:
      'Demonstrates material restraint, natural daylight modulation, and integrated joinery detailing.',
    specifications: [
      { label: 'Palette', value: 'Honed Travertine, Smoked Oak, Blackened Steel' },
      { label: 'Scope', value: 'Interior Design & Fit-Out (Demo)' },
      { label: 'Classification', value: 'Demonstration Study' },
    ],
    relatedServices: ['Interior Design & Fit-Out', 'Renovation & Structural Retrofit'],
    image: interiorTravertineImg,
    gallery: [courtyardPavilionImg],
  },
];

export const projectCategories = [
  'All',
  'Construction',
  'Architecture',
  'Interior Design',
  'Renovation',
  'Real Estate',
];
