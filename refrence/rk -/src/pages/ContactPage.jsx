import { useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/layout/PageMeta.jsx';
import { SubSectionShell } from '../components/layout/SubSectionShell.jsx';
import { ContactConsultationDesk } from '../components/contact/ContactConsultationDesk.jsx';
import { ContactExpectationsAndFaq } from '../components/contact/ContactExpectationsAndFaq.jsx';
import { ContactHeroSection } from '../components/contact/ContactHeroSection.jsx';
import { PAGE_META_BY_SECTION } from '../data/pageMeta.js';
import { PROJECTS_CATALOG } from '../data/projects.js';
import { SUBSECTION_GROUPS } from '../data/siteConfig.js';

export function ContactPage({ section = 'desk' }) {
  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category') ?? undefined;
  const requestedBrief = searchParams.get('brief') ?? undefined;
  const requestedProjectSlug = searchParams.get('project') ?? undefined;

  const linkedProject = requestedProjectSlug
    ? PROJECTS_CATALOG.find((item) => item.slug === requestedProjectSlug) ?? null
    : null;

  const meta = PAGE_META_BY_SECTION.contact[section] ?? PAGE_META_BY_SECTION.contact.desk;

  return (
    <>
      <PageMeta title={meta.title} description={meta.description} path={meta.path} />

      <SubSectionShell
        groupLabel={SUBSECTION_GROUPS.contact.label}
        subItems={SUBSECTION_GROUPS.contact.items}
        currentPath={meta.path}
        tone="light"
      >
        {section === 'desk' && (
          <>
            <ContactHeroSection />
            <ContactConsultationDesk
              defaultCategory={requestedCategory}
              defaultRequirements={requestedBrief}
              linkedProject={linkedProject}
            />
          </>
        )}

        {section === 'faq' && <ContactExpectationsAndFaq />}
      </SubSectionShell>
    </>
  );
}
