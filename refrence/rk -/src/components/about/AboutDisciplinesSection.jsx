import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EditorialReveal } from '../ui/MotionPrimitives.jsx';
import { PRIMARY_SERVICES } from '../../data/siteConfig.js';

export function AboutDisciplinesSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F4] text-[#231F1B]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C6B4A] font-semibold">
                Capabilities & Scope
              </p>
              <h2 className="font-display text-3xl sm:text-5xl leading-tight">
                Integrated Studio Disciplines
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43]">
              Each discipline connects seamlessly into the wider building program.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#231F1B]/15 border-y border-[#231F1B]/15">
          {PRIMARY_SERVICES.map((service, idx) => (
            <EditorialReveal key={service.index} delay={idx * 0.05}>
              <Link
                to={service.destination}
                className="group grid lg:grid-cols-12 gap-6 py-8 items-baseline hover:bg-[#EFEBE3]/55 px-3 sm:px-5 -mx-3 sm:-mx-5 transition-colors"
              >
                <div className="lg:col-span-1">
                  <span className="font-mono text-xs text-[#8C6B4A] tracking-[0.22em]">
                    {service.index}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
                    {service.title}
                  </h3>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm text-[#524B43] leading-relaxed">{service.summary}</p>
                </div>
                <div className="lg:col-span-2 flex lg:justify-end">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#231F1B] group-hover:text-[#8C6B4A] transition-colors">
                    {service.statusLabel}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
