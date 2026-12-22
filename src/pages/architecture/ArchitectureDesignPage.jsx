import { PageMeta } from '../../components/PageMeta.jsx';
import { ArchitecturalTypologiesSection } from '../../components/architecture/ArchitecturalTypologiesSection.jsx';
import { ConceptToArchitectureSection } from '../../components/architecture/ConceptToArchitectureSection.jsx';
import { EnvironmentalResponseSection } from '../../components/architecture/EnvironmentalResponseSection.jsx';

export function ArchitectureDesignPage() {
  return (
    <>
      <PageMeta
        title="Design Development"
        description="Follow the architectural design process from concept through typology and environmental response."
        path="/architecture/design"
      />
      <ConceptToArchitectureSection />
      <ArchitecturalTypologiesSection />
      <EnvironmentalResponseSection />
    </>
  );
}
