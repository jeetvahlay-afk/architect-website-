import { EditorialReveal } from '../ui/MotionPrimitives.jsx';

export function AboutStorySection() {
  return (
    <section id="studio-manifesto" className="py-20 lg:py-28 bg-[#191613] text-[#FAF8F4]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A482] font-semibold">
                Who We Are
              </p>
              <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-[#FAF8F4]">
                Authorship carried from concept sketch to poured slab.
              </h2>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7 space-y-8 text-base sm:text-lg leading-relaxed text-[#FAF8F4]/80">
            <EditorialReveal delay={0.08}>
              <p>
                Architecture is often fractured between studios that draw ideas and contractors who
                simplify them under site pressure. RK Architect is structured to close that gap by
                treating spatial conception, structural load paths, material detailing, and execution
                sequencing as one continuous discipline.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.14}>
              <p className="text-[#FAF8F4]/68 text-base leading-relaxed">
                Whether commissioning a private residence, a commercial structure, or an architectural
                interior fit-out, the practice tests proportion through physical massing models and
                technical clarity before work begins on site — protecting the original calm and
                utility of the building across its entire lifecycle.
              </p>
            </EditorialReveal>

            <dl className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-white/12">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-[#C5A482] mb-1.5">
                  Core Focus
                </dt>
                <dd className="text-sm text-[#FAF8F4]">
                  Architecture, Structural Engineering & Construction
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-[#C5A482] mb-1.5">
                  Project Typologies
                </dt>
                <dd className="text-sm text-[#FAF8F4]">
                  Residences, Commercial Blocks & Interiors
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-[#C5A482] mb-1.5">
                  Working Principle
                </dt>
                <dd className="text-sm text-[#FAF8F4]">
                  1:1 Design-to-Site Accountability
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
