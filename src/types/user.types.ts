/**
 * User types — matched to backend UserResponse / UserProfileResponse.
 * Source of truth: app/schemas/auth.py → UserResponse, app/schemas/user.py → UserProfileResponse
 */

/** Core user returned by auth endpoints (login, register). */
export interface User {
  id: number;
  name: string;
  email: string;
  is_verified: boolean;
  profile_image: string | null;
  age: number | null;
  gender: string | null;
  height: number | null;
  weight: number | null;
  location: string | null;
  climate_preference: string | null;
  skin_tone: string | null;
  body_shape: string | null;
  preferred_fit: string | null;
  preferred_style: string[] | null;
  favorite_colors: string[] | null;
  colors_to_avoid: string[] | null;
}

/**
 * Profile update request payload.
 * Source of truth: app/schemas/user.py → UserProfileUpdateRequest
 * All fields optional — only provided fields are updated.
 */
export interface UserProfileUpdatePayload {
  age?: number | null;
  gender?: string | null;
  height?: number | null;
  weight?: number | null;
  location?: string | null;
  climate_preference?: string | null;
  skin_tone?: string | null;
  body_shape?: string | null;
  preferred_fit?: 'Slim' | 'Regular' | 'Oversized' | null;
  preferred_style?: string[];
  favorite_colors?: string[];
  colors_to_avoid?: string[];
}

/**
 * Profile image upload response.
 * Source of truth: app/schemas/user.py → ProfileImageUploadResponse
 */
export interface ProfileImageUploadResponse {
  success: boolean;
  message: string;
  image_url: string;
  filename: string;
}
