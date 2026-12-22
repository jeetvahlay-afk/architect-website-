import { useActiveSection } from '../hooks/useActiveSection.js';
import { HeroSection } from '../components/home/HeroSection.jsx';
import { DisciplineCardsSection } from '../components/home/DisciplineCardsSection.jsx';
import { ProjectsStripSection } from '../components/home/ProjectsStripSection.jsx';
import { TechnicalDrawingsSection } from '../components/home/TechnicalDrawingsSection.jsx';
import { DesignToExecutionSection } from '../components/home/DesignToExecutionSection.jsx';
import { ServicesSection } from '../components/home/ServicesSection.jsx';
import { AboutShowcaseSection } from '../components/home/AboutShowcaseSection.jsx';
import { PartnersMarqueeSection } from '../components/home/PartnersMarqueeSection.jsx';
import { ContactSection } from '../components/home/ContactSection.jsx';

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
      <PartnersMarqueeSection />
      <ProjectsStripSection />
      <TechnicalDrawingsSection />
      <DesignToExecutionSection />
      <ServicesSection />
      <ContactSection />
    </div>
  );
}
