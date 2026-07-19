/**
 * API endpoint constants — matched to FastAPI backend routes.
 * Source of truth: app/main.py (prefix /api/v1) + router files.
 *
 * All routers are mounted with prefix="/api/v1":
 *   - auth_router: prefix="/auth"
 *   - users_router: no prefix (paths include /users/)
 *   - wardrobe_router: no prefix (paths include /wardrobe/)
 *   - outfits_router: no prefix (paths include /outfits/)
 */
export const ENDPOINTS = {
  AUTH: {
    /** POST — Register new user. Body: { name, email, password } → UserResponse */
    REGISTER: '/auth/register',
    /** POST — Verify email. Body: { email, code } → { success, message } */
    VERIFY: '/auth/verify',
    /** POST — Login. Body: { email, password } → TokenResponse */
    LOGIN: '/auth/login',
  },
  USER: {
    /** POST — Upload profile image. Multipart: file */
    PROFILE_IMAGE: (userId: number) => `/users/${userId}/profile-image`,
    /** GET — Get user profile → UserProfileResponse */
    GET_PROFILE: (userId: number) => `/users/${userId}/profile`,
    /** PUT — Update user profile. Body: UserProfileUpdateRequest → UserProfileResponse */
    UPDATE_PROFILE: (userId: number) => `/users/${userId}/profile`,
  },
  ONBOARDING: {
    /** POST — Save onboarding progress. Maps to user profile update. */
    SAVE_PROGRESS: (userId: number) => `/users/${userId}/profile`,
    /** GET — Retrieve saved onboarding progress. Maps to user profile get. */
    GET_PROGRESS: (userId: number) => `/users/${userId}/profile`,
    /** POST — Final onboarding submission. Maps to user profile update. */
    SUBMIT: (userId: number) => `/users/${userId}/profile`,
  },
  WARDROBE: {
    /** POST — Upload wardrobe item. Multipart: file + form(category, brand?, notes?) → WardrobeItemResponse */
    UPLOAD: (userId: number) => `/wardrobe/${userId}/upload`,
  },
  OUTFITS: {
    /** GET — Get daily outfit recommendation → DailyOutfitResponse */
    DAILY: (userId: number) => `/outfits/${userId}/daily`,
  },
} as const;
