import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DraftRule, EditorialReveal } from '../MotionPrimitives.jsx';

export function ProjectOverviewSection({ project }) {
  const overviewRows = [
    { label: 'Project Name', value: project.title },
    { label: 'Category', value: project.category },
    { label: 'Typology', value: project.typology },
    { label: 'Location', value: project.location },
    { label: 'Status', value: project.status },
    project.completionYear
      ? { label: 'Completion Year', value: String(project.completionYear) }
      : null,
    Array.isArray(project.disciplines) && project.disciplines.length > 0
      ? { label: 'Disciplines', value: project.disciplines.join(' · ') }
      : null,
  ].filter(Boolean);

  const specRows = Array.isArray(project.specifications)
    ? project.specifications.filter((spec) => spec && spec.label && spec.value)
    : [];

  const narrativeBlocks = [
    project.concept
      ? {
          eyebrow: '01 — Design Concept',
          heading: 'Architectural Intention',
          body: project.concept,
        }
      : null,
    project.narrative
      ? {
          eyebrow: '02 — Spatial Thesis',
          heading: 'Tectonic & Spatial Narrative',
          body: project.narrative,
        }
      : null,
    project.planningApproach
      ? {
          eyebrow: '03 — Spatial Planning',
          heading: 'Organization & Proportion',
          body: project.planningApproach,
        }
      : null,
    project.designChallenges
      ? {
          eyebrow: '04 — Resolution',
          heading: 'Site & Technical Restraint',
          body: project.designChallenges,
        }
      : null,
  ].filter(Boolean);

  return (
    <section className="py-16 lg:py-24 bg-[#FAF8F4] text-[#231F1B]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Project Dossier Ledger */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-[#EFEBE3] p-7 sm:p-9 space-y-8 border border-[#231F1B]/10">
            <div className="space-y-2 border-b border-[#231F1B]/12 pb-5">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
                Project Overview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#231F1B]">
                Dossier Metadata
              </h2>
            </div>

            <dl className="space-y-4">
              {overviewRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#231F1B]/10 pb-3"
                >
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#524B43]">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-right text-[#231F1B]">{row.value}</dd>
                </div>
              ))}
            </dl>

            {specRows.length > 0 && (
              <div className="space-y-4 pt-2">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#524B43] font-semibold">
                  Technical Record
                </p>
                <dl className="space-y-3">
                  {specRows.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 border-b border-[#231F1B]/8 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-xs text-[#524B43]">{spec.label}</dt>
                      <dd className="text-xs font-semibold text-right text-[#231F1B]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {project.relatedServicePath && (
              <div className="pt-2">
                <Link
                  to={project.relatedServicePath}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#231F1B] hover:text-[#8C6B4A] transition-colors"
                >
                  Explore {project.category} Practice
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </aside>

          {/* Right Editorial Narrative Sequence */}
          <div className="lg:col-span-8 space-y-12">
            <EditorialReveal>
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6B4A] font-semibold">
                  Design Concept & Discourse
                </p>
                <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] text-[#231F1B]">
                  Architectural thinking behind the built proposition.
                </h2>
              </div>
            </EditorialReveal>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
              {narrativeBlocks.map((block, idx) => (
                <EditorialReveal key={block.eyebrow} delay={0.05 * idx}>
                  <article className="space-y-3 border-t border-[#231F1B]/15 pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8C6B4A]">
                      {block.eyebrow}
                    </p>
                    <h3 className="font-display text-2xl text-[#231F1B]">{block.heading}</h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#524B43]">
                      {block.body}
                    </p>
                  </article>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>

        <DraftRule className="mt-16" />
      </div>
    </section>
  );
}
