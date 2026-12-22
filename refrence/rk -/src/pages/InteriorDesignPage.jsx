import { PageMeta } from '../components/layout/PageMeta.jsx';
import { SubSectionShell } from '../components/layout/SubSectionShell.jsx';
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
import { PAGE_META_BY_SECTION } from '../data/pageMeta.js';

export function InteriorDesignPage({ section = 'overview' }) {
  const meta =
    PAGE_META_BY_SECTION.interiors[section] ?? PAGE_META_BY_SECTION.interiors.overview;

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
