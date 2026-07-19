import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';

/**
 * Splash screen container — orchestrates letter and fabric animations.
 */
export const splashContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.3,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: duration.slow,
      ease: ease.accelerate,
      when: 'afterChildren',
    },
  },
};

/**
 * Individual letter in the brand name — clip-path reveal from bottom.
 */
export const splashLetterVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    rotateX: 90,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: duration.slow,
      ease: ease.decelerate,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: duration.normal,
      ease: ease.accelerate,
    },
  },
};

/**
 * Splash tagline — fades in after brand name.
 */
export const splashTaglineVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 1.2,
      duration: duration.slow,
      ease: ease.decelerate,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: duration.fast,
    },
  },
};
