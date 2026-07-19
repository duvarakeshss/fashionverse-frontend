/**
 * Duration tokens for consistent animation timing.
 * Maps to CSS custom properties defined in globals.css.
 */
export const duration = {
  /** 75ms — instant feedback (active states, toggles) */
  instant: 0.075,

  /** 150ms — fast transitions (hover, focus, micro-interactions) */
  fast: 0.15,

  /** 300ms — normal transitions (page elements, cards) */
  normal: 0.3,

  /** 500ms — slow transitions (modals, drawers, panels) */
  slow: 0.5,

  /** 1000ms — glacial transitions (splash, onboarding, celebrations) */
  glacial: 1,

  /** 1500ms — dramatic sequences */
  dramatic: 1.5,
} as const;

/**
 * Stagger delay for list items.
 */
export const stagger = {
  /** Fast stagger for small lists (3-5 items) */
  fast: 0.05,

  /** Normal stagger for medium lists (5-15 items) */
  normal: 0.08,

  /** Slow stagger for dramatic reveals */
  slow: 0.12,
} as const;
