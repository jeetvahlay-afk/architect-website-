import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { RevealLine } from '../components/ui/MotionPrimitives.jsx';
import { PageMeta } from '../components/layout/PageMeta.jsx';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be located on RK Architect."
        path="/404"
      />
      <section className="pt-[120px] pb-28 bg-[#FAF8F4] text-[#231F1B] min-h-[70vh] flex items-center blueprint-grid-light">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-6">
          <p className="font-mono text-xs text-[#8C6B4A] tabular-nums tracking-[0.2em]">404</p>
          <h1 className="font-display text-5xl sm:text-7xl font-light text-[#231F1B]">
            <RevealLine immediate>Page not found.</RevealLine>
          </h1>
          <p className="text-base text-[#524B43] max-w-md leading-relaxed">
            The address requested could not be found in the current RK Architect index.
          </p>
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-6 py-3 text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Return Home
            </Link>
            <Link
              to="/construction"
              className="text-sm font-medium text-[#231F1B] border-b border-[#8C6B4A]/55 hover:border-[#231F1B] pb-1 transition-colors"
            >
              Explore Construction
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
