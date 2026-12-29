import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_CONTENT } from '../../data/studio.js';
import { SocialIconLinks } from '../ui/SocialIconLinks.jsx';
import { ConsultationFormCard } from './ConsultationFormCard.jsx';

/**
 * Clean Get in Touch section ordered Mail -> Phone -> Social Media -> Location
 * paired with a focused 4-field consultation form card with per-field validation.
 */
export function ContactSection() {
  return (
    <section id="contact" data-section className="contact-section">
      <div className="contact-grid">
        {/* Left Column: Get in Touch Details */}
        <div className="contact-info-col">
          <h2 className="contact-heading">GET IN TOUCH</h2>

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
        <ConsultationFormCard idPrefix="contact" />
      </div>
    </section>
  );
}
