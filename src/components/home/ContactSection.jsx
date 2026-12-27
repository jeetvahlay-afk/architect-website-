import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_CONTENT } from '../../data/studio.js';
import { useStudio } from '../../context/studioContextStore.js';
import { useContentStore } from '../../context/contentStore.js';
import { getContactFormErrors } from '../../lib/validation.js';
import { SocialIconLinks } from '../ui/SocialIconLinks.jsx';

/**
 * Clean Get in Touch section ordered Mail -> Phone -> Social Media -> Location
 * paired with a focused 4-field consultation form card with per-field validation.
 */
export function ContactSection() {
  const {
    contactForm,
    contactStatus,
    updateContactField,
    submitContact,
  } = useStudio();
  const { addEnquiry } = useContentStore();
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});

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
    <section id="contact" data-section className="contact-section">
      <div className="contact-grid">
        {/* Left Column: Get in Touch Details */}
        <div className="contact-info-col">
          <h2 className="contact-heading">GET IN TOUCH</h2>
          <p className="contact-intro">
            Reach out directly for residential, interior, or turnkey civil commissions, or send a quick brief using the form.
          </p>

          <div className="contact-quick-chips" aria-label="Quick contact actions">
            <a
              href={`tel:${CONTACT_CONTENT.studioTel.replace(/\s+/g, '')}`}
              className="contact-quick-chip"
            >
              <Phone size={13} aria-hidden="true" />
              <span>Call</span>
            </a>
            {CONTACT_CONTENT.email && (
              <a
                href={`mailto:${CONTACT_CONTENT.email}`}
                className="contact-quick-chip"
              >
                <Mail size={13} aria-hidden="true" />
                <span>Email</span>
              </a>
            )}
            <a
              href={CONTACT_CONTENT.mapHref}
              target="_blank"
              rel="noreferrer"
              className="contact-quick-chip"
            >
              <MapPin size={13} aria-hidden="true" />
              <span>Studio Location</span>
            </a>
          </div>

          <div className="contact-details-stack">
            {CONTACT_CONTENT.email && (
              <div className="contact-detail-block">
                <span className="contact-detail-label">
                  <Mail size={13} aria-hidden="true" />
                  <span>Mail</span>
                </span>
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="contact-detail-value is-link"
                >
                  {CONTACT_CONTENT.email}
                </a>
              </div>
            )}

            <div className="contact-detail-block">
              <span className="contact-detail-label">
                <Phone size={13} aria-hidden="true" />
                <span>Phone Number</span>
              </span>
              <a
                href={`tel:${CONTACT_CONTENT.studioTel.replace(/\s+/g, '')}`}
                className="contact-detail-value is-link"
              >
                {CONTACT_CONTENT.studioTel}
              </a>
            </div>

            <div className="contact-detail-block">
              <span className="contact-detail-label">
                <span>Social Media</span>
              </span>
              <SocialIconLinks
                className="contact-social-row"
                linkClassName="contact-social-icon-btn"
              />
            </div>

            <div className="contact-detail-block">
              <span className="contact-detail-label">
                <MapPin size={13} aria-hidden="true" />
                <span>Location</span>
              </span>
              <p className="contact-detail-address">{CONTACT_CONTENT.studioOffice}</p>
              <a
                href={CONTACT_CONTENT.mapHref}
                target="_blank"
                rel="noreferrer"
                className="contact-map-btn"
              >
                <span>Google Map</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Simple 4-Field Enquiry Form Card */}
        <div className="contact-form-card">
          <div className="contact-form-head">
            <h3>Let&apos;s talk</h3>
          </div>

          <form className="contact-simple-form" onSubmit={handleSubmit} noValidate>
            <label className={`contact-field ${fieldErrors.name ? 'is-invalid' : ''}`}>
              <span>Name *</span>
              <input
                id="contact-name"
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
                  id="contact-email"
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
                  id="contact-phone"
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
                id="contact-message"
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
      </div>
    </section>
  );
}
