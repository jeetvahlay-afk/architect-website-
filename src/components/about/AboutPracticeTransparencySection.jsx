import { EditorialReveal } from '../MotionPrimitives.jsx';
import { STUDIO_STANDARDS } from '../../data/siteConfig.js';

const GOVERNANCE_RECORDS = [
  {
    code: 'REC-01',
    title: 'Leadership & Studio Team',
    status: 'Verified Profiles Pending Sign-Off',
    description:
      'Rather than publishing synthetic team placeholders, principal biographies, academic credentials, and role allocations are held in review until directly signed off by RK Architect leadership.',
  },
  {
    code: 'REC-02',
    title: 'Practice History & Studio Office',
    status: 'Official Publication Pending',
    description:
      'Verified founding year, statutory studio street address, and direct studio photography will populate this section upon client sign-off of the production archive.',
  },
  {
    code: 'REC-03',
    title: 'Statutory Registrations & Quality Governance',
    status: 'Verified Disclosures Only',
    description:
      'RK Architect publishes only verifiable engineering registrations, testing protocols, and inspection standards confirmed for the specific commission jurisdiction.',
  },
];

export function AboutPracticeTransparencySection() {
  return (
    <section className="py-20 lg:py-28 bg-[#141210] text-[#FAF8F4]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="grid lg:grid-cols-12 gap-10 items-end border-b border-white/12 pb-8">
          <div className="lg:col-span-7 space-y-2">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#C5A482] font-semibold">
                Practice Integrity & Standards
              </p>
              <h2 className="font-display text-3xl sm:text-5xl leading-tight text-[#FAF8F4]">
                Transparent Governance & Operational Benchmarks
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-xs leading-relaxed text-[#FAF8F4]/65">
              Zero fabricated years in practice, unverified headcounts, or generic marketing claims.
            </p>
          </div>
        </div>

        {/* Process & Discipline Standards Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STUDIO_STANDARDS.map((item, idx) => (
            <EditorialReveal key={item.label} delay={idx * 0.05}>
              <div className="border-t border-white/15 pt-5 space-y-1.5">
                <p className="font-display text-4xl sm:text-5xl font-light text-[#C5A482] tabular-nums">
                  {item.value}
                </p>
                <p className="text-sm font-medium text-[#FAF8F4]">{item.label}</p>
                <p className="text-xs text-[#FAF8F4]/55">{item.note}</p>
              </div>
            </EditorialReveal>
          ))}
        </div>

        {/* Explicit Verified-Pending Slots for Team / History / Credentials */}
        <div className="grid md:grid-cols-3 gap-8 pt-4">
          {GOVERNANCE_RECORDS.map((record, idx) => (
            <EditorialReveal key={record.code} delay={idx * 0.06}>
              <article className="border border-white/12 bg-[#1A1714] p-6 sm:p-7 space-y-4 h-full">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A482]">
                    {record.code}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#FAF8F4]/55">
                    {record.status}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-[#FAF8F4]">{record.title}</h3>
                <p className="text-sm leading-relaxed text-[#FAF8F4]/72">{record.description}</p>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
