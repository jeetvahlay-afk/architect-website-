import { useSearchParams } from 'react-router-dom';
import { EnquiryForm } from '../components/EnquiryForm.jsx';
import { EditorialReveal } from '../components/MotionPrimitives.jsx';
import { PageMeta } from '../components/PageMeta.jsx';
import { PlaceholderNotice } from '../components/PlaceholderNotice.jsx';
import { ContactExpectationsAndFaq } from '../components/contact/ContactExpectationsAndFaq.jsx';
import { ContactHeroSection } from '../components/contact/ContactHeroSection.jsx';
import { PROJECTS_CATALOG } from '../data/projects.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category') ?? undefined;
  const requestedBrief = searchParams.get('brief') ?? undefined;
  const requestedProjectSlug = searchParams.get('project') ?? undefined;

  const linkedProject = requestedProjectSlug
    ? PROJECTS_CATALOG.find((item) => item.slug === requestedProjectSlug) ?? null
    : null;

  return (
    <>
      <PageMeta
        title="Contact & Project Consultation"
        description="Submit a validated construction, architecture, or interior design brief to RK Architect through our server-backed consultation workflow."
        path="/contact"
      />

      <ContactHeroSection />

      {/* Section 02 — Central Consultation Desk */}
      <section id="enquiry-desk" className="py-16 lg:py-24 bg-[#FAF8F4] text-[#231F1B]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          <PlaceholderNotice
            tone="light"
            message="Sample edition pending studio sign-off — verified studio email, direct telephone, and office location await official RK Architect approval. The server-backed brief form below is live."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Studio Channels & Privacy Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8 border-t border-[#231F1B]/18 pt-6">
              <EditorialReveal>
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A] mb-1">
                      Sample Placeholder Email
                    </p>
                    <p className="font-display text-2xl text-[#231F1B] break-all">
                      {SITE_CONFIG.contactPlaceholder.email}
                    </p>
                    <p className="text-xs text-[#6E655B] mt-1">
                      Awaiting verified domain mailbox confirmation before production launch.
                    </p>
                  </div>

                  <div className="border-t border-[#231F1B]/12 pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A] mb-1">
                      Direct Telephone & Office Address
                    </p>
                    <p className="text-sm text-[#524B43]">
                      {SITE_CONFIG.contactPlaceholder.phone}
                    </p>
                    <p className="text-xs text-[#6E655B] mt-1.5">
                      {SITE_CONFIG.contactPlaceholder.address} ·{' '}
                      {SITE_CONFIG.contactPlaceholder.hours}
                    </p>
                  </div>

                  <div className="border-t border-[#231F1B]/12 pt-5 space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A]">
                      Submission Privacy & Handling
                    </p>
                    <p className="text-xs leading-relaxed text-[#524B43]">
                      Enquiry fields are strictly validated on client and server (`POST /api/enquiry`),
                      protected against automated spam, and never shared with external third
                      parties. Only details required to assess your architectural brief are collected.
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

      <ContactExpectationsAndFaq />
    </>
  );
}
