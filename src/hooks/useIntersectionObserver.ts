import { useEffect, useRef, useState, useCallback } from 'react';

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  /** If true, stop observing after the first intersection */
  triggerOnce?: boolean;
  /** If true, the observer is enabled */
  enabled?: boolean;
}

/**
 * Tracks whether an element is visible in the viewport.
 * Used for lazy loading, infinite scroll triggers, and card reveal animations.
 */
export function useIntersectionObserver<T extends HTMLElement = HTMLDivElement>(
  options: UseIntersectionObserverOptions = {},
) {
  const { threshold = 0, root = null, rootMargin = '0px', triggerOnce = false, enabled = true } = options;

  const ref = useRef<T | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const callbackRef = useCallback(
    (node: T | null) => {
      ref.current = node;
    },
    [],
  );

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setIsIntersecting(entry.isIntersecting);

          if (entry.isIntersecting && triggerOnce) {
            observer.unobserve(element);
          }
        }
      },
      { threshold, root, rootMargin },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, root, rootMargin, triggerOnce, enabled]);

  return { ref: callbackRef, isIntersecting };
}
