import { Link, useParams } from 'react-router-dom';

/**
 * Clean fallback route view for subpages not yet implemented in this phase.
 */
export function PlaceholderSectionPage({ title, eyebrow = 'SECTION UNDER CONSTRUCTION' }) {
  const { slug } = useParams();

  return (
    <section
      className="min-h-[75vh] flex items-center justify-center px-6 py-36 bg-[#f4f6fc] text-[#030638]"
      aria-label={title}
    >
      <div className="max-w-xl w-full border border-[#dde3f2] bg-white p-10 space-y-4">
        <p className="label text-[#000392]">{eyebrow}</p>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">
          {slug ? `${title}: ${slug}` : title}
        </h1>
        <p className="text-sm leading-relaxed text-[#4b5678]">
          Homepage and navigation are active. This secondary division route will be built next following the modular component structure.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold bg-[#000392] text-white"
          >
            ← Return to Homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
