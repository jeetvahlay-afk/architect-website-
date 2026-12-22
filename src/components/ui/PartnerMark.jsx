/**
 * Renders an architectural partner SVG mark or custom image asset inside a partner tile.
 */
export function PartnerMark({ partner }) {
  if (partner.logoSrc) {
    return (
      <img
        src={partner.logoSrc}
        alt={partner.name}
        loading="lazy"
        className="partner-tile-img"
      />
    );
  }

  switch (partner.variant) {
    case 'monogram':
      return (
        <svg viewBox="0 0 120 48" className="partner-tile-svg" aria-hidden="true">
          <rect x="28" y="10" width="12" height="28" rx="6" fill="none" stroke="currentColor" strokeWidth="3.2" />
          <rect x="44" y="10" width="12" height="28" rx="6" fill="none" stroke="currentColor" strokeWidth="3.2" />
          <path d="M64 10 V30 C64 35 76 35 76 30 V10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="88" cy="14" r="3" fill="currentColor" />
        </svg>
      );
    case 'bars':
      return (
        <svg viewBox="0 0 140 48" className="partner-tile-svg" aria-hidden="true">
          <path d="M22 36 L28 12 H35 L29 36 Z M40 36 L46 12 H53 L47 36 Z M58 36 L64 12 H78 L72 36 Z M83 36 L89 12 H96 L90 36 Z M101 36 L107 12 H114 L108 36 Z" fill="currentColor" />
          <circle cx="120" cy="14" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'script':
      return (
        <svg viewBox="0 0 140 48" className="partner-tile-svg" aria-hidden="true">
          <path
            d="M24 34 C38 14, 52 14, 54 28 C56 38, 70 12, 82 24 C90 32, 102 18, 118 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="20" y1="36" x2="112" y2="26" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'outlined':
      return (
        <svg viewBox="0 0 150 48" className="partner-tile-svg" aria-hidden="true">
          <rect x="20" y="13" width="98" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <line x1="34" y1="24" x2="104" y2="24" stroke="currentColor" strokeWidth="2.5" />
          <path d="M126 14 L129 21 L136 24 L129 27 L126 34 L123 27 L116 24 L123 21 Z" fill="currentColor" />
        </svg>
      );
    case 'crosshair':
      return (
        <svg viewBox="0 0 140 48" className="partner-tile-svg" aria-hidden="true">
          <path d="M36 12 V36 M24 24 H48" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="36" cy="24" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <text x="58" y="22" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="var(--font-primary)">STUDIO</text>
          <text x="58" y="34" fill="currentColor" fontSize="9.5" fontWeight="500" opacity="0.65" fontFamily="var(--font-primary)">STRUCTURAL</text>
        </svg>
      );
    case 'axon':
      return (
        <svg viewBox="0 0 140 48" className="partner-tile-svg" aria-hidden="true">
          <polygon points="34,32 42,16 74,16 66,32" fill="none" stroke="currentColor" strokeWidth="2.6" />
          <polygon points="78,32 86,16 106,16 98,32" fill="currentColor" />
          <circle cx="98" cy="18" r="12" fill="none" stroke="currentColor" strokeWidth="1.3" opacity="0.7" />
          <line x1="98" y1="3" x2="98" y2="33" stroke="currentColor" strokeWidth="1" opacity="0.55" />
          <line x1="83" y1="18" x2="113" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 48" className="partner-tile-svg" aria-hidden="true">
          <path
            d="M34 36 V22 C34 13, 48 13, 48 22 V36 M48 26 H86 V36 H34 Z"
            fill="currentColor"
          />
          <circle cx="76" cy="16" r="4" fill="currentColor" />
        </svg>
      );
  }
}
