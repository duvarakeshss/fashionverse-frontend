import { createContext, useContext } from 'react';

export interface MotionContextValue {
  /** Whether the user prefers reduced motion */
  prefersReducedMotion: boolean;
  /** Whether animations should be enabled (respects user preference) */
  shouldAnimate: boolean;
}

export const MotionContext = createContext<MotionContextValue>({
  prefersReducedMotion: false,
  shouldAnimate: true,
});

export function useMotion(): MotionContextValue {
  return useContext(MotionContext);
}
