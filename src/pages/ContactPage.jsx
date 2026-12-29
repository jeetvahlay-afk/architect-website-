import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConsultationFormCard } from '../components/home/ConsultationFormCard.jsx';
import { SocialIconLinks } from '../components/ui/SocialIconLinks.jsx';
import { SteppedSectionBorder } from '../components/ui/SteppedSectionBorder.jsx';
import { CONTACT_CONTENT } from '../data/studio.js';
import '../styles/divisions.css';

const EASE = [0.22, 1, 0.36, 1];

const STUDIO_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=208%20Devshikhar%20Commercial%20Complex%2C%20Ganesh%20Chowkdi%2C%20Anand%2C%20Gujarat%20388001&t=&z=16&ie=UTF8&iwloc=&output=embed';

const SERVICE_REGIONS = [
  'Anand',
  'Vidyanagar',
  'Karamsad',
  'Nadiad',
  'Vadodara',
  'Borsad',
];

const QUICK_FAQS = [
  {
    num: '01',
    q: 'Single-contract turnkey or design only?',
    a: 'Both — choose integrated Design + Build delivery or standalone Architecture and Interiors.',
  },
  {
    num: '02',
    q: 'How are construction payments structured?',
    a: 'Transparent line-item BOQ tied to verified site milestones with zero hidden escalations.',
  },
  {
    num: '03',
    q: 'Do we review 3D views before site work?',
    a: 'Yes — full 3D massing, daylight studies, and material boards are approved before excavation.',
  },
];

/**
 * Contact Us page aligned with the redesigned AboutPage architectural system:
 * hairline contact specification ledger, exclusive stepped rising-pillar border,
 * embedded studio map band, and rising Quick Answers elevation matrix.
 */
