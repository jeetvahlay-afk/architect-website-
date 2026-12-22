import { PageMeta } from '../../components/PageMeta.jsx';
import { ConstructionProjectsSection } from '../../components/construction/ConstructionProjectsSection.jsx';
import { QualityExecutionSection } from '../../components/construction/QualityExecutionSection.jsx';

export function ConstructionProjectsPage() {
  return (
    <>
      <PageMeta
        title="Projects & Quality"
        description="Review construction studies alongside RK Architect's quality and execution approach."
        path="/construction/projects"
      />
      <ConstructionProjectsSection />
      <QualityExecutionSection />
    </>
  );
}
