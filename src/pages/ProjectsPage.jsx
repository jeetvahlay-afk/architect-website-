import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta.jsx';
import { CategoryExplorationSection } from '../components/projects/CategoryExplorationSection.jsx';
import { EditorialProjectGrid } from '../components/projects/EditorialProjectGrid.jsx';
import { FeaturedProjectSpotlight } from '../components/projects/FeaturedProjectSpotlight.jsx';
import { PortfolioClosingSection } from '../components/projects/PortfolioClosingSection.jsx';
import { ProjectsIntroSection } from '../components/projects/ProjectsIntroSection.jsx';
import { PROJECTS_CATALOG } from '../data/projects.js';
import { filterAndSortProjects } from '../lib/portfolio.js';

const CATEGORY_NAMES = ['All', 'Construction', 'Architecture', 'Interior Design'];

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const validParam = CATEGORY_NAMES.includes(paramCategory) ? paramCategory : 'All';

  const [category, setCategory] = useState(validParam);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setCategory(validParam);
  }, [validParam]);

  const categoriesWithCounts = useMemo(
    () =>
      CATEGORY_NAMES.map((name) => ({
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

  return (
    <>
      <PageMeta
        title="Projects & Study Archive"
        description="Filter, search, and inspect RK Architect's asymmetric architectural portfolio archive across Construction, Architecture, and Interior Design."
        path="/projects"
      />

      {/* Section 01 — Editorial Portfolio Introduction */}
      <ProjectsIntroSection />

      {/* Sections 02 & 03 — Project Discovery, Filtering & Asymmetric Editorial Grid */}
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

      {/* Section 04 — Featured Project Experience */}
      <FeaturedProjectSpotlight />

      {/* Sections 05, 06 & 07 — Category Exhibition & Complete Metadata Register */}
      <CategoryExplorationSection onSelectCategory={handleCategoryChange} />

      {/* Section 08 — Portfolio Closing Experience */}
      <PortfolioClosingSection />
    </>
  );
}
