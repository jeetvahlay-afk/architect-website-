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
