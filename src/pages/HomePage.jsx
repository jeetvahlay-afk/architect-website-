import { Suspense, lazy } from 'react';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { HeroSection } from '../components/home/HeroSection.jsx';
import { DisciplineCardsSection } from '../components/home/DisciplineCardsSection.jsx';

const lazySection = (loader, name) =>
  lazy(() => loader().then((mod) => ({ default: mod[name] })));

const AboutShowcaseSection = lazySection(
  () => import('../components/home/AboutShowcaseSection.jsx'),
  'AboutShowcaseSection'
);
const PartnersMarqueeSection = lazySection(
  () => import('../components/home/PartnersMarqueeSection.jsx'),
  'PartnersMarqueeSection'
);
const ProjectsStripSection = lazySection(
  () => import('../components/home/ProjectsStripSection.jsx'),
  'ProjectsStripSection'
);
const TechnicalDrawingsSection = lazySection(
  () => import('../components/home/TechnicalDrawingsSection.jsx'),
  'TechnicalDrawingsSection'
);
const DesignToExecutionSection = lazySection(
  () => import('../components/home/DesignToExecutionSection.jsx'),
  'DesignToExecutionSection'
);
const ServicesSection = lazySection(
  () => import('../components/home/ServicesSection.jsx'),
  'ServicesSection'
);
const ContactSection = lazySection(
  () => import('../components/home/ContactSection.jsx'),
  'ContactSection'
);

/**
 * Thin homepage route composer assembling FK Architects showcase bands.
 */
export function HomePage() {
  useActiveSection();

  return (
    <div>
      <HeroSection />
      <DisciplineCardsSection />
      <Suspense fallback={null}>
        <AboutShowcaseSection />
        <PartnersMarqueeSection />
        <ProjectsStripSection />
        <TechnicalDrawingsSection />
        <DesignToExecutionSection />
        <ServicesSection />
        <ContactSection />
      </Suspense>
    </div>
  );
}