export function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const [copiedKey, setCopiedKey] = useState('');

  const copyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? '' : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable — leave link clickable without breaking flow
    }
  };

  return (
    <div className="korda contact-page-shell">
      {/* 1. Architectural Contact Hero & Consultation Form */}
      <section className="div-hero-light contact-hero-section" aria-label="Contact JP build_tech">
        <div className="div-inner">
          <div className="contact-hero-grid">
            <div className="contact-ledger-col">
              <div className="about-page-title-mask">
                <motion.h1
                  className="div-hero-h1"
                  style={{ marginTop: 0 }}
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, ease: EASE }}
                >
                  Start a Conversation.
                </motion.h1>
              </div>

              <motion.p
                className="about-story-lead"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              >
                Share your plot dimensions, scope, or renovation idea. Our Anand studio
                responds with clear next steps.
              </motion.p>

              <div className="contact-spec-ledger">
                {CONTACT_CONTENT.email && (
                  <div className="contact-spec-row">
                    <span className="contact-spec-key">Email</span>
                    <div className="contact-spec-val-wrap">
                      <a href={`mailto:${CONTACT_CONTENT.email}`} className="contact-spec-link">
                        {CONTACT_CONTENT.email}
                      </a>
                      <button
                        type="button"
                        className="contact-copy-btn"
                        aria-label="Copy email address"
                        onClick={() => copyValue('email', CONTACT_CONTENT.email)}
                      >
                        {copiedKey === 'email' ? (
                          <Check size={14} aria-hidden="true" />
                        ) : (
                          <Copy size={14} aria-hidden="true" />
                        )}
                        <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                )}

                <div className="contact-spec-row">
                  <span className="contact-spec-key">Phone</span>
                  <div className="contact-spec-val-wrap">
                    <a
                      href={`tel:${CONTACT_CONTENT.studioTel.replace(/\s+/g, '')}`}
                      className="contact-spec-link"
                    >
                      {CONTACT_CONTENT.studioTel}
                    </a>
                    <button
                      type="button"
                      className="contact-copy-btn"
                      aria-label="Copy phone number"
                      onClick={() => copyValue('phone', CONTACT_CONTENT.studioTel)}
                    >
                      {copiedKey === 'phone' ? (
                        <Check size={14} aria-hidden="true" />
                      ) : (
                        <Copy size={14} aria-hidden="true" />
                      )}
                      <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <div className="contact-spec-row">
                  <span className="contact-spec-key">Hours</span>
                  <span className="contact-spec-text">{CONTACT_CONTENT.hours}</span>
                </div>

                <div className="contact-spec-row">
                  <span className="contact-spec-key">Studio</span>
                  <div className="contact-spec-address-wrap">
                    <p className="contact-spec-text">{CONTACT_CONTENT.studioOffice}</p>
                    <a
                      href={CONTACT_CONTENT.mapHref}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-inline-link"
                    >
                      <MapPin size={13} aria-hidden="true" />
                      <span>Open in Google Maps</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="contact-spec-row is-last">
                  <span className="contact-spec-key">Social</span>
                  <SocialIconLinks
                    className="contact-social-row"
                    linkClassName="contact-social-icon-btn"
                  />
                </div>
              </div>
            </div>

            <div className="contact-form-col">
              <ConsultationFormCard idPrefix="contact" />
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive Rising Stepped Pillar Border (Contact Page Only) */}
      <SteppedSectionBorder fill="var(--k-black)" background="var(--k-white)" />

      {/* 2. Dark Studio Location & Embedded Map Band */}
      <section className="div-section is-dark contact-map-band" aria-label="Studio Map Location">
        <div className="div-inner">
          <div className="contact-map-grid">
            <div className="contact-map-info">
              <h2 className="div-title">Visit Our Anand Studio.</h2>

              <div className="contact-map-meta">
                <div className="contact-map-row">
                  <MapPin size={16} aria-hidden="true" />
                  <div>
                    <strong>Address</strong>
                    <p>{CONTACT_CONTENT.studioOffice}</p>
                  </div>
                </div>

                <div className="contact-map-row">
                  <Clock size={16} aria-hidden="true" />
                  <div>
                    <strong>Studio Hours</strong>
                    <p>{CONTACT_CONTENT.hours}</p>
                  </div>
                </div>

                <div className="contact-map-row">
                  <Phone size={16} aria-hidden="true" />
                  <div>
                    <strong>Direct Line</strong>
                    <p>
                      <a href={`tel:${CONTACT_CONTENT.studioTel.replace(/\s+/g, '')}`}>
                        {CONTACT_CONTENT.studioTel}
                      </a>
                    </p>
                  </div>
                </div>

                {CONTACT_CONTENT.email && (
                  <div className="contact-map-row">
                    <Mail size={16} aria-hidden="true" />
                    <div>
                      <strong>Email</strong>
                      <p>
                        <a href={`mailto:${CONTACT_CONTENT.email}`}>
                          {CONTACT_CONTENT.email}
                        </a>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <a
                href={CONTACT_CONTENT.mapHref}
                target="_blank"
                rel="noreferrer"
                className="contact-map-directions-btn"
              >
                <span>Get Directions</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-map-frame-wrap">
              <iframe
                title="JP build_tech Studio Location — Ganesh Chowkdi, Anand, Gujarat"
                src={STUDIO_MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="contact-map-iframe"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Service Belt + Seamless 3-Column Quick Answers Matrix */}
      <section className="div-section" aria-label="Service Regions and Quick Answers">
        <div className="div-inner">
          <div className="contact-belt-bar">
            <div className="contact-belt-head">
              <h2 className="div-title">Central Gujarat Belt.</h2>
              <p className="about-story-body" style={{ marginTop: 8 }}>
                Active architecture, interior, and site supervision across Anand and nearby hubs.
              </p>
            </div>
            <div className="contact-belt-cities" aria-label="Service cities">
              {SERVICE_REGIONS.map((city, idx) => (
                <span key={city} className="contact-belt-city">
                  {city}
                  {idx < SERVICE_REGIONS.length - 1 && (
                    <span className="contact-belt-sep" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="contact-quick-faq-head">
            <h3>Before You Enquire</h3>
            <Link to="/faq" className="contact-faq-all-link">
              <span>Explore All FAQs</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="about-values-matrix contact-quick-matrix">
            {QUICK_FAQS.map((item) => (
              <article key={item.num} className="about-value-cell" tabIndex={0}>
                <div className="about-value-cell-top">
                  <h3>{item.q}</h3>
                </div>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
