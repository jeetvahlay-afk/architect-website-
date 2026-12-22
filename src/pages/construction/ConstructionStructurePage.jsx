import { PageMeta } from '../../components/PageMeta.jsx';
import { ConstructionMethodologySection } from '../../components/construction/ConstructionMethodologySection.jsx';
import { StructuralSystemsSection } from '../../components/construction/StructuralSystemsSection.jsx';

export function ConstructionStructurePage() {
  return (
    <>
      <PageMeta
        title="Engineering & Structure"
        description="Explore structural systems, load transfer, and RK Architect's construction methodology."
        path="/construction/structure"
      />
      <StructuralSystemsSection />
      <ConstructionMethodologySection />
    </>
  );
}
