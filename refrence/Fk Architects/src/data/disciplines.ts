import constructionVideo from "@/assets/constructor1.mp4";
import architectureVideo from "@/assets/architecture1.mp4";
import interiorVideo from "@/assets/Interior1.mp4";

export const disciplines = [
  {
    slug: "construction",
    to: "/construction",
    title: "Construction",
    number: "01",
    video: constructionVideo,
    description:
      "Turnkey civil contracting, RCC & steel structural engineering, architectural fair-face concrete, waterproofing, and disciplined site supervision.",
    image: "/assets/construction-craft.jpg",
    nightImage: "/assets/construction-craft.jpg",
    alt: "Exposed concrete slab and timber structural framing overlooking blue river and city skyline",
    headline: "Built with structural precision.",
    introduction:
      "FK Architects' construction division executes ground-up residential villas, commercial towers, and institutional structures with in-house engineering supervision. From deep foundations and post-tensioned slabs to architectural concrete and facade finishing, we deliver transparent BOQ control and enduring build quality.",
    offerings: [
      {
        title: "Turnkey Civil & RCC Structural Execution",
        text: "Foundation engineering, seismic-compliant RCC framing, post-tensioned slabs, and laser-checked plumb accuracy from excavation to roof.",
      },
      {
        title: "Architectural Concrete & Masonry Craft",
        text: "Custom phenolic formwork for fair-face exposed concrete columns, cantilevered stairs, AAC blockwork, and precision exterior stone cladding.",
      },
      {
        title: "MEP Coordination & Envelope Waterproofing",
        text: "Pre-pour electrical/plumbing sleeve mapping, HVAC duct integration, and 7-layer crystalline & PU waterproofing systems.",
      },
      {
        title: "Milestone BOQ & Quality Assurance",
        text: "Transparent stage-wise billing, third-party concrete cube & steel testing, daily site logs, and zero-compromise handover checklists.",
      },
    ],
    galleryTitle: "From structural framing to turnkey completion.",
    gallery: [
      {
        image: "/assets/construction-craft.jpg",
        alt: "Exposed concrete slab and timber structural framing during residential construction",
        title: "Hybrid Concrete & Timber Framing",
        caption: "STRUCTURAL EXECUTION & SITE CRAFT",
      },
      {
        image:
          "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&h=875&q=85",
        alt: "Multi-storey commercial construction site with tower cranes",
        title: "Multi-Storey Civil & Core Build",
        caption: "TURNKEY CONTRACTING & QA",
      },
    ],
    projectSlugs: ["timber-frame-pavilion", "apex-skyline-build", "the-courtyard-villa"],
  },
  {
    slug: "architecture",
    to: "/architecture",
    title: "Architecture",
    number: "02",
    video: architectureVideo,
    description:
      "Site-responsive masterplanning, bespoke residential villas, commercial landmarks, 3D/BIM visualization, and complete working drawings.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&h=1080&q=85",
    nightImage: "/assets/hero-ceiling-night.jpg",
    alt: "Contemporary glass and concrete architectural residence illuminated at twilight",
    headline: "Form, light & timeless proportion.",
    introduction:
      "Every FK Architects commission begins with climate, context, and human ritual. We choreograph sunlight, cross-ventilation, Vastu alignment, and clean structural geometry into residences, workspaces, and cultural buildings that elevate everyday life and sit naturally in their landscape.",
    offerings: [
      {
        title: "Concept Design & Spatial Masterplanning",
        text: "Site solar/wind analysis, volumetric massing studies, Vastu-aligned floor plans, and immersive 3D photorealistic walkthroughs.",
      },
      {
        title: "Bespoke Villas & Residential Architecture",
        text: "Courtyard homes, cantilevered pavilions, and multi-generational estates tailored to plot topography, privacy, and indoor-outdoor living.",
      },
      {
        title: "Commercial, Hospitality & Institutional Buildings",
        text: "Column-free office floor plates, double-skin facades, boutique hotels, and showrooms engineered for daylight and operational flow.",
      },
      {
        title: "BIM & Coordinated Working Drawings",
        text: "Sanction sets, clash-free structural and MEP coordination drawings, facade details, and tender-ready specifications.",
      },
    ],
    galleryTitle: "Sculptural massing, daylight & envelope clarity.",
    gallery: [
      {
        image: "/assets/architecture-residence.jpg",
        alt: "Contemporary limestone and timber-slat cantilevered residence surrounded by gardens",
        title: "The Courtyard Villa",
        caption: "RESIDENTIAL ARCHITECTURE & PASSIVE SHADING",
      },
      {
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&h=875&q=85",
        alt: "Modern glass and aluminum commercial tower facade",
        title: "Monolith Commercial Hub",
        caption: "COMMERCIAL FACADE & MASTERPLANNING",
      },
    ],
    projectSlugs: ["the-courtyard-villa", "twilight-glass-villa", "monolith-commercial-hub"],
  },
  {
    slug: "interior-design",
    to: "/interior-design",
    title: "Interior Design",
    number: "03",
    video: interiorVideo,
    description:
      "Tailored residential and commercial interiors, custom millwork, natural stone & timber palettes, layered lighting, and turnkey fit-outs.",
    image: "/assets/hero-ceiling-night.jpg",
    nightImage: "/assets/hero-ceiling-night.jpg",
    alt: "Evening luxury interior with linear teak slats, cove lighting, and twilight garden views",
    headline: "Crafted spaces. Tactile materiality.",
    introduction:
      "Our interior design studio treats space from the inside out — uniting proportion, acoustics, bespoke joinery, and layered lighting. Working seamlessly alongside our architects and site craftsmen, we curate honed stone, kiln-dried timber, mineral plaster, and custom furniture into calm, enduring interiors.",
    offerings: [
      {
        title: "Spatial Planning & Interior Architecture",
        text: "Reconfigured floor plans, sightline framing, concealed threshold doors, and ergonomic circulation for homes, penthouses, and offices.",
      },
      {
        title: "Custom Millwork & Bespoke Joinery",
        text: "Architectural kitchens, fluted wall paneling, walk-in wardrobes, and built-in credenzas fabricated to millimeter tolerances.",
      },
      {
        title: "Natural Material & Finish Curation",
        text: "On-site sampling of honed travertine, oak timber, mineral lime plaster, brushed metals, and acoustic textiles under day and night light.",
      },
      {
        title: "Layered Lighting & Turnkey Styling",
        text: "DALI scene-controlled architectural coves, glare-free spot optics, art curation, soft furnishings, and complete move-in handover.",
      },
    ],
    galleryTitle: "Serene rooms shaped by stone, timber & light.",
    gallery: [
      {
        image: "/assets/studio-interior.png",
        alt: "Minimalist arched interior gallery bathed in dramatic natural sunlight",
        title: "Atelier Limestone Loft",
        caption: "INTERIOR ARCHITECTURE & DAYLIGHTING",
      },
      {
        image: "/assets/hero-ceiling-night.jpg",
        alt: "Evening living room with linear teak ceiling slats, cove LED lighting, and travertine wall",
        title: "Veranda Residence",
        caption: "BESPOKE JOINERY & LAYERED LIGHTING",
      },
    ],
    projectSlugs: ["veranda-penthouse", "atelier-limestone-loft", "travertine-living-suite"],
  },
] as const;

export type Discipline = (typeof disciplines)[number];

export function disciplineHead(discipline: Discipline) {
  return {
    meta: [
      { title: `${discipline.title} — FK Architects` },
      { name: "description", content: discipline.description },
      { property: "og:title", content: `${discipline.title} — FK Architects` },
      { property: "og:description", content: discipline.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
