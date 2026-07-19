import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/api/query-keys';
import { useAuth } from '@/contexts/auth.context';
import { onboardingService } from '../services/onboarding.service';
import type { OnboardingProgressResponse } from '../services/onboarding.service';
import type { OnboardingData } from '../types/onboarding.types';

/* ═══════════════════════════════════════════════════════════════
   ONBOARDING REACT QUERY HOOKS
   ═══════════════════════════════════════════════════════════════ */

/**
 * Fetch saved onboarding progress — used to resume an interrupted flow.
 * Only enabled when the user is authenticated (has a valid stored ID).
 */
export function useOnboardingProgress() {
  const { isAuthenticated } = useAuth();

  return useQuery<OnboardingProgressResponse>({
    queryKey: queryKeys.onboarding.progress(),
    queryFn: () => onboardingService.getProgress(),
    staleTime: Infinity,
    retry: 1,
    enabled: isAuthenticated,
  });
}

/**
 * Autosave progress — fires silently on step transitions.
 * No loading UI — this runs in the background.
 */
export function useSaveProgress() {
  return useMutation({
    mutationFn: ({ data, step }: { data: OnboardingData; step: number }) =>
      onboardingService.saveProgress(data, step),
    // Silent — no success/error toasts for autosave
  });
}

/**
 * Final onboarding submission — marks the user's onboarding as complete.
 * Updates the local auth user state so the OnboardingGuard sees profile fields.
 */
export function useSubmitOnboarding() {
  const queryClient = useQueryClient();
  const { user, setUser } = useAuth();

  return useMutation({
    mutationFn: ({ data, step }: { data: OnboardingData; step: number }) =>
      onboardingService.submit(data, step),
    onSuccess: (_response, { data }) => {
      // Update local auth user state with onboarding data so guards see it immediately
      if (user) {
        setUser({
          ...user,
          gender: data.gender ?? user.gender,
          body_shape: data.bodyShape ?? user.body_shape,
          climate_preference: data.climate ?? user.climate_preference,
          preferred_style: [
            ...(data.palettes ?? []),
            ...(data.occasions ?? []),
            ...(data.goals ?? []),
          ],
          favorite_colors: data.brands.length > 0 ? data.brands : user.favorite_colors,
        });
      }
      // Invalidate queries so fresh data is fetched
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: queryKeys.onboarding.all });
    },
  });
}

/**
 * Upload a wardrobe item image.
 */
export function useUploadWardrobeItem() {
  return useMutation({
    mutationFn: (file: File) => onboardingService.uploadWardrobeItem(file),
  });
}
