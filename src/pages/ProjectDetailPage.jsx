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

const CATEGORY_TO_GALLERY = {
  Architecture: 'architecture',
  'Interior Design': 'interior-design',
  Construction: 'construction',
};

function getNarrativeHeading(categories = []) {
  if (categories.includes('Construction')) {
    return 'Disciplined Site Engineering';
  }
  if (categories.includes('Interior Design')) {
    return 'Materiality, Light & Joinery';
  }
  return 'Spatial Proportion & Context';
}

/**
 * Unified editorial case-study page for /projects/:slug and /studies/:division/:slug
 * featuring a sticky specification sidebar, stacked architectural plates, and prev/next navigation.
 */
export function ProjectDetailPage() {
  const { division, slug } = useParams();
  const { projects, galleries } = useContentStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [division, slug]);

  const projectIdx = !division ? projects.findIndex((p) => p.slug === slug) : -1;
  const projectMatch = projectIdx >= 0 ? projects[projectIdx] : null;

  const divisionList = division ? galleries[division] || [] : [];
  const studyIdx = division
    ? divisionList.findIndex((g) => toStudySlug(g.title) === slug)
    : -1;
  const studyItem = studyIdx >= 0 ? divisionList[studyIdx] : null;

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

  // Prev / Next links
  const activeList = isStudy ? divisionList : projects;
  const activeIdx = isStudy ? studyIdx : projectIdx;
  const prevItem =
    activeList.length > 1
      ? activeList[(activeIdx - 1 + activeList.length) % activeList.length]
      : null;
  const nextItem =
    activeList.length > 1
      ? activeList[(activeIdx + 1) % activeList.length]
      : null;

  const prevTo = prevItem
    ? isStudy
      ? getGalleryStudyHref(studyMatch.divisionSlug, prevItem)
      : `/projects/${prevItem.slug}`
    : null;
  const nextTo = nextItem
    ? isStudy
      ? getGalleryStudyHref(studyMatch.divisionSlug, nextItem)
      : `/projects/${nextItem.slug}`
    : null;

  const title = isStudy ? studyMatch.item.title : projectMatch.name;
  const subtitle = isStudy
    ? `${studyMatch.divisionLabel} Study`
    : projectMatch.subtitle;
  const heroImage = isStudy ? studyMatch.item.src : projectMatch.image;
  const desc = isStudy
    ? studyMatch.item.desc ||
      `${studyMatch.item.title} — ${studyMatch.divisionLabel.toLowerCase()} execution and material study in ${studyMatch.item.location}.`
    : projectMatch.desc;

  const categories = isStudy
    ? [studyMatch.divisionLabel]
    : projectMatch.categories;

  const specs = isStudy
    ? [
        { label: 'Discipline', value: studyMatch.divisionLabel },
        { label: 'Location', value: studyMatch.item.location },
        { label: 'Studio', value: 'JP build_tech' },
      ]
    : [
        { label: 'Discipline', value: projectMatch.subtitle },
        { label: 'Built-Up Area', value: projectMatch.size },
        { label: 'Location', value: projectMatch.location },
        { label: 'Year', value: projectMatch.year },
        { label: 'Scope', value: projectMatch.categories.join(' · ') },
        { label: 'Project Code', value: projectMatch.code },
      ];

  const primaryGalleryKey = isStudy
    ? studyMatch.divisionSlug
    : CATEGORY_TO_GALLERY[projectMatch.categories[0]] || 'architecture';

  const galleryPool = (galleries[primaryGalleryKey] || [])
    .filter((item) => item.src !== heroImage)
    .slice(0, 3);

  const stackedPlates = [
    { src: heroImage, alt: `${title} — Primary View` },
    ...galleryPool.map((item) => ({
      src: item.src,
      alt: `${item.title} — ${item.location}`,
    })),
  ];

  const narrativeHeading = getNarrativeHeading(categories);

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
      <section className="proj-case-section" aria-label={title}>
        <div className="div-inner">
          {/* Top Bar: All Projects + Prev / Next */}
          <div className="proj-topbar">
            <Link to={backTo} className="proj-back-link">
              <ArrowLeft size={14} strokeWidth={1.9} />
              <span>{backLabel}</span>
            </Link>

            {(prevTo || nextTo) && (
              <div className="proj-prev-next">
                {prevTo && (
                  <Link to={prevTo} className="proj-pn-link">
                    Prev
                  </Link>
                )}
                {nextTo && (
                  <Link to={nextTo} className="proj-pn-link">
                    Next
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* 2-Column Sticky Editorial Split */}
          <div className="proj-split-layout">
            {/* Left Sticky Specification Card */}
            <aside className="proj-sticky-card">
              <h1 className="proj-sidebar-title">{title}</h1>
              <p className="proj-sidebar-desc">{desc}</p>

              <dl className="proj-detail-specs">
                {specs.map((spec) => (
                  <div key={spec.label} className="proj-spec-row">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <Link to="/#contact" className="proj-sidebar-cta">
                <span>Discuss a Similar Project</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </Link>
            </aside>

            {/* Right Main Visual & Narrative Column */}
            <div className="proj-main-col">
              <div className="proj-main-hero-plate">
                <img
                  src={heroImage}
                  alt={`${title} — ${subtitle}`}
                  decoding="async"
                  fetchPriority="high"
                />
              </div>

              <div className="proj-narrative-block">
                <h2 className="div-title">{narrativeHeading}</h2>
                <p className="proj-narrative-p">{desc}</p>
                <p className="proj-narrative-p">
                  Delivered through JP build_tech&apos;s integrated studio workflow — uniting architectural massing, bespoke interior detailing, and disciplined civil execution under one accountable team from concept to handover.
                </p>
              </div>

              <div className="proj-stacked-plates">
                {stackedPlates.map((plate, idx) => (
                  <Reveal key={`${plate.src}-${idx}`} delay={idx * 0.05} className="proj-stack-plate">
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore More Built Projects */}
      <section className="div-section is-tinted" aria-label="Explore More Built Projects">
        <div className="div-inner">
          <div className="div-head">
            <div>
              <h2 className="div-title">Explore More Built Projects.</h2>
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
