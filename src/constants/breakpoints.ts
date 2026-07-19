/**
 * Responsive breakpoints — mirrors Tailwind CSS defaults.
 * Use for JavaScript-side media queries (useMediaQuery hook).
 */
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

/**
 * Media query strings for use with useMediaQuery hook.
 */
export const MEDIA_QUERIES = {
  MOBILE: `(max-width: ${BREAKPOINTS.MD - 1}px)`,
  TABLET: `(min-width: ${BREAKPOINTS.MD}px) and (max-width: ${BREAKPOINTS.LG - 1}px)`,
  DESKTOP: `(min-width: ${BREAKPOINTS.LG}px)`,
  TOUCH: '(hover: none) and (pointer: coarse)',
  REDUCED_MOTION: '(prefers-reduced-motion: reduce)',
  DARK_MODE: '(prefers-color-scheme: dark)',
} as const;
