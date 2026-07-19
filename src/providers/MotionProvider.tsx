import { type ReactNode, useMemo } from 'react';
import { MotionContext } from '@/contexts/motion.context';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Motion provider that respects the user's reduced-motion preference.
 *
 * When reduced motion is preferred:
 * - All Framer Motion animations use instant durations
 * - Parallax and scroll-linked animations are disabled
 * - Page transitions become instant fades
 */
export function MotionProvider({ children }: MotionProviderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const value = useMemo(
    () => ({
      prefersReducedMotion,
      shouldAnimate: !prefersReducedMotion,
    }),
    [prefersReducedMotion],
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}
