import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_CONTENT } from '../../data/studio.js';
import { useStudio } from '../../context/studioContextStore.js';
import { useContentStore } from '../../context/contentStore.js';
import { validateContactForm } from '../../lib/validation.js';
import { SocialIconLinks } from '../ui/SocialIconLinks.jsx';

/**
 * Clean Get in Touch section ordered Mail -> Phone -> Social Media -> Location
 * paired with a focused 4-field consultation form card.
 */
export function ContactSection() {
  const {
    contactForm,
    contactStatus,
    updateContactField,
    submitContact,
  } = useStudio();
  const { addEnquiry } = useContentStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateContactForm(contactForm);
    if (validation.ok) {
      addEnquiry({
        name: contactForm.name.trim(),
        email: contactForm.email.trim(),
        phone: contactForm.phone?.trim() || '',
        message: contactForm.message.trim(),
      });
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

          <div className="contact-details-stack">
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
            <p>
              Share your contact details and project query — our studio principals will reply promptly.
            </p>
          </div>

          <form className="contact-simple-form" onSubmit={handleSubmit} noValidate>
            <label className="contact-field">
              <span>Name *</span>
              <input
                type="text"
                value={contactForm.name}
                onChange={(e) => updateContactField('name', e.target.value)}
                placeholder="Your full name"
                required
              />
            </label>

            <div className="contact-field-pair">
              <label className="contact-field">
                <span>Email *</span>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => updateContactField('email', e.target.value)}
                  placeholder="you@domain.com"
                  required
                />
              </label>

              <label className="contact-field">
                <span>Phone Number</span>
                <input
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => updateContactField('phone', e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                />
              </label>
            </div>

            <label className="contact-field">
              <span>Query *</span>
              <textarea
                rows={4}
                value={contactForm.message}
                onChange={(e) => updateContactField('message', e.target.value)}
                placeholder="Tell us about your site, scope (Architecture, Interior, Construction), or question"
                required
              />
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
