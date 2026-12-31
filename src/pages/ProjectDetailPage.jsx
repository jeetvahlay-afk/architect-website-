import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download, Eye, FileText, X } from 'lucide-react';
import { useContentStore } from '../context/contentStore.js';
import { getGalleryStudyHref, toStudySlug } from '../data/divisions.js';
import { Reveal } from '../components/ui/Reveal.jsx';
import '../styles/divisions.css';

const DIVISION_LABELS = {
  construction: 'Developments',
  architecture: 'Architecture',
  'interior-design': 'Interior',
};

function getNarrativeHeading(categories = []) {
  if (categories.includes('Developments')) {
    return 'Disciplined Site Engineering';
  }
  if (categories.includes('Interior')) {
    return 'Materiality, Light & Joinery';
  }
  return 'Spatial Proportion & Context';
}

const DEMO_BROCHURE_DOC = {
  name: 'JP-build_tech-Brochure.pdf',
  label: 'Brochure',
  dataUrl: '/assets/demo-brochure.pdf',
};

function isImageDocument(doc) {
  const url = (doc?.dataUrl || '').toLowerCase();
  const name = (doc?.name || '').toLowerCase();
  return (
    url.startsWith('data:image/') ||
    /\.(png|jpe?g|webp|gif|svg)(\?|$)/.test(name) ||
    /\.(png|jpe?g|webp|gif|svg)(\?|$)/.test(url)
  );
}

function isPdfDocument(doc) {
  const url = (doc?.dataUrl || '').toLowerCase();
  const name = (doc?.name || '').toLowerCase();
  return url.startsWith('data:application/pdf') || /\.pdf(\?|$)/.test(name) || /\.pdf(\?|$)/.test(url);
}

/**
 * Unified editorial case-study page for /projects/:slug and /studies/:division/:slug
 * featuring a sticky specification sidebar, stacked architectural plates, and prev/next navigation.
 */
export function ProjectDetailPage() {
  const { division, slug } = useParams();
  const { projects, galleries } = useContentStore();
  const [previewDoc, setPreviewDoc] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [division, slug]);

  useEffect(() => {
    if (!previewDoc) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewDoc]);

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
        ...(projectMatch.size ? [{ label: 'Built-Up Area', value: projectMatch.size }] : []),
        { label: 'Location', value: projectMatch.location },
        ...(projectMatch.year ? [{ label: 'Year', value: projectMatch.year }] : []),
        { label: 'Scope', value: projectMatch.categories.join(' · ') },
        { label: 'Project Code', value: projectMatch.code },
      ];

  const customGallery = Array.isArray(
    isStudy ? studyMatch.item.gallery : projectMatch.gallery
  )
    ? (isStudy ? studyMatch.item.gallery : projectMatch.gallery).filter(
        (src) => src && src !== heroImage
      )
    : [];

  const customDocuments = Array.isArray(
    isStudy ? studyMatch.item.documents : projectMatch.documents
  )
    ? (isStudy ? studyMatch.item.documents : projectMatch.documents).filter(
        (doc) => doc && doc.name && doc.dataUrl
      )
    : [];

  const documents = customDocuments.length > 0 ? customDocuments : [DEMO_BROCHURE_DOC];

  const stackedPlates = customGallery.map((src, idx) => ({
    src,
    alt: `${title} — View ${idx + 2}`,
  }));

  const narrativeHeading = getNarrativeHeading(categories);

  const relatedSameCategory = isStudy
    ? []
    : projects.filter(
        (p) =>
          p.slug !== projectMatch.slug &&
          p.categories.some((c) => projectMatch.categories.includes(c))
      );

  const recommendedProjects = isStudy
    ? []
    : [
        ...relatedSameCategory,
        ...projects.filter(
          (p) =>
            p.slug !== projectMatch.slug &&
            !relatedSameCategory.some((r) => r.slug === p.slug)
        ),
      ].slice(0, 3);

  const recommended = isStudy
    ? studyMatch.related.map((item) => ({
        key: item.title,
        to: getGalleryStudyHref(studyMatch.divisionSlug, item),
        image: item.src,
        title: item.title,
        meta: item.location,
        alt: `${item.title} — ${item.location}`,
      }))
    : recommendedProjects.map((item) => ({
        key: item.slug,
        to: `/projects/${item.slug}`,
        image: item.image,
        title: item.name,
        meta: [item.subtitle, item.location].filter(Boolean).join(' · '),
        alt: `${item.name} — ${item.subtitle}`,
      }));

  return (
    <div className="korda">
      <section className="proj-case-section" aria-label={title}>
        <div className="div-inner">
          {/* Top Bar: All Projects */}
          <div className="proj-topbar">
            <Link to={backTo} className="proj-back-link">
              <ArrowLeft size={14} strokeWidth={1.9} />
              <span>{backLabel}</span>
            </Link>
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

              {documents.length > 0 && (
                <div className="proj-docs-block">
                  <span className="proj-docs-label">Brochures &amp; Documents</span>
                  <div className="proj-docs-list">
                    {documents.map((doc, idx) => {
                      const docLabel = doc.label?.trim() || doc.name;
                      return (
                        <div key={`${doc.name}-${idx}`} className="proj-doc-row">
                          <span className="proj-doc-link-left">
                            <FileText size={14} aria-hidden="true" />
                            <span>{docLabel}</span>
                          </span>
                          <div className="proj-doc-actions">
                            <button
                              type="button"
                              className="proj-doc-action-btn"
                              onClick={() => setPreviewDoc(doc)}
                              aria-label={`Preview ${docLabel}`}
                              title="Preview"
                            >
                              <Eye size={14} aria-hidden="true" />
                            </button>
                            <a
                              href={doc.dataUrl}
                              download={doc.name}
                              className="proj-doc-action-btn is-primary"
                              aria-label={`Download ${docLabel}`}
                              title="Download"
                            >
                              <Download size={14} aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <Link to="/contact" className="proj-sidebar-cta">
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

              {stackedPlates.length > 0 && (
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
              )}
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

      {previewDoc && (
        <div
          className="proj-doc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewDoc.label?.trim() || previewDoc.name}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewDoc(null);
          }}
        >
          <div className="proj-doc-modal">
            <div className="proj-doc-modal-head">
              <div className="proj-doc-modal-title-wrap">
                <FileText size={16} aria-hidden="true" />
                <h3>{previewDoc.label?.trim() || previewDoc.name}</h3>
              </div>
              <div className="proj-doc-modal-actions">
                <a
                  href={previewDoc.dataUrl}
                  download={previewDoc.name}
                  className="proj-doc-modal-download"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="proj-doc-modal-close"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close document preview"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="proj-doc-modal-body">
              {isImageDocument(previewDoc) ? (
                <img
                  src={previewDoc.dataUrl}
                  alt={previewDoc.label?.trim() || previewDoc.name}
                  className="proj-doc-preview-img"
                />
              ) : isPdfDocument(previewDoc) ? (
                <iframe
                  src={previewDoc.dataUrl}
                  title={previewDoc.label?.trim() || previewDoc.name}
                  className="proj-doc-preview-frame"
                />
              ) : (
                <div className="proj-doc-preview-fallback">
                  <FileText size={28} aria-hidden="true" />
                  <p>Preview is not available for this file type ({previewDoc.name}).</p>
                  <a
                    href={previewDoc.dataUrl}
                    download={previewDoc.name}
                    className="proj-doc-modal-download"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>Download {previewDoc.name}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
