import { useMediaQuery } from './useMediaQuery';
import { MEDIA_QUERIES } from '@/constants/breakpoints';

/**
 * Detects user's reduced-motion preference.
 * Used by MotionProvider to disable/simplify animations.
 */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery(MEDIA_QUERIES.REDUCED_MOTION);
}
