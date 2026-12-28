import {
  Building2,
  Compass,
  Grid2x2,
  Layers,
  Lightbulb,
  SlidersHorizontal,
  SquareStack,
} from 'lucide-react';

const ICON_MAP = {
  structure: Building2,
  glazing: Grid2x2,
  stone: Layers,
  timber: SquareStack,
  lighting: Lightbulb,
  mep: SlidersHorizontal,
  civil: Compass,
};

/**
 * Renders a partner logo image when provided, or a clean structured icon + label tile.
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

  const Icon = ICON_MAP[partner.icon] || Building2;

  return (
    <div className="partner-tile-content">
      <div className="partner-tile-icon" aria-hidden="true">
        <Icon size={34} strokeWidth={1.5} />
      </div>
      <div className="partner-tile-text">
        {partner.code && (
          <span className="partner-tile-code">{partner.code}</span>
        )}
        <span className="partner-tile-name">{partner.name}</span>
        {partner.category && (
          <span className="partner-tile-category">{partner.category}</span>
        )}
      </div>
    </div>
  );
}
