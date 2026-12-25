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
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <div className="partner-tile-text">
        <span className="partner-tile-name">{partner.name}</span>
        {partner.category && (
          <span className="partner-tile-category">{partner.category}</span>
        )}
      </div>
    </div>
  );
}
