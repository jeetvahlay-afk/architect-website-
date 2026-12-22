import { PageMeta } from '../../components/PageMeta.jsx';
import { EnvelopeMaterialsSection } from '../../components/construction/EnvelopeMaterialsSection.jsx';
import { TechnicalDrawingsSection } from '../../components/construction/TechnicalDrawingsSection.jsx';

export function ConstructionMaterialsPage() {
  return (
    <>
      <PageMeta
        title="Materials & Drawings"
        description="Explore building envelope assemblies, materials, and construction documentation."
        path="/construction/materials"
      />
      <EnvelopeMaterialsSection />
      <TechnicalDrawingsSection />
    </>
  );
}
