import { useState } from 'react';
import { ConstructionStageStudio } from '../components/ConstructionStageStudio.jsx';
import { PageMeta } from '../components/PageMeta.jsx';
import { ConstructionEnquirySection } from '../components/construction/ConstructionEnquirySection.jsx';
import { ConstructionIntroHero } from '../components/construction/ConstructionIntroHero.jsx';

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

      {/* Section 03 — Construction Enquiry */}
      <ConstructionEnquirySection />
    </>
  );
}
