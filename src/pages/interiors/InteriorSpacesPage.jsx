import { PageMeta } from '../../components/PageMeta.jsx';
import { ImmersiveSpacesSection } from '../../components/interiors/ImmersiveSpacesSection.jsx';
import { MaterialExplorerSection } from '../../components/interiors/MaterialExplorerSection.jsx';

export function InteriorSpacesPage() {
  return (
    <>
      <PageMeta
        title="Interior Spaces & Materials"
        description="Explore interior spaces and the tactile materials that shape them."
        path="/interior-design/spaces"
      />
      <ImmersiveSpacesSection />
      <MaterialExplorerSection />
    </>
  );
}
