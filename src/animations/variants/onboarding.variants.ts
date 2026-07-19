import type { Variants } from 'framer-motion';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';
import { stagger } from '../transitions/duration';

/* ═══════════════════════════════════════════════════════════════
   ONBOARDING ANIMATION VARIANTS
   Premium, cinematic transitions for the styling journey.
   ═══════════════════════════════════════════════════════════════ */

/**
 * Page slide — forward navigation (content enters from right).
 * Used for step-to-step transitions within the onboarding flow.
 */
export const onboardingPageVariants: Variants = {
  initial: {
    opacity: 0,
    x: 60,
  },
  enter: {
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.slow,
      ease: ease.decelerate,
    },
  },
  exit: {
    opacity: 0,
    x: -40,
    transition: {
      duration: duration.normal,
      ease: ease.accelerate,
    },
  },
};

/**
 * Stagger container — orchestrates children entry.
 */
export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.normal,
      delayChildren: 0.15,
    },
  },
};

/**
 * Stagger child — individual item within a stagger container.
 * Used for pills, cards, and section reveals.
 */
export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
    scale: 0.95,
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
};

/**
 * Pill/card selection micro-interaction.
 * Apply as whileTap on selectable elements.
 */
export const selectionTap = {
  scale: 0.97,
  transition: { type: 'spring', stiffness: 400, damping: 17 },
};

/**
 * Fade-up entry for headline and supporting copy.
 */
export const headlineVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: ease.decelerate,
    },
  },
};

export const subheadVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.15,
      ease: ease.decelerate,
    },
  },
};

/**
 * Spotlight reveal — expanding warm light for the Ready screen.
 */
export const spotlightVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.3,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: ease.emphasized,
    },
  },
};

/**
 * Upload thumbnail entry — cinematic zoom-in like a Polaroid.
 */
export const thumbnailEntryVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.15,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: duration.slow,
      ease: ease.decelerate,
    },
  },
};

/**
 * Progress dot fill animation.
 */
export const dotFillVariants: Variants = {
  empty: {
    scale: 1,
    backgroundColor: 'transparent',
  },
  filled: {
    scale: [1, 1.3, 1],
    backgroundColor: 'hsl(38, 60%, 62%)',
    transition: {
      duration: 0.4,
      ease: ease.decelerate,
    },
  },
  current: {
    scale: [1, 1.15, 1],
    backgroundColor: 'hsl(38, 60%, 62%)',
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: ease.smooth,
    },
  },
};
