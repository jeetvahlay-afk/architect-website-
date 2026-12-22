import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ConstructionStageStudio } from '../components/ConstructionStageStudio.jsx';
import { PageMeta } from '../components/PageMeta.jsx';
import { SubSectionShell } from '../components/SubSectionShell.jsx';
import { ConstructionEnquirySection } from '../components/construction/ConstructionEnquirySection.jsx';
import { ConstructionIntroHero } from '../components/construction/ConstructionIntroHero.jsx';
import { ConstructionMethodologySection } from '../components/construction/ConstructionMethodologySection.jsx';
import { ConstructionProjectsSection } from '../components/construction/ConstructionProjectsSection.jsx';
import { EnvelopeMaterialsSection } from '../components/construction/EnvelopeMaterialsSection.jsx';
import { QualityExecutionSection } from '../components/construction/QualityExecutionSection.jsx';
import { StructuralSystemsSection } from '../components/construction/StructuralSystemsSection.jsx';
import { TechnicalDrawingsSection } from '../components/construction/TechnicalDrawingsSection.jsx';
import { SUBSECTION_GROUPS } from '../data/siteConfig.js';

const META_BY_SECTION = {
  overview: {
    title: 'Construction Overview & Studies',
    description:
      'Design-to-site construction philosophy, structural execution scope, and selected construction studies at RK Architect.',
    path: '/construction',
  },
  '3d-assembly': {
    title: 'Interactive 3D Building Assembly',
    description:
      'Inspect RK Architect’s interactive 5-stage 3D construction assembly with exploded views and element focus.',
    path: '/construction/3d-assembly',
  },
  systems: {
    title: 'Structural Systems & Methodology',
    description:
      'Substructure foundations, reinforced concrete shear cores, hybrid steel framing, and 8-stage execution sequence.',
    path: '/construction/systems',
  },
  materials: {
    title: 'Building Envelope & Materials',
    description:
      'Concrete, steel, natural stone, glass curtain walls, waterproofing, and thermal facade detailing.',
    path: '/construction/materials',
  },
  drawings: {
    title: 'Technical Drawings & Quality Governance',
    description:
      'Zoomable schematic construction drawings, site inspection tolerances, and consultation initiation.',
    path: '/construction/drawings',
  },
};

export function ConstructionPage({ section = 'overview' }) {
  const [stageId, setStageId] = useState(2);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (section === 'overview' && location.hash === '#construction-visualizer') {
      navigate('/construction/3d-assembly', { replace: true });
    }
  }, [section, location.hash, navigate]);

  const meta = META_BY_SECTION[section] ?? META_BY_SECTION.overview;

  return (
    <>
      <PageMeta title={meta.title} description={meta.description} path={meta.path} />

      <SubSectionShell
        groupLabel={SUBSECTION_GROUPS.construction.label}
        subItems={SUBSECTION_GROUPS.construction.items}
        currentPath={meta.path}
        tone="dark"
      >
        {section === 'overview' && (
          <>
            <ConstructionIntroHero />
            <ConstructionProjectsSection />
          </>
        )}

        {section === '3d-assembly' && (
          <ConstructionStageStudio stageId={stageId} onStageChange={setStageId} />
        )}

        {section === 'systems' && (
          <>
            <StructuralSystemsSection />
            <ConstructionMethodologySection />
          </>
        )}

        {section === 'materials' && <EnvelopeMaterialsSection />}

        {section === 'drawings' && (
          <>
            <TechnicalDrawingsSection />
            <QualityExecutionSection />
            <ConstructionEnquirySection />
          </>
        )}
      </SubSectionShell>
    </>
  );
}
