import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  EMPTY_CONTACT_FORM,
  getContactFormErrors,
  isValidEmail,
  isValidPhone,
  validateContactForm,
} from './validation.js';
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

test('isValidPhone and getContactFormErrors enforce per-field rules cleanly', () => {
  assert.equal(isValidPhone(''), true);
  assert.equal(isValidPhone('+91 91067 71667'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abc1234567'), false);

  const errors = getContactFormErrors({
    name: 'A',
    email: 'bad-email',
    phone: '123',
    message: 'Too short',
  });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.message);

  assert.deepEqual(
    getContactFormErrors({
      name: 'Arjun Patel',
      email: 'arjun@example.com',
      phone: '+91 98765 43210',
      message: 'Need architectural design for a 4,000 sq.ft. plot in Anand.',
    }),
    {}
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
    getGalleryStudyHref('architecture', { title: 'The Courtyard Bungalow', location: 'Anand, Gujarat' }),
    '/projects/the-courtyard-bungalow'
  );
  assert.equal(
    getGalleryStudyHref('construction', { title: 'Structural Opening & Masonry Prep', location: 'Site Demolition' }),
    '/studies/construction/structural-opening-masonry-prep'
  );
  const found = findDivisionStudy('construction', 'structural-opening-masonry-prep');
  assert.equal(found?.item.location, 'Site Demolition');
  assert.equal(found?.related.length, 3);
});

import { PROJECTS } from '../data/projects.js';
import {
  ARCHITECTURE_CONTENT,
  CONSTRUCTION_CONTENT,
  INTERIOR_CONTENT,
} from '../data/divisions.js';
import { DISCIPLINES } from '../data/disciplines.js';
import { EXECUTION_STAGES } from '../data/executionStages.js';
import { ABOUT_GALLERY, HERO_CONTENT, SERVICES } from '../data/studio.js';

test('all projects and division galleries are 100% unique with accurate category purity', () => {
  const normalize = (url) => url.split('?')[0];
  const allUrls = [
    normalize(HERO_CONTENT.dayImage),
    normalize(HERO_CONTENT.bandImage),
    ...DISCIPLINES.map((d) => normalize(d.image)),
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
    ...PROJECTS.flatMap((p) => [normalize(p.image), ...(p.gallery || []).map(normalize)]),
    ...CONSTRUCTION_CONTENT.gallery.flatMap((g) => [normalize(g.src), ...(g.gallery || []).map(normalize)]),
    ...ARCHITECTURE_CONTENT.gallery.flatMap((g) => [normalize(g.src), ...(g.gallery || []).map(normalize)]),
    ...INTERIOR_CONTENT.gallery.flatMap((g) => [normalize(g.src), ...(g.gallery || []).map(normalize)]),
  ];

  const counts = new Map();
  for (const url of allUrls) {
    counts.set(url, (counts.get(url) || 0) + 1);
  }
  const duplicates = [...counts.entries()].filter(([, count]) => count > 1);
  assert.deepEqual(duplicates, [], `Duplicate site images found: ${JSON.stringify(duplicates)}`);

  // Construction gallery must contain only construction/site imagery, not Justdial finished renders
  for (const item of CONSTRUCTION_CONTENT.gallery) {
    assert.equal(
      item.src.includes('/assets/justdial/jd-'),
      false,
      `Finished Justdial render must not appear in Construction gallery: ${item.src}`
    );
  }

  for (const url of allUrls) {
    if (url.startsWith('https://images.unsplash.com/')) continue;
    assert.equal(url.startsWith('/assets/'), true, `Expected local /assets/ or Unsplash URL, got: ${url}`);
    const diskPath = path.join(process.cwd(), 'public', url.replace(/^\//, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing asset on disk: ${diskPath}`);
  }
});
