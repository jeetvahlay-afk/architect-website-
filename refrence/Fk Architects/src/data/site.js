import {
  fkProjects,
  fkCategories,
  fkCompany,
  fkAdvantages,
  fkSectors,
  fkCertifications,
  fkDivisions,
  fkArticles,
} from "./fkStudioData";

export const projectFilters = fkCategories;
export const articleFilters = ["All", "Architecture", "Interior Design", "Construction"];

export const allProjects = fkProjects;

export const allArticles = fkArticles;

export const getProject = (slug) => allProjects.find((p) => p.slug === slug);
export const getArticle = (slug) => allArticles.find((a) => a.slug === slug);

export const aboutPage = {
  intro: [fkCompany.aboutLead, fkCompany.aboutBody],
  banner: "/assets/architecture-residence.jpg",
  applications: fkSectors,
  pillars: fkAdvantages,
  certifications: fkCertifications,
  divisions: fkDivisions,
  stats: [
    { label: "Built & Interior Commissions", value: 120, suffix: "+" },
    { label: "Area Designed & Constructed", value: 18, suffix: "L+ Sq.Ft." },
    { label: "Integrated Practice Divisions", value: 3, suffix: "" },
    { label: "Cities Served Across India", value: fkCompany.cities.length, suffix: "+" },
  ],
  closing: ["/assets/studio-interior.png", "/assets/construction-craft.jpg"],
};
