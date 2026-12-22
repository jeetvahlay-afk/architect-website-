import { PageMeta } from '../components/PageMeta.jsx';
import { AboutApproachSection } from '../components/about/AboutApproachSection.jsx';
import { AboutDisciplinesSection } from '../components/about/AboutDisciplinesSection.jsx';
import { AboutHeroSection } from '../components/about/AboutHeroSection.jsx';
import { AboutPhilosophySection } from '../components/about/AboutPhilosophySection.jsx';
import { AboutPracticeTransparencySection } from '../components/about/AboutPracticeTransparencySection.jsx';
import { AboutSelectedWorkSection } from '../components/about/AboutSelectedWorkSection.jsx';
import { AboutStorySection } from '../components/about/AboutStorySection.jsx';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About & Studio"
        description="Studio monograph, design convictions, working methodology, and transparent governance at RK Architect."
        path="/about"
      />

      <AboutHeroSection />

      <AboutStorySection />

      <AboutPhilosophySection />

      <AboutApproachSection />

      <AboutDisciplinesSection />

      <AboutPracticeTransparencySection />

      <AboutSelectedWorkSection />
    </>
  );
}
