import { useMemo } from 'react';
import type { Variants } from 'framer-motion';
import { stagger } from '../transitions/duration';
import { ease } from '../transitions/ease';
import { duration } from '../transitions/duration';

interface UseStaggerChildrenOptions {
  /** Delay between each child */
  staggerDelay?: number;
  /** Delay before first child starts */
  initialDelay?: number;
  /** Duration for each child's animation */
  childDuration?: number;
}

/**
 * Creates staggered container + item variants for list animations.
 * Avoids creating new variant objects on every render.
 */
export function useStaggerChildren(options: UseStaggerChildrenOptions = {}) {
  const {
    staggerDelay = stagger.normal,
    initialDelay = 0.1,
    childDuration = duration.normal,
  } = options;

  const variants = useMemo(() => {
    const container: Variants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: staggerDelay,
          delayChildren: initialDelay,
        },
      },
    };

    const item: Variants = {
      hidden: { opacity: 0, y: 16 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: childDuration,
          ease: ease.decelerate,
        },
      },
    };

    return { container, item };
  }, [staggerDelay, initialDelay, childDuration]);

  return variants;
}
