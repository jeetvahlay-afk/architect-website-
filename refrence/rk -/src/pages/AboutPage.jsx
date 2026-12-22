import { PageMeta } from '../components/layout/PageMeta.jsx';
import { SubSectionShell } from '../components/layout/SubSectionShell.jsx';
import { AboutApproachSection } from '../components/about/AboutApproachSection.jsx';
import { AboutDisciplinesSection } from '../components/about/AboutDisciplinesSection.jsx';
import { AboutHeroSection } from '../components/about/AboutHeroSection.jsx';
import { AboutPhilosophySection } from '../components/about/AboutPhilosophySection.jsx';
import { AboutPracticeTransparencySection } from '../components/about/AboutPracticeTransparencySection.jsx';
import { AboutSelectedWorkSection } from '../components/about/AboutSelectedWorkSection.jsx';
import { AboutStorySection } from '../components/about/AboutStorySection.jsx';
import { SUBSECTION_GROUPS } from '../data/siteConfig.js';
import { PAGE_META_BY_SECTION } from '../data/pageMeta.js';

export function AboutPage({ section = 'profile' }) {
  const meta = PAGE_META_BY_SECTION.about[section] ?? PAGE_META_BY_SECTION.about.profile;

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
