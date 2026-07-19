import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';

/**
 * Page-level transition variants.
 * Used with AnimatePresence at the layout level, keyed by route pathname.
 */
export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.normal,
      ease: ease.decelerate,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: duration.fast,
      ease: ease.accelerate,
    },
  },
};

/**
 * Slide-from-right variant for forward navigation.
 */
export const pageSlideRightVariants: Variants = {
  initial: {
    opacity: 0,
    x: 24,
  },
  enter: {
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.normal,
      ease: ease.decelerate,
    },
  },
  exit: {
    opacity: 0,
    x: -24,
    transition: {
      duration: duration.fast,
      ease: ease.accelerate,
    },
  },
};

/**
 * Fade-only variant for minimal page transitions.
 */
export const pageFadeVariants: Variants = {
  initial: { opacity: 0 },
  enter: {
    opacity: 1,
    transition: { duration: duration.normal, ease: ease.smooth },
  },
  exit: {
    opacity: 0,
    transition: { duration: duration.fast, ease: ease.smooth },
  },
};
