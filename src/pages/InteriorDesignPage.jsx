import { PageMeta } from '../components/PageMeta.jsx';
import { SubSectionShell } from '../components/SubSectionShell.jsx';
import { FurnitureMillworkSection } from '../components/interiors/FurnitureMillworkSection.jsx';
import { ImmersiveSpacesSection } from '../components/interiors/ImmersiveSpacesSection.jsx';
import { InteriorCraftsmanshipSection } from '../components/interiors/InteriorCraftsmanshipSection.jsx';
import { InteriorDevelopmentSection } from '../components/interiors/InteriorDevelopmentSection.jsx';
import { InteriorEnquirySection } from '../components/interiors/InteriorEnquirySection.jsx';
import { InteriorIntroHero } from '../components/interiors/InteriorIntroHero.jsx';
import { InteriorPhilosophySection } from '../components/interiors/InteriorPhilosophySection.jsx';
import { InteriorProjectsSection } from '../components/interiors/InteriorProjectsSection.jsx';
import { LightShadowSection } from '../components/interiors/LightShadowSection.jsx';
import { MaterialExplorerSection } from '../components/interiors/MaterialExplorerSection.jsx';
import { SUBSECTION_GROUPS } from '../data/siteConfig.js';

const META_BY_SECTION = {
  overview: {
    title: 'Interior Architecture Philosophy',
    description:
      'Interior architecture shaped by honed stone, warm timber, natural daylight, and acoustic stillness.',
    path: '/interior-design',
  },
  spaces: {
    title: 'Immersive Interior Spaces',
    description:
      'Spatial sequences spanning living halls, double-height sanctuaries, and serene private thresholds.',
    path: '/interior-design/spaces',
  },
  materials: {
    title: 'Materials, Textures & Lighting',
    description:
      'Interactive interior material palette explorer paired with natural and indirect lighting studies.',
    path: '/interior-design/materials',
  },
  millwork: {
    title: 'Furniture, Millwork & Craftsmanship',
    description:
      'Built-in architectural joinery tolerances, custom stone islands, and macro material detailing.',
    path: '/interior-design/millwork',
  },
  process: {
    title: 'Interior Design Process & Studies',
    description:
      'Interior design development phases, selected interior case studies, and commission enquiry.',
    path: '/interior-design/process',
  },
};

export function InteriorDesignPage({ section = 'overview' }) {
  const meta = META_BY_SECTION[section] ?? META_BY_SECTION.overview;

  return (
    <>
      <PageMeta title={meta.title} description={meta.description} path={meta.path} />

      <SubSectionShell
        groupLabel={SUBSECTION_GROUPS.interiors.label}
        subItems={SUBSECTION_GROUPS.interiors.items}
        currentPath={meta.path}
        tone="light"
      >
        {section === 'overview' && (
          <>
            <InteriorIntroHero />
            <InteriorPhilosophySection />
          </>
        )}

        {section === 'spaces' && <ImmersiveSpacesSection />}

        {section === 'materials' && (
          <>
            <MaterialExplorerSection />
            <LightShadowSection />
          </>
        )}

        {section === 'millwork' && (
          <>
            <FurnitureMillworkSection />
            <InteriorCraftsmanshipSection />
          </>
        )}

        {section === 'process' && (
          <>
            <InteriorDevelopmentSection />
            <InteriorProjectsSection />
            <InteriorEnquirySection />
          </>
        )}
      </SubSectionShell>
    </>
  );
}
