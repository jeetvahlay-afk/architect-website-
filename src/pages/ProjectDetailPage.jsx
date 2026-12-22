import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LightboxModal } from '../components/LightboxModal.jsx';
import { PageMeta } from '../components/PageMeta.jsx';
import { ProjectChapterNavigation } from '../components/projectDetail/ProjectChapterNavigation.jsx';
import { ProjectDrawingsSection } from '../components/projectDetail/ProjectDrawingsSection.jsx';
import { ProjectHeroSection } from '../components/projectDetail/ProjectHeroSection.jsx';
import { ProjectMaterialsDetailsSection } from '../components/projectDetail/ProjectMaterialsDetailsSection.jsx';
import { ProjectOverviewSection } from '../components/projectDetail/ProjectOverviewSection.jsx';
import { ProjectPhotographySequence } from '../components/projectDetail/ProjectPhotographySequence.jsx';
import { PROJECTS_CATALOG } from '../data/projects.js';
import { findAdjacentProjects, findRelatedProjects } from '../lib/portfolio.js';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  const project = PROJECTS_CATALOG.find((item) => item.slug === slug);

  if (!project) {
    return (
      <>
        <PageMeta
          title="Study Not Found"
          description="The requested monograph entry could not be located in the RK Architect archive."
          path={`/projects/${slug ?? ''}`}
        />
        <section className="pt-[128px] pb-24 bg-[#FAF8F4] text-[#231F1B] min-h-[75vh]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
              Archive Record Unavailable
            </p>
            <h1 className="font-display text-4xl sm:text-6xl text-[#231F1B]">Study Not Found</h1>
            <p className="text-base text-[#524B43] max-w-xl leading-relaxed">
              The requested monograph entry could not be found in the current RK Architect archive.
              Return to the curated index to explore published typological studies.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-[#231F1B] text-[#FAF8F4] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#8C6B4A] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Return to Projects Archive
            </Link>
          </div>
        </section>
      </>
    );
  }

  const rawGallery =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.imageSrc, alt: project.imageAlt, caption: project.summary }];

  const seenSrcs = new Set();
  const gallery = rawGallery.filter((item) => {
    if (!item?.src || seenSrcs.has(item.src)) {
      return false;
    }
    seenSrcs.add(item.src);
    return true;
  });

  const heroCaption =
    gallery[0]?.caption ??
    `${project.title} — ${project.typology || project.category} study (${project.status}).`;

  const related = findRelatedProjects(PROJECTS_CATALOG, project.slug, 2);
  const adjacent = findAdjacentProjects(PROJECTS_CATALOG, project.slug);

  return (
    <>
      <PageMeta
        title={project.title}
        description={project.summary}
        path={`/projects/${project.slug}`}
      />

      <ProjectHeroSection
        project={project}
        heroCaption={heroCaption}
        onOpenLightbox={(index) => setLightboxIndex(index)}
      />

      <ProjectOverviewSection project={project} />

      <ProjectPhotographySequence
        project={project}
        gallery={gallery}
        onOpenLightbox={(index) => setLightboxIndex(index)}
      />

      <ProjectDrawingsSection key={project.slug} project={project} />

      <ProjectMaterialsDetailsSection project={project} />

      <ProjectChapterNavigation project={project} related={related} adjacent={adjacent} />

      <LightboxModal
        items={gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
}
