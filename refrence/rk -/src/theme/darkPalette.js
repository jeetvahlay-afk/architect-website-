/**
 * Single source of truth for non-CSS dark-theme architectural color values
 * (Nocturnal Basalt, Oxidized Verdigris Copper & Alabaster Chalk).
 * Mirrors the CSS custom properties defined under `html[data-theme="dark"]` in src/index.css.
 */
export const DARK_PALETTE = Object.freeze({
  canvas: '#111210',
  surface: '#181A17',
  surfaceAlt: '#141614',
  elevated: '#1F221E',
  hover: '#282C26',
  ink: '#EFECE4',
  accent: '#8FB8A4',
  accentSoft: '#B8D6C7',
  accentStrong: '#355949',
  accentStrongHover: '#2B493B',
  spotlightRgba: 'rgba(143, 184, 164, 0.16)',
  threeAccentHex: 0x8fb8a4,
  svgBorderRgba: 'rgba(143, 184, 164, 0.28)',
  svgBorderFaintRgba: 'rgba(143, 184, 164, 0.14)',
  svgBorderMediumRgba: 'rgba(143, 184, 164, 0.42)',
  svgAccentFillRgba: 'rgba(143, 184, 164, 0.16)',
  svgInkSecondaryRgba: 'rgba(239, 236, 228, 0.78)',
  svgInkMutedRgba: 'rgba(239, 236, 228, 0.56)',
});
