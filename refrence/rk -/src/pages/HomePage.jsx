import { HomeCinemaHero } from '../components/home/HomeCinemaHero.jsx';
import { PageMeta } from '../components/layout/PageMeta.jsx';
import { ScopeEstimator } from '../components/home/ScopeEstimator.jsx';
import { ArchitecturalDetails } from '../components/home/ArchitecturalDetails.jsx';
import { DesignPhilosophy } from '../components/home/DesignPhilosophy.jsx';
import { DesignToExecution } from '../components/home/DesignToExecution.jsx';
import { DisciplinesShowcase } from '../components/home/DisciplinesShowcase.jsx';
import { FinalEnquirySection } from '../components/home/FinalEnquirySection.jsx';
import { SignatureProjectsSection } from '../components/home/SignatureProjectsSection.jsx';
import { StudioApproach } from '../components/home/StudioApproach.jsx';
import { StudioIntroduction } from '../components/home/StudioIntroduction.jsx';

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Architecture, Structural Engineering & Construction"
        description="RK Architect — a full-bleed cinematic architectural practice uniting spatial planning, structural engineering, site-cast construction, and interior architecture."
        path="/"
      />

      {/* Section 01 — Pure-Black Full-Screen Cinematic Opening */}
      <HomeCinemaHero />

      {/* Section 02 — Asymmetric Studio Introduction */}
      <StudioIntroduction />

      {/* Section 03 — Oversized Signature Projects & Archive Ledger */}
      <SignatureProjectsSection />

      {/* Section 04 — Three Distinct Architectural Disciplines */}
      <DisciplinesShowcase />

      {/* Section 05 — Design Philosophy & Principles */}
      <DesignPhilosophy />

      {/* Section 06 — Design to Execution Sequence & Programme Estimator */}
      <DesignToExecution />
      <ScopeEstimator />

      {/* Section 07 — Selected Architectural Material Details */}
      <ArchitecturalDetails />

      {/* Section 08 — Studio Collaboration Approach */}
      <StudioApproach />

      {/* Section 09 — Full-Bleed Final Enquiry Experience */}
      <FinalEnquirySection />
    </>
  );
}
