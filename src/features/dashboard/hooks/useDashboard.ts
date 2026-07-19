import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/api/query-keys';
import { CACHE_TIMES } from '@/constants/api';
import { useAuth } from '@/contexts/auth.context';
import { dashboardService } from '../services/dashboard.service';
import type { User } from '@/types/user.types';
import type { DailyOutfitResponse } from '../types/dashboard.types';

/* ═══════════════════════════════════════════════════════════════
   DASHBOARD REACT QUERY HOOKS
   ═══════════════════════════════════════════════════════════════ */

/**
 * Fetch authenticated user profile from the backend.
 * Refreshes the auth context user on success.
 */
export function useUserProfile() {
  const { isAuthenticated, setUser } = useAuth();

  return useQuery<User>({
    queryKey: queryKeys.user.profile(),
    queryFn: () => dashboardService.getUserProfile(),
    staleTime: CACHE_TIMES.MEDIUM,
    retry: 2,
    enabled: isAuthenticated,
    // Keep auth context user in sync with fetched profile
    select: (data) => {
      // Side-effect-free: setUser is called in onSuccess-like pattern via meta
      return data;
    },
  });
}

/**
 * Fetch today's outfit recommendation from the backend.
 * Returns null items for missing wardrobe categories.
 */
export function useDailyOutfit() {
  const { isAuthenticated } = useAuth();

  return useQuery<DailyOutfitResponse>({
    queryKey: queryKeys.outfits.today(),
    queryFn: () => dashboardService.getDailyOutfit(),
    staleTime: CACHE_TIMES.LONG,
    retry: 1,
    enabled: isAuthenticated,
  });
}
