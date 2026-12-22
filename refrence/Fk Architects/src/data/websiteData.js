import {
  fkProjects,
  fkCompany,
  fkSectors,
  fkDivisions,
  fkServices,
} from "./fkStudioData";

export const hero = {
  image: "/assets/architecture-residence.jpg",
  title: "FK ARCHITECTS",
  subtitle: "ARCHITECTURE · INTERIOR DESIGN · TURNKEY CONSTRUCTION",
  intro: fkCompany.aboutLead,
};

export const projects = fkProjects;

export const services = fkServices;

export const aboutLeft = [
  "/assets/architecture-residence.jpg",
  "/assets/studio-interior.png",
  "/assets/construction-craft.jpg",
  "/assets/hero-ceiling-day.jpg",
  "/assets/hero-ceiling-facade.jpg",
];

export const aboutRight = [
  "/assets/hero-ceiling-night.jpg",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&h=1100&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&h=1100&q=85",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&h=1100&q=85",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&h=1100&q=85",
];

export const about = [fkCompany.aboutLead, fkCompany.aboutBody];

export const contact = {
  email: fkCompany.email,
  website: fkCompany.websiteLabel,
  websiteHref: fkCompany.website,
  studioOffice: fkCompany.studioOffice,
  studioTel: fkCompany.studioTel,
  designDeskTitle: fkCompany.designDeskTitle,
  designDeskDetail: fkCompany.designDeskDetail,
  designDeskEmail: fkCompany.designDeskEmail,
  buildDeskTitle: fkCompany.buildDeskTitle,
  buildDeskDetail: fkCompany.buildDeskDetail,
  buildDeskEmail: fkCompany.buildDeskEmail,
  cities: fkCompany.cities,
  emailImage: "/assets/architecture-residence.jpg",
  phoneImage: "/assets/construction-craft.jpg",
  systems: [
    "Architecture (Design & BIM)",
    "Interior Design & Turnkey Fit-Out",
    "Turnkey Civil Construction",
    "Complete Design–Build (All 3 Divisions)",
    ...fkProjects.map((p) => p.name),
  ],
  divisions: fkDivisions,
  applications: fkSectors.map((s) => s.name),
};

export const socials = [
  { label: "Website", href: fkCompany.website },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];
