import { useLocation } from 'react-router';
import { useMemo } from 'react';
import { pageVariants, pageSlideRightVariants, pageFadeVariants } from '../variants/page.variants';

/**
 * Returns the appropriate page transition variant based on the current route.
 * Auth routes use fade, main app uses slide-up, nested routes use slide-right.
 */
export function usePageTransition() {
  const location = useLocation();

  const variant = useMemo(() => {
    const path = location.pathname;

    // Auth routes — minimal fade
    if (path.startsWith('/login') || path.startsWith('/register') || path.startsWith('/verify')) {
      return pageFadeVariants;
    }

    // Detail pages — slide from right
    if (path.includes('/') && path.split('/').length > 2) {
      return pageSlideRightVariants;
    }

    // Default — slide up
    return pageVariants;
  }, [location.pathname]);

  return {
    variants: variant,
    key: location.pathname,
    initial: 'initial' as const,
    animate: 'enter' as const,
    exit: 'exit' as const,
  };
}
