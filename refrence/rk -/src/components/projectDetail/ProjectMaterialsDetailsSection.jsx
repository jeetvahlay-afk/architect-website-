import { EditorialReveal } from '../ui/MotionPrimitives.jsx';

export function ProjectMaterialsDetailsSection({ project }) {
  const materialNotes = Array.isArray(project.materialNotes) ? project.materialNotes : [];
  const fallbackMaterials = Array.isArray(project.materials) ? project.materials : [];
  const structuralInfo = project.structuralInfo ?? null;
  const stages = Array.isArray(project.developmentStages) ? project.developmentStages : [];

  const hasMaterialBlock = materialNotes.length > 0 || fallbackMaterials.length > 0 || structuralInfo;
  const hasStages = stages.length > 0;

  if (!hasMaterialBlock && !hasStages) {
    return null;
  }

  return (
    <section className="py-16 lg:py-24 bg-[#FAF8F4] text-[#231F1B]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
        {hasMaterialBlock && (
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <EditorialReveal>
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold mb-2">
                  Materials & Tectonic Details
                </p>
                <h2 className="font-display text-3xl sm:text-5xl leading-tight">
                  Material Expression & Structure
                </h2>
              </EditorialReveal>

              {structuralInfo && (
                <dl className="space-y-4 pt-4 border-t border-[#231F1B]/15">
                  {structuralInfo.system && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A] mb-1">
                        Structural System
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#231F1B]">
                        {structuralInfo.system}
                      </dd>
                    </div>
                  )}
                  {structuralInfo.lateralStrategy && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A] mb-1">
                        Lateral Stability
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#524B43]">
                        {structuralInfo.lateralStrategy}
                      </dd>
                    </div>
                  )}
                  {structuralInfo.envelopeAssembly && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.22em] text-[#8C6B4A] mb-1">
                        Envelope Junction
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#524B43]">
                        {structuralInfo.envelopeAssembly}
                      </dd>
                    </div>
                  )}
                </dl>
              )}
            </div>

            <div className="lg:col-span-7">
              {materialNotes.length > 0 ? (
                <div className="divide-y divide-[#231F1B]/15 border-y border-[#231F1B]/15">
                  {materialNotes.map((mat) => (
                    <div
                      key={mat.name}
                      className="grid sm:grid-cols-12 gap-4 py-6 items-baseline"
                    >
                      <div className="sm:col-span-4">
                        <h3 className="font-display text-2xl text-[#231F1B]">{mat.name}</h3>
                      </div>
                      <div className="sm:col-span-4">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C6B4A] font-semibold">
                          {mat.role}
                        </p>
                      </div>
                      <div className="sm:col-span-4">
                        <p className="text-sm text-[#524B43]">{mat.finish}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-3">
                  {fallbackMaterials.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 border border-[#231F1B]/20 text-sm text-[#231F1B]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {hasStages && (
          <div className="border-t border-[#231F1B]/15 pt-16 space-y-10">
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-2">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
                  Project Development
                </p>
                <h2 className="font-display text-3xl sm:text-4xl">
                  From Concept Proposition to Built Sequence
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <p className="text-xs text-[#524B43]">
                  Typological study sequence outlined for architectural and execution coordination.
                </p>
              </div>
            </div>

            <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stages.map((item) => (
                <li key={item.step} className="border-t-2 border-[#231F1B] pt-5 space-y-2.5">
                  <span className="font-mono text-xs text-[#8C6B4A] tracking-[0.2em]">
                    STAGE {item.step}
                  </span>
                  <h3 className="font-display text-2xl text-[#231F1B]">{item.stage}</h3>
                  <p className="text-sm leading-relaxed text-[#524B43]">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
