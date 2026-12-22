import { PageMeta } from '../components/PageMeta.jsx';
import { ArchitecturalDrawingLibrary } from '../components/architecture/ArchitecturalDrawingLibrary.jsx';
import { ArchitecturalTypologiesSection } from '../components/architecture/ArchitecturalTypologiesSection.jsx';
import { ArchitectureEnquirySection } from '../components/architecture/ArchitectureEnquirySection.jsx';
import { ArchitectureIntroSection } from '../components/architecture/ArchitectureIntroSection.jsx';
import { ArchitecturePhilosophySection } from '../components/architecture/ArchitecturePhilosophySection.jsx';
import { ArchitectureProjectsSection } from '../components/architecture/ArchitectureProjectsSection.jsx';
import { ConceptToArchitectureSection } from '../components/architecture/ConceptToArchitectureSection.jsx';
import { EnvironmentalResponseSection } from '../components/architecture/EnvironmentalResponseSection.jsx';
import { MasterplanExperienceSection } from '../components/architecture/MasterplanExperienceSection.jsx';
import { SpatialPlanningSection } from '../components/architecture/SpatialPlanningSection.jsx';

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

      {/* Section 03 — Interactive 3D Masterplanning Experience */}
      <MasterplanExperienceSection />

      {/* Section 04 — From Concept to Architecture */}
      <ConceptToArchitectureSection />

      {/* Section 05 — Architectural Typologies */}
      <ArchitecturalTypologiesSection />

      {/* Section 06 — Spatial Planning & Building Form */}
      <SpatialPlanningSection />

      {/* Section 07 — Architectural Drawing Library */}
      <ArchitecturalDrawingLibrary />

      {/* Section 08 — Materiality & Environmental Response */}
      <EnvironmentalResponseSection />

      {/* Section 09 — Selected Architectural Projects */}
      <ArchitectureProjectsSection />

      {/* Section 10 — Architectural Enquiry */}
      <ArchitectureEnquirySection />
    </>
  );
}
