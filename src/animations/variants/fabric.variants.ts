import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';

/**
 * Fabric flowing motion — silk-like wave effect.
 * Used on splash screen and onboarding backgrounds.
 */
export const fabricWaveVariants: Variants = {
  idle: {
    pathLength: 0,
    opacity: 0,
  },
  flowing: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        duration: duration.dramatic,
        ease: ease.smooth,
      },
      opacity: {
        duration: duration.slow,
        ease: ease.decelerate,
      },
    },
  },
};

/**
 * Fabric drape — gentle swaying motion for decorative elements.
 */
export const fabricDrapeVariants: Variants = {
  idle: {
    rotate: 0,
    skewX: 0,
  },
  sway: {
    rotate: [0, 1, -1, 0.5, 0],
    skewX: [0, 2, -2, 1, 0],
    transition: {
      duration: 4,
      ease: ease.smooth,
      repeat: Infinity,
      repeatType: 'mirror',
    },
  },
};

/**
 * Fabric shimmer — subtle light reflection on fabric surfaces.
 */
export const fabricShimmerVariants: Variants = {
  idle: {
    backgroundPosition: '200% 0',
  },
  shimmer: {
    backgroundPosition: '-200% 0',
    transition: {
      duration: 3,
      ease: ease.linear,
      repeat: Infinity,
    },
  },
};
