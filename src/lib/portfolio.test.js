import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterAndSortProjects,
  findAdjacentProjects,
  findRelatedProjects,
} from './portfolio.js';

const SAMPLE_PROJECTS = [
  {
    slug: 'alpha-build',
    title: 'Alpha Build',
    category: 'Construction',
    location: 'North Zone',
    status: 'Demo',
    year: 'TBD',
    typology: 'Commercial',
    summary: 'Precast office structure',
    concept: 'Concept A',
    imageSrc: '/a.jpg',
    imageAlt: 'Alpha',
    gallery: [],
    specifications: [],
    relatedServicePath: '/construction',
    isIllustrative: true,
    featuredOrder: 2,
  },
  {
    slug: 'zeta-villa',
    title: 'Zeta Villa',
    category: 'Architecture',
    location: 'Coastline',
    status: 'Demo',
    year: 'TBD',
    typology: 'Residential',
    summary: 'Courtyard residence in stone',
    concept: 'Concept Z',
    imageSrc: '/z.jpg',
    imageAlt: 'Zeta',
    gallery: [],
    specifications: [],
    relatedServicePath: '/architecture',
    isIllustrative: true,
    featuredOrder: 1,
  },
  {
    slug: 'beta-lobby',
    title: 'Beta Lobby',
    category: 'Interior Design',
    location: 'Central District',
    status: 'Demo',
    year: 'TBD',
    typology: 'Interior',
    summary: 'Travertine stone interior hall',
    concept: 'Concept B',
    imageSrc: '/b.jpg',
    imageAlt: 'Beta',
    gallery: [],
    specifications: [],
    relatedServicePath: '/interior-design',
    isIllustrative: true,
    featuredOrder: 3,
  },
];

test('filters projects by category', () => {
  const result = filterAndSortProjects(SAMPLE_PROJECTS, {
    category: 'Construction',
    searchQuery: '',
    sortBy: 'featured',
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].slug, 'alpha-build');
});

test('filters projects by keyword across summary and typology', () => {
  const result = filterAndSortProjects(SAMPLE_PROJECTS, {
    category: 'All',
    searchQuery: 'travertine',
    sortBy: 'featured',
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].slug, 'beta-lobby');
});

test('sorts projects by featured order and title ascending', () => {
  const featured = filterAndSortProjects(SAMPLE_PROJECTS, {
    category: 'All',
    searchQuery: '',
    sortBy: 'featured',
  });
  assert.deepEqual(
    featured.map((p) => p.slug),
    ['zeta-villa', 'alpha-build', 'beta-lobby'],
  );

  const asc = filterAndSortProjects(SAMPLE_PROJECTS, {
    category: 'All',
    searchQuery: '',
    sortBy: 'title-asc',
  });
  assert.deepEqual(
    asc.map((p) => p.slug),
    ['alpha-build', 'beta-lobby', 'zeta-villa'],
  );
});

test('excludes current slug when returning related projects', () => {
  const related = findRelatedProjects(SAMPLE_PROJECTS, 'alpha-build', 2);
  assert.equal(related.length, 2);
  assert.equal(related.some((p) => p.slug === 'alpha-build'), false);
});

test('matches projects by material or discipline keyword when provided', () => {
  const enriched = SAMPLE_PROJECTS.map((item, idx) =>
    idx === 0 ? { ...item, materials: ['Board-formed concrete'], disciplines: ['Structural'] } : item,
  );
  const result = filterAndSortProjects(enriched, {
    category: 'All',
    searchQuery: 'board-formed',
    sortBy: 'featured',
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].slug, 'alpha-build');
});

test('returns cyclic adjacent projects for valid slugs and nulls otherwise', () => {
  const firstAdj = findAdjacentProjects(SAMPLE_PROJECTS, 'alpha-build');
  assert.equal(firstAdj.prev?.slug, 'beta-lobby');
  assert.equal(firstAdj.next?.slug, 'zeta-villa');

  const missing = findAdjacentProjects(SAMPLE_PROJECTS, 'unknown-slug');
  assert.equal(missing.prev, null);
  assert.equal(missing.next, null);
});
