import { useState } from 'react';
import { ConstructionStageStudio } from '../components/ConstructionStageStudio.jsx';
import { PageMeta } from '../components/PageMeta.jsx';
import { ConstructionEnquirySection } from '../components/construction/ConstructionEnquirySection.jsx';
import { ConstructionIntroHero } from '../components/construction/ConstructionIntroHero.jsx';
import { ConstructionMethodologySection } from '../components/construction/ConstructionMethodologySection.jsx';
import { ConstructionProjectsSection } from '../components/construction/ConstructionProjectsSection.jsx';
import { EnvelopeMaterialsSection } from '../components/construction/EnvelopeMaterialsSection.jsx';
import { QualityExecutionSection } from '../components/construction/QualityExecutionSection.jsx';
import { StructuralSystemsSection } from '../components/construction/StructuralSystemsSection.jsx';
import { TechnicalDrawingsSection } from '../components/construction/TechnicalDrawingsSection.jsx';

export function ConstructionPage() {
  const [stageId, setStageId] = useState(2);

  return (
    <>
      <PageMeta
        title="Construction & Structural Execution"
        description="Explore RK Architect's interactive 5-stage 3D building assembly with exploded axonometric views, structural systems, 8-phase construction methodology, envelope materials, and technical drawings."
        path="/construction"
      />

      {/* Section 01 — Structural Introduction */}
      <ConstructionIntroHero />

      {/* Section 02 — Interactive 3D Building Assembly (5 Stages + Exploded View + Callouts) */}
      <ConstructionStageStudio stageId={stageId} onStageChange={setStageId} />

      {/* Section 03 — Structural Systems & Load Transfer */}
      <StructuralSystemsSection />

      {/* Section 04 — Eight-Stage Construction Methodology */}
      <ConstructionMethodologySection />

      {/* Section 05 — Building Envelope & Materials */}
      <EnvelopeMaterialsSection />

      {/* Section 06 — Technical Drawings & Documentation */}
      <TechnicalDrawingsSection />

      {/* Section 07 — Construction Studies & Case Records */}
      <ConstructionProjectsSection />

      {/* Section 08 — Quality & Execution */}
      <QualityExecutionSection />

      {/* Section 09 — Construction Enquiry */}
      <ConstructionEnquirySection />
    </>
  );
}
