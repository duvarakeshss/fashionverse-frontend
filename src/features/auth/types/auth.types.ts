/**
 * Auth feature types — email + password authentication.
 * Source of truth: app/schemas/auth.py
 */
import type { User } from '@/types/user.types';

/** POST /auth/register request body */
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

/** POST /auth/login request body */
export interface LoginPayload {
  email: string;
  password: string;
}

/** POST /auth/verify request body */
export interface VerifyPayload {
  email: string;
  code: string;
}

/**
 * POST /auth/login response.
 * Source of truth: app/schemas/auth.py → TokenResponse
 */
export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: User;
}

/**
 * POST /auth/verify response.
 * Source of truth: app/services/auth_service.py → verify_user return
 */
export interface VerifyResponse {
  success: boolean;
  message: string;
}

/** State passed via navigation from Register/Login → Verify page */
export interface VerifyNavigationState {
  email: string;
}
