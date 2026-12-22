import { PARTNER_LOGOS, PARTNERS_HEADER } from '../../data/partners.js';
import { PartnerMark } from '../ui/PartnerMark.jsx';

/**
 * Full-bleed horizontal tiled partner logo marquee positioned beneath Who Are We.
 */
export function PartnersMarqueeSection() {
  const trackItems = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section
      id="partners"
      aria-label="Our studio partners"
      className="partners-section"
    >
      <div className="partners-head">
        <div>
          <h2 className="partners-title">{PARTNERS_HEADER.title}</h2>
        </div>
        <p className="partners-note">{PARTNERS_HEADER.note}</p>
      </div>

      <div className="partners-marquee">
        <div className="partners-track">
          {trackItems.map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              className="partner-tile"
              aria-hidden={idx >= PARTNER_LOGOS.length ? 'true' : undefined}
              title={partner.name}
            >
              <PartnerMark partner={partner} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
