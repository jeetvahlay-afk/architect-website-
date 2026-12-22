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
    getGalleryStudyHref('construction', { title: 'Tower Crane RCC Framing', location: 'Hyderabad' }),
    '/studies/construction/tower-crane-rcc-framing'
  );
  const found = findDivisionStudy('construction', 'tower-crane-rcc-framing');
  assert.equal(found?.item.location, 'Hyderabad');
  assert.equal(found?.related.length, 3);
});
