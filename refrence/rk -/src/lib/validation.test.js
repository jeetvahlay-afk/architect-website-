import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveEnquiryCategory,
  sanitizeEnquiryText,
  validateEnquiryPayload,
} from './validation.js';

function validPayload() {
  return {
    fullName: 'Aarav Mehta',
    email: 'aarav.mehta@example.com',
    phone: '+91 98200 11223',
    category: 'Construction Enquiry',
    location: 'Mumbai',
    budget: 'To be discussed',
    requirements: 'Ground-plus-three reinforced concrete commercial office build.',
    message: 'Requesting initial feasibility consultation.',
    website: '',
  };
}

test('accepts a valid enquiry payload with no errors', () => {
  const result = validateEnquiryPayload(validPayload());
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('flags missing name, invalid email, missing category, and short requirements', () => {
  const result = validateEnquiryPayload({
    ...validPayload(),
    fullName: 'A',
    email: 'not-an-email',
    phone: 'abc-invalid',
    category: '',
    requirements: 'Short',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.category);
  assert.ok(result.errors.requirements);
});

test('allows empty optional phone and empty additional message', () => {
  const result = validateEnquiryPayload({
    ...validPayload(),
    phone: '',
    message: '',
  });
  assert.equal(result.isValid, true);
});

test('sanitizes control characters and enforces maximum length', () => {
  const cleaned = sanitizeEnquiryText('  Hello\u0000World\nLine 2  ', 12);
  assert.equal(cleaned, 'HelloWorld\nL');
});

test('maps discipline query aliases cleanly to valid enquiry categories', () => {
  assert.equal(resolveEnquiryCategory('Architecture'), 'Architectural Design');
  assert.equal(resolveEnquiryCategory('Construction'), 'Construction Enquiry');
  assert.equal(resolveEnquiryCategory('Interior Design'), 'Interior Design');
  assert.equal(resolveEnquiryCategory('unknown-slug'), 'Construction Enquiry');
});

test('accepts optional consultation metadata fields while guarding length', () => {
  const ok = validateEnquiryPayload({
    ...validPayload(),
    approximateSize: '4,200 sq ft',
    projectStage: 'Concept & spatial design',
    timeline: 'Mid-term planning (3–6 months)',
    projectReference: 'RKA-S03 · Cantilevered Concrete Pavilion',
  });
  assert.equal(ok.isValid, true);

  const tooLong = validateEnquiryPayload({
    ...validPayload(),
    approximateSize: 'x'.repeat(90),
  });
  assert.equal(tooLong.isValid, false);
  assert.ok(tooLong.errors.approximateSize);
});
