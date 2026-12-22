import { useSearchParams } from 'react-router-dom';
import { EnquiryForm } from '../components/EnquiryForm.jsx';
import { EditorialReveal } from '../components/MotionPrimitives.jsx';
import { PageMeta } from '../components/PageMeta.jsx';
import { SubSectionShell } from '../components/SubSectionShell.jsx';
import { ContactExpectationsAndFaq } from '../components/contact/ContactExpectationsAndFaq.jsx';
import { ContactHeroSection } from '../components/contact/ContactHeroSection.jsx';
import { PROJECTS_CATALOG } from '../data/projects.js';
import { SITE_CONFIG, SUBSECTION_GROUPS } from '../data/siteConfig.js';

const META_BY_SECTION = {
  desk: {
    title: 'Contact & Project Consultation',
    description:
      'Submit a validated construction, architecture, or interior design brief to RK Architect through our server-backed consultation workflow.',
    path: '/contact',
  },
  faq: {
    title: 'Consultation Process & FAQ',
    description:
      'Understand how RK Architect reviews briefs, schedules initial conversations, and prepares project dossiers.',
    path: '/contact/faq',
  },
};

export function ContactPage({ section = 'desk' }) {
  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category') ?? undefined;
  const requestedBrief = searchParams.get('brief') ?? undefined;
  const requestedProjectSlug = searchParams.get('project') ?? undefined;

  const linkedProject = requestedProjectSlug
    ? PROJECTS_CATALOG.find((item) => item.slug === requestedProjectSlug) ?? null
    : null;

  const meta = META_BY_SECTION[section] ?? META_BY_SECTION.desk;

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

            {/* Central Consultation Desk */}
            <section id="enquiry-desk" className="py-10 lg:py-14 bg-[#FAF8F4] text-[#231F1B]">
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  {/* Left Studio Channels & Privacy Summary */}
                  <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8 border-t border-[#231F1B]/18 pt-6">
                    <EditorialReveal>
                      <div className="space-y-6">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A] mb-1">
                            Consultation Hours
                          </p>
                          <p className="font-display text-2xl text-[#231F1B]">
                            Studio Desk &amp; Brief Review
                          </p>
                          <p className="text-xs text-[#6E655B] mt-1">
                            {SITE_CONFIG.verifiedContact.hours}
                          </p>
                        </div>

                        {(SITE_CONFIG.verifiedContact.email ||
                          SITE_CONFIG.verifiedContact.phone ||
                          SITE_CONFIG.verifiedContact.address) && (
                          <div className="border-t border-[#231F1B]/12 pt-5 space-y-2 text-sm text-[#524B43]">
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A]">
                              Direct Channels
                            </p>
                            {SITE_CONFIG.verifiedContact.email && (
                              <p>
                                <a
                                  href={`mailto:${SITE_CONFIG.verifiedContact.email}`}
                                  className="text-[#231F1B] hover:text-[#8C6B4A] transition-colors"
                                >
                                  {SITE_CONFIG.verifiedContact.email}
                                </a>
                              </p>
                            )}
                            {SITE_CONFIG.verifiedContact.phone && (
                              <p>
                                <a
                                  href={`tel:${SITE_CONFIG.verifiedContact.phone.replace(/\s+/g, '')}`}
                                  className="hover:text-[#231F1B] transition-colors"
                                >
                                  {SITE_CONFIG.verifiedContact.phone}
                                </a>
                              </p>
                            )}
                            {SITE_CONFIG.verifiedContact.address && (
                              <p className="text-xs text-[#6E655B]">
                                {SITE_CONFIG.verifiedContact.address}
                              </p>
                            )}
                          </div>
                        )}

                        <div className="border-t border-[#231F1B]/12 pt-5 space-y-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A]">
                            Submission Privacy &amp; Handling
                          </p>
                          <p className="text-xs leading-relaxed text-[#524B43]">
                            Submitted project briefs are validated directly by our studio desk and kept confidential. Share only the details needed for an initial architectural assessment.
                          </p>
                        </div>
                      </div>
                    </EditorialReveal>
                  </aside>

                  {/* Right Interactive Brief Form */}
                  <div className="lg:col-span-8">
                    <EnquiryForm
                      defaultCategory={requestedCategory}
                      defaultRequirements={requestedBrief}
                      linkedProject={linkedProject}
                    />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {section === 'faq' && <ContactExpectationsAndFaq />}
      </SubSectionShell>
    </>
  );
}
