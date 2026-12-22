import { PageMeta } from '../../components/PageMeta.jsx';
import { FurnitureMillworkSection } from '../../components/interiors/FurnitureMillworkSection.jsx';
import { InteriorCraftsmanshipSection } from '../../components/interiors/InteriorCraftsmanshipSection.jsx';
import { LightShadowSection } from '../../components/interiors/LightShadowSection.jsx';

export function InteriorCraftPage() {
  return (
    <>
      <PageMeta
        title="Light, Craft & Detail"
        description="Discover interior lighting, bespoke furniture, and architectural craftsmanship."
        path="/interior-design/craft"
      />
      <LightShadowSection />
      <FurnitureMillworkSection />
      <InteriorCraftsmanshipSection />
    </>
  );
}
