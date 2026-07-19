/**
 * Easing curves for tween-based animations.
 * Used when spring physics aren't appropriate (e.g., opacity, color transitions).
 */
export const ease = {
  /** Smooth — general purpose, Apple-like feel */
  smooth: [0.25, 0.1, 0.25, 1] as const,

  /** Decelerate — entering elements (fast start, slow end) */
  decelerate: [0, 0, 0.2, 1] as const,

  /** Accelerate — exiting elements (slow start, fast end) */
  accelerate: [0.4, 0, 1, 1] as const,

  /** Emphasized — for dramatic, attention-grabbing transitions */
  emphasized: [0.2, 0, 0, 1] as const,

  /** Linear — constant speed, for progress bars and loops */
  linear: [0, 0, 1, 1] as const,
} as const;
