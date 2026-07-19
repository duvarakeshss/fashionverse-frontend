import { QueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

/**
 * TanStack Query client with production-grade defaults.
 *
 * - 5 min stale time: data is considered fresh for 5 minutes
 * - 30 min GC: unused cache entries are garbage collected after 30 minutes
 * - 2 retries with exponential backoff
 * - Refetch on window focus for up-to-date data
 * - Global error handler shows toast for unexpected failures
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
      onError: (error) => {
        const message =
          error instanceof Error ? error.message : 'An unexpected error occurred';
        toast.error(message);
      },
    },
  },
});
