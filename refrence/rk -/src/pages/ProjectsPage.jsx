import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/layout/PageMeta.jsx';
import { SubSectionShell } from '../components/layout/SubSectionShell.jsx';
import { CategoryExplorationSection } from '../components/projects/CategoryExplorationSection.jsx';
import { EditorialProjectGrid } from '../components/projects/EditorialProjectGrid.jsx';
import { FeaturedProjectSpotlight } from '../components/projects/FeaturedProjectSpotlight.jsx';
import { PortfolioClosingSection } from '../components/projects/PortfolioClosingSection.jsx';
import { ProjectsIntroSection } from '../components/projects/ProjectsIntroSection.jsx';
import { PROJECTS_CATALOG } from '../data/projects.js';
import { PAGE_META_BY_SECTION, PROJECT_CATEGORY_NAMES } from '../data/pageMeta.js';
import { SUBSECTION_GROUPS } from '../data/siteConfig.js';
import { filterAndSortProjects } from '../lib/portfolio.js';

export function ProjectsPage({ section = 'archive' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const validParam = PROJECT_CATEGORY_NAMES.includes(paramCategory) ? paramCategory : 'All';

  const [category, setCategory] = useState(validParam);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setCategory(validParam);
  }, [validParam]);

  const categoriesWithCounts = useMemo(
    () =>
      PROJECT_CATEGORY_NAMES.map((name) => ({
        name,
        count:
          name === 'All'
            ? PROJECTS_CATALOG.length
            : PROJECTS_CATALOG.filter((p) => p.category === name).length,
      })),
    [],
  );

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    if (nextCategory === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: nextCategory }, { replace: true });
    }
  };

  const handleReset = () => {
    setSearchQuery('');
    setSortBy('featured');
    handleCategoryChange('All');
  };

  const results = useMemo(
    () => filterAndSortProjects(PROJECTS_CATALOG, { category, searchQuery, sortBy }),
    [category, searchQuery, sortBy],
  );

  const meta = PAGE_META_BY_SECTION.projects[section] ?? PAGE_META_BY_SECTION.projects.archive;

  return (
    <>
      <PageMeta title={meta.title} description={meta.description} path={meta.path} />

      <SubSectionShell
        groupLabel={SUBSECTION_GROUPS.projects.label}
        subItems={SUBSECTION_GROUPS.projects.items}
        currentPath={meta.path}
        tone="light"
      >
        {section === 'archive' && (
          <>
            <ProjectsIntroSection />
            <EditorialProjectGrid
              categories={categoriesWithCounts}
              category={category}
              onCategoryChange={handleCategoryChange}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              results={results}
              onReset={handleReset}
            />
          </>
        )}

        {section === 'featured' && (
          <>
            <FeaturedProjectSpotlight />
            <PortfolioClosingSection />
          </>
        )}

        {section === 'categories' && (
          <>
            <CategoryExplorationSection onSelectCategory={handleCategoryChange} />
            <PortfolioClosingSection />
          </>
        )}
      </SubSectionShell>
    </>
  );
}
