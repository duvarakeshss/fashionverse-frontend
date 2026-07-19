import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';

/**
 * Modal/Dialog overlay backdrop.
 */
export const modalOverlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.fast, ease: ease.smooth },
  },
  exit: {
    opacity: 0,
    transition: { duration: duration.fast, ease: ease.smooth },
  },
};

/**
 * Modal/Dialog content panel — scale + fade entrance.
 */
export const modalContentVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
      mass: 0.8,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: {
      duration: duration.fast,
      ease: ease.accelerate,
    },
  },
};

/**
 * Drawer / Side panel — slide from right.
 */
export const drawerRightVariants: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  },
  exit: {
    x: '100%',
    transition: {
      duration: duration.normal,
      ease: ease.accelerate,
    },
  },
};

/**
 * Bottom Sheet — slide from bottom with spring physics.
 */
export const bottomSheetVariants: Variants = {
  hidden: { y: '100%' },
  visible: {
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  },
  exit: {
    y: '100%',
    transition: {
      duration: duration.normal,
      ease: ease.accelerate,
    },
  },
};

/**
 * Dropdown menu — origin from top with scale.
 */
export const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -4,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: duration.fast,
      ease: ease.decelerate,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -4,
    transition: {
      duration: duration.instant,
      ease: ease.accelerate,
    },
  },
};
