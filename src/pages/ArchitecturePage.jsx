import { PageMeta } from '../components/PageMeta.jsx';
import { SubSectionShell } from '../components/SubSectionShell.jsx';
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

const META_BY_SECTION = {
  overview: {
    title: 'Architecture Philosophy & Overview',
    description:
      'Spatial intelligence, site context, and architectural philosophy at RK Architect.',
    path: '/architecture',
  },
  masterplanning: {
    title: '3D Masterplanning Study',
    description:
      'Interactive 3D architectural site massing, circulation routes, and open space planning.',
    path: '/architecture/masterplanning',
  },
  'spatial-planning': {
    title: 'Concept & Spatial Organization',
    description:
      'Design development stages and spatial planning from massing volume to daylight courtyards.',
    path: '/architecture/spatial-planning',
  },
  typologies: {
    title: 'Typologies & Climate Response',
    description:
      'Residential and commercial typologies paired with passive solar orientation and thermal mass.',
    path: '/architecture/typologies',
  },
  drawings: {
    title: 'Architectural Drawing Library & Studies',
    description:
      'Orthographic drawing studies, selected architectural case records, and studio consultation.',
    path: '/architecture/drawings',
  },
};

export function ArchitecturePage({ section = 'overview' }) {
  const meta = META_BY_SECTION[section] ?? META_BY_SECTION.overview;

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
