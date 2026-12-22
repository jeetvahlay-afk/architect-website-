import { PageMeta } from '../components/PageMeta.jsx';
import { InteriorEnquirySection } from '../components/interiors/InteriorEnquirySection.jsx';
import { InteriorIntroHero } from '../components/interiors/InteriorIntroHero.jsx';
import { InteriorPhilosophySection } from '../components/interiors/InteriorPhilosophySection.jsx';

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

      {/* Section 03 — Interior Enquiry */}
      <InteriorEnquirySection />
    </>
  );
}
