import { PROJECTS_CATALOG } from '../../data/projects.js';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';
import { PlaceholderNotice } from '../PlaceholderNotice.jsx';

export function ProjectsIntroSection() {
  const totalStudies = PROJECTS_CATALOG.length;
  const distinctCategories = Array.from(new Set(PROJECTS_CATALOG.map((p) => p.category)));

  return (
    <section
      aria-label="Projects Portfolio Introduction"
      className="pt-[68px] bg-[#FAF8F4] text-[#231F1B] blueprint-grid-light"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C6B4A]">
          <span>01 · Studio Archive &amp; Index</span>
          <span className="text-[#6E655B] tabular-nums">
            {String(totalStudies).padStart(2, '0')} Studies · {String(distinctCategories.length).padStart(2, '0')} Disciplines
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-display text-6xl sm:text-7xl lg:text-[5.5rem] font-light leading-[0.94] tracking-[-0.03em] text-[#231F1B]">
              <RevealLine immediate>Projects</RevealLine>
              <RevealLine immediate delay={0.07} className="italic text-[#6E563E]">
                &amp; Studies
              </RevealLine>
            </h1>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 space-y-4">
            <p className="text-sm sm:text-[15.5px] text-[#524B43] leading-relaxed">
              An architectural index organized across construction execution, spatial planning, and tactile interiors — documenting structural logic, site assemblies, and material restraint.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E655B]">
              Categories: {distinctCategories.join(' · ')}
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        <PlaceholderNotice tone="light" />
      </div>
    </section>
  );
}
