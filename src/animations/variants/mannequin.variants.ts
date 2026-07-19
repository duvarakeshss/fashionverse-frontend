import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';

/**
 * Mannequin container — orchestrates piece-by-piece outfit reveal.
 */
export const mannequinContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.4,
      delayChildren: 0.2,
    },
  },
};

/**
 * Individual clothing piece — slides into position on the mannequin.
 * Direction varies per piece (pants from bottom, shirt from right, etc.)
 */
export const mannequinPieceVariants = {
  /** Bottom-wear (pants, skirts) — slides up from below */
  bottom: {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: duration.slow,
        ease: ease.decelerate,
      },
    },
  } satisfies Variants,

  /** Top-wear (shirts, blouses) — slides in from right */
  top: {
    hidden: { opacity: 0, x: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: duration.slow,
        ease: ease.decelerate,
      },
    },
  } satisfies Variants,

  /** Outerwear (jackets, coats) — scales in from center */
  outer: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 20,
      },
    },
  } satisfies Variants,

  /** Accessories (bags, hats, jewelry) — fades in with subtle bounce */
  accessory: {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 15,
      },
    },
  } satisfies Variants,

  /** Footwear — slides up from bottom with bounce */
  footwear: {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 250,
        damping: 18,
      },
    },
  } satisfies Variants,
} as const;
