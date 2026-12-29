import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useStudio } from '../../context/studioContextStore.js';
import { useContentStore } from '../../context/contentStore.js';
import { getContactFormErrors } from '../../lib/validation.js';

const SCOPE_OPTIONS = ['Architecture', 'Interiors', 'Turnkey Build'];
const TYPE_OPTIONS = ['Bungalow', 'Commercial', 'Renovation'];

/**
 * Reusable 4-field consultation enquiry form card shared between ContactSection and QuoteModal.
 */
export function ConsultationFormCard({ idPrefix = 'contact', onClose }) {
  const {
    contactForm,
    contactStatus,
    updateContactField,
    submitContact,
  } = useStudio();
  const { addEnquiry } = useContentStore();
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [selectedScope, setSelectedScope] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const syncBriefPrefix = (nextScope, nextType) => {
    const tags = [nextScope, nextType].filter(Boolean);
    const current = contactForm.message || '';
    const dashIndex = current.indexOf(' — ');
    const customTail = current.startsWith('Scope:')
      ? dashIndex !== -1
        ? current.slice(dashIndex + 3)
        : ''
      : current;

    if (!tags.length) {
      handleFieldChange('message', customTail);
      return;
    }

    const prefix = `Scope: ${tags.join(' · ')}`;
    handleFieldChange('message', customTail ? `${prefix} — ${customTail}` : `${prefix} — `);
  };

  const toggleScope = (scope) => {
    const next = selectedScope === scope ? '' : scope;
    setSelectedScope(next);
    syncBriefPrefix(next, selectedType);
  };

  const toggleType = (type) => {
    const next = selectedType === type ? '' : type;
    setSelectedType(next);
    syncBriefPrefix(selectedScope, next);
  };

  const handleFieldChange = (field, value) => {
    updateContactField(field, value);
    if (touched[field]) {
      const nextErrors = getContactFormErrors({ ...contactForm, [field]: value });
      setFieldErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleFieldBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = getContactFormErrors(contactForm);
    setFieldErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = getContactFormErrors(contactForm);
    setTouched({ name: true, email: true, phone: true, message: true });
    setFieldErrors(errors);

    if (Object.keys(errors).length === 0) {
      addEnquiry({
        name: contactForm.name.trim(),
        email: contactForm.email.trim(),
        phone: contactForm.phone?.trim() || '',
        message: contactForm.message.trim(),
      });
      setTouched({});
      setFieldErrors({});
    }
    submitContact();
  };

  return (
    <div className="contact-form-card">
      <div className="contact-form-head">
        <h3>Let&apos;s talk</h3>
        {onClose && (
          <button
            type="button"
            className="quote-modal-close"
            onClick={onClose}
            aria-label="Close query form"
          >
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>

      <form className="contact-simple-form" onSubmit={handleSubmit} noValidate>
        <div className="contact-scope-group" aria-label="Project scope selectors">
          <div className="contact-scope-row">
            {SCOPE_OPTIONS.map((scope) => (
              <button
                key={scope}
                type="button"
                className={`contact-scope-chip${selectedScope === scope ? ' is-active' : ''}`}
                onClick={() => toggleScope(scope)}
              >
                {scope}
              </button>
            ))}
            {TYPE_OPTIONS.map((type) => (
              <button
                key={type}
                type="button"
                className={`contact-scope-chip is-secondary${selectedType === type ? ' is-active' : ''}`}
                onClick={() => toggleType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <label className={`contact-field ${fieldErrors.name ? 'is-invalid' : ''}`}>
          <span>Name *</span>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={contactForm.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            onBlur={() => handleFieldBlur('name')}
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Your full name"
            required
          />
          {fieldErrors.name && (
            <p className="contact-field-error" role="alert">
              {fieldErrors.name}
            </p>
          )}
        </label>

        <div className="contact-field-pair">
          <label className={`contact-field ${fieldErrors.email ? 'is-invalid' : ''}`}>
            <span>Email *</span>
            <input
              id={`${idPrefix}-email`}
              name="email"
              type="email"
              autoComplete="email"
              value={contactForm.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              onBlur={() => handleFieldBlur('email')}
              aria-invalid={Boolean(fieldErrors.email)}
              placeholder="you@domain.com"
              required
            />
            {fieldErrors.email && (
              <p className="contact-field-error" role="alert">
                {fieldErrors.email}
              </p>
            )}
          </label>

          <label className={`contact-field ${fieldErrors.phone ? 'is-invalid' : ''}`}>
            <span>Phone Number</span>
            <input
              id={`${idPrefix}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={18}
              value={contactForm.phone}
              onChange={(e) =>
                handleFieldChange('phone', e.target.value.replace(/[^+\d\s()-]/g, ''))
              }
              onBlur={() => handleFieldBlur('phone')}
              aria-invalid={Boolean(fieldErrors.phone)}
              placeholder="+91 98XXX XXXXX"
            />
            {fieldErrors.phone && (
              <p className="contact-field-error" role="alert">
                {fieldErrors.phone}
              </p>
            )}
          </label>
        </div>

        <label className={`contact-field ${fieldErrors.message ? 'is-invalid' : ''}`}>
          <span>Query *</span>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={4}
            value={contactForm.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            onBlur={() => handleFieldBlur('message')}
            aria-invalid={Boolean(fieldErrors.message)}
            placeholder="Tell us about your site, scope (Architecture, Interior, Construction), or question"
            required
          />
          {fieldErrors.message && (
            <p className="contact-field-error" role="alert">
              {fieldErrors.message}
            </p>
          )}
        </label>

        <button
          type="submit"
          className="contact-submit-btn"
          disabled={contactStatus === 'sending'}
        >
          <span>
            {contactStatus === 'sending'
              ? 'Sending…'
              : contactStatus === 'success'
                ? 'Query Received — Thank You'
                : 'Submit'}
          </span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>

        {contactStatus === 'error' && (
          <p className="contact-feedback is-error">
            Please enter your name, a valid email address, and your query.
          </p>
        )}
        {contactStatus === 'success' && (
          <p className="contact-feedback is-success">
            Thank you. Our studio team will get back to you shortly.
          </p>
        )}
      </form>
    </div>
  );
}
