/**
 * Pure validation utilities for newsletter and consultation contact forms.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
 * Validates required consultation brief fields before submission.
 */
export function validateContactForm(form) {
  if (!form || typeof form !== 'object') {
    return false;
  }
  return (
    Boolean(form.name?.trim()) &&
    isValidEmail(form.email) &&
    Boolean(form.message?.trim())
  );
}
