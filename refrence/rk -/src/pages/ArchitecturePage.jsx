import { PageMeta } from '../components/layout/PageMeta.jsx';
import { SubSectionShell } from '../components/layout/SubSectionShell.jsx';
import { ArchitecturalDrawingLibrary } from '../components/architecture/ArchitecturalDrawingLibrary.jsx';
import { ArchitecturalTypologiesSection } from '../components/architecture/ArchitecturalTypologiesSection.jsx';
import { ArchitectureEnquirySection } from '../components/architecture/ArchitectureEnquirySection.jsx';
import { ArchitectureIntroSection } from '../components/architecture/ArchitectureIntroSection.jsx';
import { ArchitecturePhilosophySection } from '../components/architecture/ArchitecturePhilosophySection.jsx';
import { ArchitectureProjectsSection } from '../components/architecture/ArchitectureProjectsSection.jsx';
import { ConceptToArchitectureSection } from '../components/architecture/ConceptToArchitectureSection.jsx';
import { EnvironmentalResponseSection } from '../components/architecture/EnvironmentalResponseSection.jsx';
import { MasterplanExperienceSection } from '../components/architecture/MasterplanExperienceSection.jsx';
import { SpatialPlanningSection } from '../components/architecture/SpatialPlanningSection.jsx';
import { SUBSECTION_GROUPS } from '../data/siteConfig.js';
import { PAGE_META_BY_SECTION } from '../data/pageMeta.js';

export function ArchitecturePage({ section = 'overview' }) {
  const meta =
    PAGE_META_BY_SECTION.architecture[section] ?? PAGE_META_BY_SECTION.architecture.overview;

  return (
    <>
      <PageMeta title={meta.title} description={meta.description} path={meta.path} />

      <SubSectionShell
        groupLabel={SUBSECTION_GROUPS.architecture.label}
        subItems={SUBSECTION_GROUPS.architecture.items}
        currentPath={meta.path}
        tone="light"
      >
        {section === 'overview' && (
          <>
            <ArchitectureIntroSection />
            <ArchitecturePhilosophySection />
          </>
        )}

        {section === 'masterplanning' && <MasterplanExperienceSection />}

        {section === 'spatial-planning' && (
          <>
            <ConceptToArchitectureSection />
            <SpatialPlanningSection />
          </>
        )}

        {section === 'typologies' && (
          <>
            <ArchitecturalTypologiesSection />
            <EnvironmentalResponseSection />
          </>
        )}

        {section === 'drawings' && (
          <>
            <ArchitecturalDrawingLibrary />
            <ArchitectureProjectsSection />
            <ArchitectureEnquirySection />
          </>
        )}
      </SubSectionShell>
    </>
  );
}
