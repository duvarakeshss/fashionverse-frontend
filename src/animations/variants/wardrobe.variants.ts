import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';

/**
 * Wardrobe door opening — two panels rotating on Y axis.
 */
export const wardrobeDoorLeftVariants: Variants = {
  closed: {
    rotateY: 0,
    originX: 0,
  },
  open: {
    rotateY: -75,
    originX: 0,
    transition: {
      duration: duration.glacial,
      ease: ease.decelerate,
    },
  },
};

export const wardrobeDoorRightVariants: Variants = {
  closed: {
    rotateY: 0,
    originX: 1,
  },
  open: {
    rotateY: 75,
    originX: 1,
    transition: {
      duration: duration.glacial,
      ease: ease.decelerate,
      delay: 0.1,
    },
  },
};

/**
 * Wardrobe contents — revealed after doors open.
 */
export const wardrobeContentsVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delay: 0.6,
      duration: duration.slow,
      ease: ease.decelerate,
      staggerChildren: 0.08,
    },
  },
};

/**
 * Wardrobe scanning animation — horizontal sweep line.
 */
export const wardrobeScanLineVariants: Variants = {
  idle: {
    x: '-100%',
    opacity: 0,
  },
  scanning: {
    x: '100%',
    opacity: [0, 1, 1, 0],
    transition: {
      duration: 2,
      ease: ease.linear,
      repeat: Infinity,
      repeatDelay: 0.5,
    },
  },
  complete: {
    x: '100%',
    opacity: 0,
    transition: {
      duration: duration.normal,
      ease: ease.accelerate,
    },
  },
};
