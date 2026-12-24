/**
 * Pure validation utilities for newsletter and consultation contact forms.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_RE = /^[+\d\s()-]+$/;

export const EMPTY_CONTACT_FORM = Object.freeze({
  name: '',
  email: '',
  phone: '',
  message: '',
});

/**
 * Returns true when the given value parses as a basic syntactically valid email.
 */
export function isValidEmail(value) {
  return typeof value === 'string' && EMAIL_RE.test(value.trim());
}

/**
 * Returns true when phone is empty (optional) or contains 10–15 digits with valid phone characters.
 */
export function isValidPhone(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (!PHONE_CHARS_RE.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Returns per-field validation errors for the consultation form.
 */
export function getContactFormErrors(form) {
  const errors = {};
  if (!form || typeof form !== 'object') {
    return {
      name: 'Please enter your name.',
      email: 'Please enter your email address.',
      message: 'Please enter your query.',
    };
  }

  const name = typeof form.name === 'string' ? form.name.trim() : '';
  const email = typeof form.email === 'string' ? form.email.trim() : '';
  const phone = typeof form.phone === 'string' ? form.phone.trim() : '';
  const message = typeof form.message === 'string' ? form.message.trim() : '';

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone && !isValidPhone(phone)) {
    errors.phone = 'Please enter a valid 10–15 digit phone number.';
  }

  if (!message) {
    errors.message = 'Please enter your query.';
  } else if (message.length < 10) {
    errors.message = 'Query must be at least 10 characters.';
  }

  return errors;
}

/**
 * Validates required consultation brief fields before submission.
 */
export function validateContactForm(form) {
  return Object.keys(getContactFormErrors(form)).length === 0;
}
