import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ConstructionStageStudio } from '../components/construction/ConstructionStageStudio.jsx';
import { PageMeta } from '../components/layout/PageMeta.jsx';
import { SubSectionShell } from '../components/layout/SubSectionShell.jsx';
import { ConstructionEnquirySection } from '../components/construction/ConstructionEnquirySection.jsx';
import { ConstructionIntroHero } from '../components/construction/ConstructionIntroHero.jsx';
import { ConstructionMethodologySection } from '../components/construction/ConstructionMethodologySection.jsx';
import { ConstructionProjectsSection } from '../components/construction/ConstructionProjectsSection.jsx';
import { EnvelopeMaterialsSection } from '../components/construction/EnvelopeMaterialsSection.jsx';
import { QualityExecutionSection } from '../components/construction/QualityExecutionSection.jsx';
import { StructuralSystemsSection } from '../components/construction/StructuralSystemsSection.jsx';
import { TechnicalDrawingsSection } from '../components/construction/TechnicalDrawingsSection.jsx';
import { SUBSECTION_GROUPS } from '../data/siteConfig.js';
import { PAGE_META_BY_SECTION } from '../data/pageMeta.js';

export function ConstructionPage({ section = 'overview' }) {
  const [stageId, setStageId] = useState(2);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (section === 'overview' && location.hash === '#construction-visualizer') {
      navigate('/construction/3d-assembly', { replace: true });
    }
  }, [section, location.hash, navigate]);

  const meta =
    PAGE_META_BY_SECTION.construction[section] ?? PAGE_META_BY_SECTION.construction.overview;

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
