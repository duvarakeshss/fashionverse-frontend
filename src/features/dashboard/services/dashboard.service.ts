import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { User } from '@/types/user.types';
import type { DailyOutfitResponse } from '../types/dashboard.types';

/* ═══════════════════════════════════════════════════════════════
   DASHBOARD API SERVICE
   Fetches user profile and daily outfit from the backend.
   ═══════════════════════════════════════════════════════════════ */

/**
 * Get stored user ID from localStorage.
 * Key matches AuthProvider's storage key ('fashionverse_user').
 */
function getStoredUserId(): number {
  const stored = localStorage.getItem('fashionverse_user');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed?.id) return parsed.id;
    } catch { /* fallthrough */ }
  }
  return 0;
}

export const dashboardService = {
  /** Fetch the authenticated user's profile. */
  async getUserProfile(): Promise<User> {
    const userId = getStoredUserId();
    const { data } = await apiClient.get<User>(ENDPOINTS.USER.GET_PROFILE(userId));
    return data;
  },

  /** Fetch today's outfit recommendation. */
  async getDailyOutfit(): Promise<DailyOutfitResponse> {
    const userId = getStoredUserId();
    const { data } = await apiClient.get<DailyOutfitResponse>(ENDPOINTS.OUTFITS.DAILY(userId));
    return data;
  },
};
