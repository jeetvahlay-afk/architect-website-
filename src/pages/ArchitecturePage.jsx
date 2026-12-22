import { PageMeta } from '../components/PageMeta.jsx';
import { ArchitectureEnquirySection } from '../components/architecture/ArchitectureEnquirySection.jsx';
import { ArchitectureIntroSection } from '../components/architecture/ArchitectureIntroSection.jsx';
import { ArchitecturePhilosophySection } from '../components/architecture/ArchitecturePhilosophySection.jsx';

export function ArchitecturePage() {
  return (
    <>
      <PageMeta
        title="Architecture & Masterplanning"
        description="Explore RK Architect's spatial planning, interactive 3D masterplanning study, concept-to-architecture sequence, architectural drawing library, and passive environmental response."
        path="/architecture"
      />

      {/* Section 01 — Architectural Introduction */}
      <ArchitectureIntroSection />

      {/* Section 02 — Architectural Philosophy */}
      <ArchitecturePhilosophySection />

      {/* Section 03 — Architectural Enquiry */}
      <ArchitectureEnquirySection />
    </>
  );
}
