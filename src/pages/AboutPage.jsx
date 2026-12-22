import { PageMeta } from '../components/PageMeta.jsx';
import { SubSectionShell } from '../components/SubSectionShell.jsx';
import { AboutApproachSection } from '../components/about/AboutApproachSection.jsx';
import { AboutDisciplinesSection } from '../components/about/AboutDisciplinesSection.jsx';
import { AboutHeroSection } from '../components/about/AboutHeroSection.jsx';
import { AboutPhilosophySection } from '../components/about/AboutPhilosophySection.jsx';
import { AboutPracticeTransparencySection } from '../components/about/AboutPracticeTransparencySection.jsx';
import { AboutSelectedWorkSection } from '../components/about/AboutSelectedWorkSection.jsx';
import { AboutStorySection } from '../components/about/AboutStorySection.jsx';
import { SUBSECTION_GROUPS } from '../data/siteConfig.js';

const META_BY_SECTION = {
  profile: {
    title: 'Studio Profile & Manifesto',
    description:
      'Studio monograph introducing RK Architect across architecture, structural engineering, and construction.',
    path: '/about',
  },
  philosophy: {
    title: 'Design Philosophy & Methodology',
    description:
      'Working architectural convictions and 5-phase methodology from feasibility to site execution.',
    path: '/about/philosophy',
  },
  governance: {
    title: 'Studio Disciplines & Governance',
    description:
      'Core capabilities ledger and verified-only governance disclosures at RK Architect.',
    path: '/about/governance',
  },
  work: {
    title: 'Selected Work & Consultation',
    description:
      'Curated typological studies and studio consultation pathways at RK Architect.',
    path: '/about/work',
  },
};

export function AboutPage({ section = 'profile' }) {
  const meta = META_BY_SECTION[section] ?? META_BY_SECTION.profile;

  return (
    <>
      <PageMeta title={meta.title} description={meta.description} path={meta.path} />

      <SubSectionShell
        groupLabel={SUBSECTION_GROUPS.about.label}
        subItems={SUBSECTION_GROUPS.about.items}
        currentPath={meta.path}
        tone="light"
      >
        {section === 'profile' && (
          <>
            <AboutHeroSection />
            <AboutStorySection />
          </>
        )}

        {section === 'philosophy' && (
          <>
            <AboutPhilosophySection />
            <AboutApproachSection />
          </>
        )}

        {section === 'governance' && (
          <>
            <AboutDisciplinesSection />
            <AboutPracticeTransparencySection />
          </>
        )}

        {section === 'work' && <AboutSelectedWorkSection />}
      </SubSectionShell>
    </>
  );
}
