import { PageMeta } from '../components/PageMeta.jsx';
import { FurnitureMillworkSection } from '../components/interiors/FurnitureMillworkSection.jsx';
import { ImmersiveSpacesSection } from '../components/interiors/ImmersiveSpacesSection.jsx';
import { InteriorCraftsmanshipSection } from '../components/interiors/InteriorCraftsmanshipSection.jsx';
import { InteriorDevelopmentSection } from '../components/interiors/InteriorDevelopmentSection.jsx';
import { InteriorEnquirySection } from '../components/interiors/InteriorEnquirySection.jsx';
import { InteriorIntroHero } from '../components/interiors/InteriorIntroHero.jsx';
import { InteriorPhilosophySection } from '../components/interiors/InteriorPhilosophySection.jsx';
import { InteriorProjectsSection } from '../components/interiors/InteriorProjectsSection.jsx';
import { LightShadowSection } from '../components/interiors/LightShadowSection.jsx';
import { MaterialExplorerSection } from '../components/interiors/MaterialExplorerSection.jsx';

export function InteriorDesignPage() {
  return (
    <>
      <PageMeta
        title="Interior Architecture & Design"
        description="Explore RK Architect's interior spaces, tactile material library, lighting and shadow studies, bespoke furniture and millwork, and craftsmanship details."
        path="/interior-design"
      />

      {/* Section 01 — Atmospheric Interior Introduction */}
      <InteriorIntroHero />

      {/* Section 02 — Interior Design Philosophy */}
      <InteriorPhilosophySection />

      {/* Section 03 — Immersive Interior Spaces */}
      <ImmersiveSpacesSection />

      {/* Section 04 — Material and Texture Exploration */}
      <MaterialExplorerSection />

      {/* Section 05 — Light and Shadow Experience */}
      <LightShadowSection />

      {/* Section 06 — Furniture and Millwork */}
      <FurnitureMillworkSection />

      {/* Section 07 — Interior Design Development */}
      <InteriorDevelopmentSection />

      {/* Section 08 — Interior Details and Craftsmanship */}
      <InteriorCraftsmanshipSection />

      {/* Section 09 — Selected Interior Projects */}
      <InteriorProjectsSection />

      {/* Section 10 — Final Interior Enquiry */}
      <InteriorEnquirySection />
    </>
  );
}
