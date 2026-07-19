import type { Transition } from 'framer-motion';

/**
 * Spring presets for consistent physics-based animations across the app.
 */
export const spring = {
  /** Gentle — for subtle UI movements, tooltips, fades */
  gentle: {
    type: 'spring',
    stiffness: 120,
    damping: 14,
    mass: 1,
  } satisfies Transition,

  /** Snappy — for buttons, cards, interactive feedback */
  snappy: {
    type: 'spring',
    stiffness: 300,
    damping: 24,
    mass: 0.8,
  } satisfies Transition,

  /** Bouncy — for playful elements, celebrations, notifications */
  bouncy: {
    type: 'spring',
    stiffness: 400,
    damping: 10,
    mass: 0.6,
  } satisfies Transition,

  /** Heavy — for modals, drawers, large panels */
  heavy: {
    type: 'spring',
    stiffness: 200,
    damping: 26,
    mass: 1.2,
  } satisfies Transition,
} as const;
