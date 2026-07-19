import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { OnboardingData } from '@/features/onboarding/types/onboarding.types';
import type { UserProfileUpdatePayload, User } from '@/types/user.types';

/* ═══════════════════════════════════════════════════════════════
   ONBOARDING API SERVICE
   Maps onboarding form data to existing backend user profile API.
   Backend is NOT modified — all mappings happen here.
   ═══════════════════════════════════════════════════════════════ */

/**
 * Map onboarding palette IDs to preferred_style entries.
 * The backend stores style as string[]; palettes map to style identifiers.
 */
function mapPalettesToStyles(palettes: string[]): string[] {
  return palettes;
}

/**
 * Serialize OnboardingData into the backend UserProfileUpdatePayload.
 * Strips File objects from wardrobeItems — those are uploaded separately.
 *
 * Mapping:
 *   OnboardingData.gender       → UserProfileUpdatePayload.gender
 *   OnboardingData.height       → UserProfileUpdatePayload.height (parsed to number)
 *   OnboardingData.bodyShape    → UserProfileUpdatePayload.body_shape
 *   OnboardingData.palettes     → UserProfileUpdatePayload.preferred_style
 *   OnboardingData.occasions    → (stored via preferred_style, appended)
 *   OnboardingData.climate      → UserProfileUpdatePayload.climate_preference
 *   OnboardingData.goals        → (stored via preferred_style, appended)
 *   OnboardingData.budgetTier   → (not yet mapped — no backend field)
 *   OnboardingData.brands       → UserProfileUpdatePayload.favorite_colors (repurposed)
 */
function serializeToProfilePayload(data: OnboardingData): UserProfileUpdatePayload {
  // Parse height string to number (cm). Accepts "170", "170cm", "5'8", "5'8\""
  let heightNum: number | null = null;
  if (data.height) {
    const cm = data.height.trim().replace(/\s*cm?$/i, '');
    if (/^\d{2,3}$/.test(cm)) {
      heightNum = parseInt(cm, 10);
    } else {
      const ftMatch = data.height.match(/^(\d)'(\d{1,2})"?$/);
      if (ftMatch) {
        heightNum = Math.round(parseInt(ftMatch[1]!, 10) * 30.48 + parseInt(ftMatch[2]!, 10) * 2.54);
      }
    }
  }

  // Build preferred_style from palettes + occasions + goals
  const preferredStyle = [
    ...mapPalettesToStyles(data.palettes),
    ...data.occasions,
    ...data.goals,
  ];

  return {
    gender: data.gender ?? null,
    height: heightNum,
    body_shape: data.bodyShape ?? null,
    climate_preference: data.climate ?? null,
    preferred_style: preferredStyle.length > 0 ? preferredStyle : undefined,
    // Use favorite_colors to store brand preferences until backend adds a brands field
    favorite_colors: data.brands.length > 0 ? data.brands : undefined,
  };
}

/** Shape returned by the progress retrieval. */
export interface OnboardingProgressResponse {
  currentStep: number;
  data: Partial<OnboardingData>;
}

/** Well-known palette IDs for deserialization. */
const PALETTE_IDS = [
  'monochrome', 'heritage', 'earth-stone', 'soft-light',
  'bold-contrast', 'quiet-luxury', 'after-dark', 'easy-weekend',
];

/** Well-known occasion IDs for deserialization. */
const OCCASION_IDS = [
  'office', 'creative', 'casual', 'workouts', 'dates',
  'events', 'travel', 'home', 'content',
];

/** Well-known goal IDs for deserialization. */
const GOAL_IDS = [
  'dress-better', 'capsule', 'stop-wasting', 'find-style',
  'effortless', 'explore',
];

/**
 * Reconstruct OnboardingData from a User profile response.
 * Allows resuming an interrupted onboarding flow.
 */
function deserializeFromProfile(user: User): Partial<OnboardingData> {
  return {
    gender: (user.gender as OnboardingData['gender']) ?? undefined,
    height: user.height != null ? `${user.height} cm` : undefined,
    bodyShape: (user.body_shape as OnboardingData['bodyShape']) ?? undefined,
    climate: user.climate_preference ?? undefined,
    palettes: user.preferred_style?.filter((s) => PALETTE_IDS.includes(s)) ?? [],
    occasions: user.preferred_style?.filter((s) => OCCASION_IDS.includes(s)) ?? [],
    goals: user.preferred_style?.filter((s) => GOAL_IDS.includes(s)) ?? [],
    brands: user.favorite_colors ?? [],
  };
}

/**
 * Get stored user ID from localStorage.
 * Key must match AuthProvider's storage key ('fashionverse_user').
 */
function getStoredUserId(): number {
  const stored = localStorage.getItem('fashionverse_user');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed?.id) return parsed.id;
    } catch { /* fallthrough */ }
  }
  // Fallback: this will cause a 404 which surfaces as an error state
  return 0;
}

export const onboardingService = {
  /** Autosave progress — called on each step transition. */
  async saveProgress(data: OnboardingData, _currentStep: number): Promise<void> {
    const userId = getStoredUserId();
    const payload = serializeToProfilePayload(data);
    await apiClient.put(ENDPOINTS.USER.UPDATE_PROFILE(userId), payload);
  },

  /** Get saved progress — called on initial load to resume. */
  async getProgress(): Promise<OnboardingProgressResponse> {
    const userId = getStoredUserId();
    const { data: user } = await apiClient.get<User>(ENDPOINTS.USER.GET_PROFILE(userId));

    // Determine approximate step from which fields are filled
    let currentStep = 0;
    if (user.gender || user.body_shape || user.height) currentStep = Math.max(currentStep, 2);
    if (user.preferred_style && user.preferred_style.length > 0) currentStep = Math.max(currentStep, 4);
    if (user.climate_preference) currentStep = Math.max(currentStep, 4);
    if (user.favorite_colors && user.favorite_colors.length > 0) currentStep = Math.max(currentStep, 5);

    return {
      currentStep,
      data: deserializeFromProfile(user),
    };
  },

  /** Final submission — marks onboarding as complete. */
  async submit(data: OnboardingData, _currentStep: number): Promise<{ message: string }> {
    const userId = getStoredUserId();
    const payload = serializeToProfilePayload(data);
    const { data: response } = await apiClient.put<{ message: string }>(
      ENDPOINTS.USER.UPDATE_PROFILE(userId),
      payload,
    );
    return response;
  },

  /** Upload a single wardrobe item image. */
  async uploadWardrobeItem(file: File): Promise<{ id: string; url: string }> {
    const userId = getStoredUserId();
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await apiClient.post<{ id: string; url: string }>(
      ENDPOINTS.WARDROBE.UPLOAD(userId),
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    return data;
  },
};
