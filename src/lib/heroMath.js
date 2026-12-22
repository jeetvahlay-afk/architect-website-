/**
 * Animation timing lookup tables and image loading helpers for the split-reveal hero.
 */
export const S_ARR = [
  0, 0, 1, 2, 3, 6, 10, 15, 22, 30, 40, 51, 64, 79, 95, 112, 129, 148, 166.5,
  185, 203.5, 222, 240.5, 259, 277.5, 296, 314.5, 333, 351.5,
].map((value) => value / 664);

export const P_ARR = [
  0, 0.005, 0.012, 0.019, 0.021, 0.03, 0.043, 0.061, 0.082, 0.109, 0.141, 0.176,
  0.216, 0.261, 0.308, 0.358, 0.41, 0.464, 0.518, 0.573, 0.626, 0.678, 0.727,
  0.773, 0.814, 0.852, 0.885, 0.915, 0.938, 0.958, 0.972, 0.983, 0.992, 0.996,
  0.999, 1,
];

export const NIGHT = [
  0, 0.02, 0.04, 0.05, 0.07, 0.09, 0.11, 0.14, 0.18, 0.21, 0.26, 0.3, 0.36,
  0.41, 0.48, 0.54, 0.6, 0.67, 0.74, 0.79, 0.85, 0.91, 0.98, 1,
];

export const PAN = [
  0, 0.25, 0.5, 1.25, 2.5, 4.25, 6.5, 9.5, 13.25, 17.5, 22.5, 28.25, 34.25,
  40.75, 47.75, 55.25, 62.75, 70.5, 78.5, 86.5, 94.25, 101.5, 108.5, 114.75,
  120.75, 125.75, 130.25, 133.75, 136.5, 138.5, 139.5, 139.75,
].map((value) => value / 139.75);

export const LEDGE = [
  1.02, 0.978, 0.95, 0.921, 0.895, 0.871, 0.851, 0.834, 0.818, 0.807, 0.801,
  0.799,
];

export const HERO_PIECE_ORDER = [4, 3, 5, 2, 6, 1, 7, 0, 8];

/**
 * Builds mutable slice geometry definitions for the hero facade split reveal.
 */
export function createHeroPieces() {
  return [
    { a: 0, b: 0.18, ea: -0.09, eb: 0.18 },
    { a: 0.18, b: 0.3 },
    { a: 0.3, b: 0.38 },
    { a: 0.38, b: 0.44 },
    { a: 0.44, b: 0.56 },
    { a: 0.56, b: 0.62 },
    { a: 0.62, b: 0.72 },
    { a: 0.72, b: 0.82 },
    { a: 0.82, b: 1, ea: 0.82, eb: 1.09 },
  ].map((piece) => ({
    ...piece,
    ea: piece.ea === undefined ? piece.a : piece.ea,
    eb: piece.eb === undefined ? piece.b : piece.eb,
    travel: 0,
    dir: 1,
    off: 0,
  }));
}

/**
 * Linearly interpolates a numeric lookup array offset by `start`.
 */
export function lut(arr, start, frame) {
  const index = frame - start;
  if (!(index > 0)) return arr[0];
  if (index >= arr.length - 1) return arr[arr.length - 1];
  const base = Math.floor(index);
  return arr[base] + (arr[base + 1] - arr[base]) * (index - base);
}

/**
 * Clamps numeric value strictly within `[min, max]`.
 */
export function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

/**
 * Loads and pre-decodes an HTMLImageElement for stutter-free WebGL upload.
 */
export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() =>
        resolve(img)
      );
    };
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}
