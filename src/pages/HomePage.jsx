import { useActiveSection } from '../hooks/useActiveSection.js';
import { HeroSection } from '../components/home/HeroSection.jsx';
import { DisciplineCardsSection } from '../components/home/DisciplineCardsSection.jsx';
import { AboutShowcaseSection } from '../components/home/AboutShowcaseSection.jsx';
import { SolutionsGridSection } from '../components/home/SolutionsGridSection.jsx';
import { ProjectsStripSection } from '../components/home/ProjectsStripSection.jsx';
import { TechnicalDrawingsSection } from '../components/home/TechnicalDrawingsSection.jsx';
import { ClosingArcSection } from '../components/home/ClosingArcSection.jsx';

/**
 * Thin homepage route composer assembling FK Architects showcase bands.
 */
export function HomePage() {
  useActiveSection();

  return (
    <div>
      <HeroSection />
      <DisciplineCardsSection />
      <AboutShowcaseSection />
      <SolutionsGridSection />
      <ProjectsStripSection />
      <TechnicalDrawingsSection />
      <ClosingArcSection />
    </div>
  );
}
