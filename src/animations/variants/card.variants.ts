import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';

/**
 * Card reveal animation — soft entrance with optional hover and tap states.
 */
export const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: duration.normal,
      ease: ease.decelerate,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    transition: {
      duration: duration.fast,
      ease: ease.accelerate,
    },
  },
  hover: {
    y: -4,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
    },
  },
  tap: {
    scale: 0.97,
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 30,
    },
  },
};

/**
 * Wardrobe card — special variant with a more subtle entrance.
 */
export const wardrobeCardVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: duration.normal,
      ease: ease.smooth,
    },
  },
  hover: {
    y: -2,
    boxShadow: '0 10px 15px hsl(0 0% 0% / 0.08), 0 4px 6px hsl(0 0% 0% / 0.04)',
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
    },
  },
  tap: {
    scale: 0.98,
  },
};

/**
 * Outfit card — layered reveal effect.
 */
export const outfitCardVariants: Variants = {
  hidden: {
    opacity: 0,
    rotateX: 8,
    y: 30,
  },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: {
      duration: duration.slow,
      ease: ease.decelerate,
    },
  },
  hover: {
    y: -6,
    rotateX: 2,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 20,
    },
  },
  tap: {
    scale: 0.97,
  },
};
