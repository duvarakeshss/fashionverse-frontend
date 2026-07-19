import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';
import { stagger } from '../transitions/duration';

/**
 * Staggered list container — orchestrates children enter/exit.
 */
export const listContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger.normal,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: stagger.fast,
      staggerDirection: -1,
    },
  },
};

/**
 * List item — each child in a staggered list.
 */
export const listItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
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
 * Horizontal list item — for horizontal scrolling lists.
 */
export const horizontalListItemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 20,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.normal,
      ease: ease.decelerate,
    },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: {
      duration: duration.fast,
      ease: ease.accelerate,
    },
  },
};

/**
 * Grid container with stagger — for masonry/grid layouts.
 */
export const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger.fast,
      delayChildren: 0.05,
    },
  },
};
