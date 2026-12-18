/**
 * Motion tokens shared between CSS (globals.css) and GSAP.
 * Keep these values in sync with the --ease / --motion-* variables in globals.css.
 */

/** Brand easing as a cubic-bezier control-point tuple (cubic-bezier(.22,1,.36,1)). */
export const easing = {
  brand: [0.22, 1, 0.36, 1] as const,
  /** CSS string form, for CSS transitions. */
  brandCss: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

/** Durations in milliseconds (CSS-friendly). */
export const durationMs = {
  fast: 150,
  normal: 300,
  reveal: 800,
} as const;

/** Durations in seconds (GSAP-friendly). */
export const duration = {
  fast: durationMs.fast / 1000,
  normal: durationMs.normal / 1000,
  reveal: durationMs.reveal / 1000,
} as const;
