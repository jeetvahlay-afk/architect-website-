export function filterAndSortProjects(projects, options) {
  const query = options.searchQuery.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const matchesCategory = options.category === 'All' || project.category === options.category;
    if (!matchesCategory) {
      return false;
    }
    if (!query) {
      return true;
    }
    const searchable = [
      project.id,
      project.title,
      project.category,
      project.location,
      project.typology,
      project.summary,
      ...(project.materials ?? []),
      ...(project.disciplines ?? []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchable.includes(query);
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (options.sortBy) {
      case 'title-asc':
        return a.title.localeCompare(b.title);
      case 'title-desc':
        return b.title.localeCompare(a.title);
      case 'category': {
        const cmp = a.category.localeCompare(b.category);
        return cmp !== 0 ? cmp : a.featuredOrder - b.featuredOrder;
      }
      case 'featured':
      default:
        return a.featuredOrder - b.featuredOrder;
    }
  });

  return sorted;
}

export function findRelatedProjects(projects, currentSlug, limit = 2) {
  const current = projects.find((item) => item.slug === currentSlug);
  const others = projects.filter((item) => item.slug !== currentSlug);
  if (!current) {
    return others.slice(0, limit);
  }
  const sameCategory = others.filter((item) => item.category === current.category);
  const differentCategory = others.filter((item) => item.category !== current.category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}

/**
 * Returns the adjacent previous and next project records around currentSlug.
 */
export function findAdjacentProjects(projects, currentSlug) {
  if (!Array.isArray(projects) || projects.length <= 1) {
    return { prev: null, next: null };
  }
  const index = projects.findIndex((item) => item.slug === currentSlug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  const prevIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;
  return {
    prev: projects[prevIndex],
    next: projects[nextIndex],
  };
}
