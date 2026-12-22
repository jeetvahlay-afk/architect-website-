import { SITE_CONFIG } from '../../data/siteConfig.js';
import { EditorialReveal } from '../ui/MotionPrimitives.jsx';
import { EnquiryForm } from './EnquiryForm.jsx';

export function ContactConsultationDesk({
  defaultCategory,
  defaultRequirements,
  linkedProject = null,
}) {
  const { verifiedContact } = SITE_CONFIG;

  return (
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
                  <p className="text-xs text-[#6E655B] mt-1">{verifiedContact.hours}</p>
                </div>

                {(verifiedContact.email || verifiedContact.phone || verifiedContact.address) && (
                  <div className="border-t border-[#231F1B]/12 pt-5 space-y-2 text-sm text-[#524B43]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A]">
                      Direct Channels
                    </p>
                    {verifiedContact.email && (
                      <p>
                        <a
                          href={`mailto:${verifiedContact.email}`}
                          className="text-[#231F1B] hover:text-[#8C6B4A] transition-colors"
                        >
                          {verifiedContact.email}
                        </a>
                      </p>
                    )}
                    {verifiedContact.phone && (
                      <p>
                        <a
                          href={`tel:${verifiedContact.phone.replace(/\s+/g, '')}`}
                          className="hover:text-[#231F1B] transition-colors"
                        >
                          {verifiedContact.phone}
                        </a>
                      </p>
                    )}
                    {verifiedContact.address && (
                      <p className="text-xs text-[#6E655B]">{verifiedContact.address}</p>
                    )}
                  </div>
                )}

                <div className="border-t border-[#231F1B]/12 pt-5 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A]">
                    Submission Privacy &amp; Handling
                  </p>
                  <p className="text-xs leading-relaxed text-[#524B43]">
                    Submitted project briefs are validated directly by our studio desk and kept
                    confidential. Share only the details needed for an initial architectural
                    assessment.
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </aside>

          {/* Right Interactive Brief Form */}
          <div className="lg:col-span-8">
            <EnquiryForm
              defaultCategory={defaultCategory}
              defaultRequirements={defaultRequirements}
              linkedProject={linkedProject}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
