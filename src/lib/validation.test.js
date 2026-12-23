import test from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_CONTACT_FORM, isValidEmail, validateContactForm } from './validation.js';
import { clamp, lut } from './heroMath.js';

test('isValidEmail accepts clean studio emails and rejects malformed input', () => {
  assert.equal(isValidEmail('studio@fkarchitects.in'), true);
  assert.equal(isValidEmail('  client@domain.com  '), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('missing@tld'), false);
  assert.equal(isValidEmail(''), false);
});

test('validateContactForm requires trimmed name, valid email, and brief message', () => {
  assert.equal(validateContactForm(EMPTY_CONTACT_FORM), false);
  assert.equal(
    validateContactForm({
      ...EMPTY_CONTACT_FORM,
      name: 'Arjun',
      email: 'arjun@example.com',
      message: 'Plot consultation in Ahmedabad',
    }),
    true
  );
  assert.equal(
    validateContactForm({
      ...EMPTY_CONTACT_FORM,
      name: '   ',
      email: 'arjun@example.com',
      message: 'Brief',
    }),
    false
  );
});

test('heroMath clamp and lut interpolate bounds cleanly', () => {
  assert.equal(clamp(1.5, 0, 1), 1);
  assert.equal(clamp(-2, 0, 1), 0);
  assert.equal(lut([0, 10, 20], 0, 0.5), 5);
  assert.equal(lut([0, 10, 20], 0, 5), 20);
  assert.equal(lut([0, 10, 20], 2, 1), 0);
});


import { findDivisionStudy, getGalleryStudyHref, toStudySlug } from '../data/divisions.js';

test('toStudySlug and getGalleryStudyHref map division studies and linked projects cleanly', () => {
  assert.equal(toStudySlug('Board-Formed Concrete Columns'), 'board-formed-concrete-columns');
  assert.equal(
    getGalleryStudyHref('architecture', { title: 'The Courtyard Villa', location: 'Ahmedabad' }),
    '/projects/the-courtyard-villa'
  );
  assert.equal(
    getGalleryStudyHref('construction', { title: 'Tower Crane Material Hoist', location: 'Hyderabad' }),
    '/studies/construction/tower-crane-material-hoist'
  );
  const found = findDivisionStudy('construction', 'tower-crane-material-hoist');
  assert.equal(found?.item.location, 'Hyderabad');
  assert.equal(found?.related.length, 3);
});

import { PROJECTS } from '../data/projects.js';
import {
  ARCHITECTURE_CONTENT,
  CONSTRUCTION_CONTENT,
  INTERIOR_CONTENT,
} from '../data/divisions.js';
import { DISCIPLINES } from '../data/disciplines.js';
import { BLUEPRINT_DISCIPLINES } from '../data/blueprints.js';
import { EXECUTION_STAGES } from '../data/executionStages.js';
import { ABOUT_GALLERY, HERO_CONTENT, SERVICES } from '../data/studio.js';

test('all 63 project and division gallery images are unique with zero overlap', () => {
  const normalize = (url) => url.split('?')[0];
  const catalogUrls = [
    ...PROJECTS.map((p) => normalize(p.image)),
    ...CONSTRUCTION_CONTENT.gallery.map((g) => normalize(g.src)),
    ...ARCHITECTURE_CONTENT.gallery.map((g) => normalize(g.src)),
    ...INTERIOR_CONTENT.gallery.map((g) => normalize(g.src)),
  ];

  assert.equal(catalogUrls.length, 63);
  assert.equal(new Set(catalogUrls).size, 63);

  const reservedUrls = new Set([
    normalize(HERO_CONTENT.dayImage),
    normalize(HERO_CONTENT.bandImage),
    ...DISCIPLINES.map((d) => normalize(d.image)),
    ...BLUEPRINT_DISCIPLINES.flatMap((b) => [normalize(b.beforeImage), normalize(b.image)]),
  ]);

  for (const url of catalogUrls) {
    assert.equal(reservedUrls.has(url), false, `Catalog image overlaps reserved asset: ${url}`);
  }
});

test('all site-wide section, page, and project images are 100% unique', () => {
  const normalize = (url) => url.split('?')[0];
  const allSiteUrls = [
    normalize(HERO_CONTENT.dayImage),
    normalize(HERO_CONTENT.bandImage),
    ...DISCIPLINES.map((d) => normalize(d.image)),
    ...BLUEPRINT_DISCIPLINES.flatMap((b) => [normalize(b.beforeImage), normalize(b.image)]),
    ...EXECUTION_STAGES.map((s) => normalize(s.image)),
    ...ABOUT_GALLERY.leftColumn.map(normalize),
    ...ABOUT_GALLERY.rightColumn.map(normalize),
    ...SERVICES.map((s) => normalize(s.image)),
    normalize(CONSTRUCTION_CONTENT.heroImage),
    ...CONSTRUCTION_CONTENT.stages.map((s) => normalize(s.image)),
    ...CONSTRUCTION_CONTENT.editorialPair.map((e) => normalize(e.image)),
    normalize(ARCHITECTURE_CONTENT.heroImage),
    normalize(ARCHITECTURE_CONTENT.philosophyImage),
    ...ARCHITECTURE_CONTENT.designPhases.map((p) => normalize(p.image)),
    normalize(INTERIOR_CONTENT.heroImage),
    ...INTERIOR_CONTENT.materials.map((m) => normalize(m.image)),
    ...INTERIOR_CONTENT.editorialPair.map((e) => normalize(e.image)),
    ...PROJECTS.map((p) => normalize(p.image)),
    ...CONSTRUCTION_CONTENT.gallery.map((g) => normalize(g.src)),
    ...ARCHITECTURE_CONTENT.gallery.map((g) => normalize(g.src)),
    ...INTERIOR_CONTENT.gallery.map((g) => normalize(g.src)),
  ];

  const counts = new Map();
  for (const url of allSiteUrls) {
    counts.set(url, (counts.get(url) || 0) + 1);
  }
  const duplicates = [...counts.entries()].filter(([, count]) => count > 1);
  assert.deepEqual(duplicates, [], `Duplicate site images found: ${JSON.stringify(duplicates)}`);
});
