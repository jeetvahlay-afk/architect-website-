import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useContentStore } from '../context/contentStore.js';
import { getGalleryStudyHref, toStudySlug } from '../data/divisions.js';
import { DivisionCtaBand } from '../components/divisions/DivisionCtaBand.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import '../styles/divisions.css';

const DIVISION_LABELS = {
  construction: 'Construction',
  architecture: 'Architecture',
  'interior-design': 'Interior Design',
};

/**
 * Unified detail page for both /projects/:slug and /studies/:division/:slug,
 * resolving live from ContentStore with 3 recommended works.
 */
export function ProjectDetailPage() {
  const { division, slug } = useParams();
  const { projects, galleries } = useContentStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [division, slug]);

  const projectMatch = !division ? projects.find((p) => p.slug === slug) : null;
  const divisionList = division ? galleries[division] || [] : [];
  const studyItem = division
    ? divisionList.find((g) => toStudySlug(g.title) === slug)
    : null;
  const studyMatch = studyItem
    ? {
        divisionSlug: division,
        divisionLabel: DIVISION_LABELS[division] || division,
        item: studyItem,
        related: divisionList.filter((g) => toStudySlug(g.title) !== slug).slice(0, 3),
      }
    : null;

  if (!projectMatch && !studyMatch) {
    return (
      <div className="korda">
        <section className="div-hero-light" aria-label="Study Not Found">
          <div className="div-inner">
            <h1 className="div-hero-h1" style={{ marginTop: 0 }}>
              Project not found.
            </h1>
            <p className="div-hero-lead">
              The requested project record is unavailable or has been moved.
            </p>
            <div style={{ marginTop: 28 }}>
              <Link to="/projects" className="div-btn-primary">
                <ArrowLeft size={14} strokeWidth={2} />
                <span>Back to Projects</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const isStudy = Boolean(studyMatch);
  const backTo = isStudy ? `/${studyMatch.divisionSlug}` : '/projects';
  const backLabel = isStudy ? `Back to ${studyMatch.divisionLabel}` : 'All Projects';

  const title = isStudy ? studyMatch.item.title : projectMatch.name;
  const subtitle = isStudy
    ? `${studyMatch.divisionLabel} Study`
    : projectMatch.subtitle;
  const heroImage = isStudy ? studyMatch.item.src : projectMatch.image;
  const desc = isStudy
    ? studyMatch.item.desc ||
      `${studyMatch.item.title} — ${studyMatch.divisionLabel.toLowerCase()} execution and material study in ${studyMatch.item.location}.`
    : projectMatch.desc;

  const specs = isStudy
    ? [
        { label: 'Location', value: studyMatch.item.location },
        { label: 'Discipline', value: studyMatch.divisionLabel },
        { label: 'Studio', value: 'FK Architects' },
      ]
    : [
        { label: 'Location', value: projectMatch.location },
        { label: 'Year', value: projectMatch.year },
        { label: 'Built Area', value: projectMatch.size },
        { label: 'Disciplines', value: projectMatch.categories.join(' · ') },
        { label: 'Project Code', value: projectMatch.code },
      ];

  const recommended = isStudy
    ? studyMatch.related.map((item) => ({
        key: item.title,
        to: getGalleryStudyHref(studyMatch.divisionSlug, item),
        image: item.src,
        title: item.title,
        meta: item.location,
        alt: `${item.title} — ${item.location}`,
      }))
    : projects
        .filter((p) => p.slug !== projectMatch.slug)
        .sort((a, b) => {
          const aMatch = a.categories.some((c) => projectMatch.categories.includes(c)) ? 1 : 0;
          const bMatch = b.categories.some((c) => projectMatch.categories.includes(c)) ? 1 : 0;
          return bMatch - aMatch;
        })
        .slice(0, 3)
        .map((item) => ({
          key: item.slug,
          to: `/projects/${item.slug}`,
          image: item.image,
          title: item.name,
          meta: `${item.year} · ${item.location}`,
          alt: `${item.name} — ${item.subtitle}`,
        }));

  return (
    <div className="korda">
      <section className="div-hero-light" aria-label={title}>
        <div className="div-inner">
          <Link to={backTo} className="proj-back-link">
            <ArrowLeft size={14} strokeWidth={1.9} />
            <span>{backLabel}</span>
          </Link>

          <div className="proj-detail-head">
            <h1 className="div-hero-h1" style={{ marginTop: 0 }}>
              {title}
            </h1>
            <p className="div-hero-lead" style={{ marginTop: 0 }}>
              {subtitle}
            </p>
          </div>

          <div className="proj-detail-hero-plate">
            <img src={heroImage} alt={`${title} — ${subtitle}`} decoding="async" fetchPriority="high" />
          </div>

          <div className="proj-detail-grid">
            <div className="proj-detail-narrative">
              <h2 className="div-title">Overview.</h2>
              <p className="proj-detail-desc">{desc}</p>
            </div>

            <dl className="proj-detail-specs">
              {specs.map((spec) => (
                <div key={spec.label} className="proj-spec-row">
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="div-section" aria-label="Recommended Projects">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Recommended Projects.</h2>
            </div>
            <p className="div-subtitle">
              Additional built studies across residential, interior, and civil construction.
            </p>
          </div>

          <div className="div-projects-grid" style={{ marginTop: 32 }}>
            {recommended.map((item, idx) => (
              <Reveal key={item.key} delay={idx * 0.05}>
                <Link
                  to={item.to}
                  className="div-project-card"
                  data-cursor-label="VIEW STUDY"
                >
                  <div className="div-project-thumb">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="div-project-bar">
                    <span>View More</span>
                    <ArrowUpRight size={13} strokeWidth={1.8} />
                  </div>
                  <div className="div-project-info">
                    <h3>{item.title}</h3>
                    <p className="div-project-meta">{item.meta}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DivisionCtaBand
        title="Plan a similar commission."
        subtitle="Speak with our architects and site engineers about your upcoming project."
      />
    </div>
  );
}
