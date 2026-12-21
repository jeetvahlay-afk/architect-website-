import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { projectCategories, projectsData } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProjectsPage() {
  useDocumentMeta({
    title: `Projects Archive | ${siteConfig.brandName}`,
    description:
      'Filterable portfolio of demonstration construction, architecture, and interior design studies by RK Architect.',
    canonicalPath: '/projects',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(
    projectCategories.includes(initialCategory) ? initialCategory : 'All'
  );
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const filteredProjects = useMemo(() => {
    let list = projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        project.category === selectedCategory ||
        project.tags.includes(selectedCategory);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [selectedCategory, query, sortBy]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <>
      <section className="band band--surface" style={{ paddingTop: 'calc(var(--nav-height) + 3.5rem)' }}>
        <div className="container">
          <span className="spec-label">Demonstration Archive</span>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)' }}>
            Selected Works &amp; Studies
          </h1>
          <p className="lead-text" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
            Concept visualizations across construction, architecture, and interior spatial craft.
            Verified completed client case studies will populate this index upon approval.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '1.25rem',
              paddingBottom: '2rem',
              marginBottom: '2.5rem',
              borderBottom: '1px solid var(--color-hairline)',
            }}
          >
            <div
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
              role="group"
              aria-label="Filter projects by category"
            >
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`btn ${selectedCategory === cat ? 'btn--primary' : 'btn--outline'}`}
                  style={{ minHeight: '40px', padding: '0.5rem 1rem' }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <label style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                <span className="sr-only">Search projects</span>
                <Search
                  size={15}
                  style={{ position: 'absolute', left: '0.75rem', color: 'var(--color-ink-subtle)' }}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search studies..."
                  style={{
                    minHeight: '40px',
                    padding: '0.5rem 0.75rem 0.5rem 2.25rem',
                    border: '1px solid var(--color-hairline-strong)',
                    background: 'var(--color-surface)',
                  }}
                />
              </label>

              <label>
                <span className="sr-only">Sort projects</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    minHeight: '40px',
                    padding: '0.5rem 0.75rem',
                    border: '1px solid var(--color-hairline-strong)',
                    background: 'var(--color-surface)',
                  }}
                >
                  <option value="default">Featured Order</option>
                  <option value="name-asc">Title (A-Z)</option>
                  <option value="name-desc">Title (Z-A)</option>
                </select>
              </label>
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <p style={{ color: 'var(--color-ink-muted)' }}>
              No demonstration studies match the current filter.
            </p>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
                gap: '2.5rem',
              }}
            >
              {filteredProjects.map((project) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="project-entry"
                >
                  <div className="project-entry__media">
                    <img
                      src={project.image}
                      alt={project.name}
                      width={1248}
                      height={832}
                      loading="lazy"
                    />
                  </div>
                  <div className="project-entry__meta">
                    <span>{project.category}</span>
                    <span>{project.area}</span>
                    <span>{project.status}</span>
                  </div>
                  <h2 className="project-entry__title">{project.name}</h2>
                  <p style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>
                    {project.summary}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
