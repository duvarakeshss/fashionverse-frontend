import type { AxiosInstance, InternalAxiosRequestConfig, AxiosError } from 'axios';
import type { ApiErrorResponse } from '@/types/api.types';

const TOKEN_STORAGE_KEY = 'fashionverse_token';

/**
 * Get the stored auth token from localStorage.
 */
export function getAccessToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Set (or clear) the auth token in localStorage.
 */
export function setAccessToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // localStorage unavailable (e.g., private browsing)
  }
}

/**
 * Auth interceptor — simplified for the backend's token model.
 *
 * The backend returns a simple simulated JWT on login.
 * No refresh tokens. No cookie-based sessions.
 *
 * - Request: Attaches Bearer token from localStorage if available.
 * - Response: On 401, dispatches 'auth:logout' event to clear state.
 */
export function setupAuthInterceptor(client: AxiosInstance): void {
  // Request interceptor — attach token
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = getAccessToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error),
  );

  // Response interceptor — handle 401
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorResponse>) => {
      if (error.response?.status === 401) {
        // Token is invalid or expired — force logout
        setAccessToken(null);
        window.dispatchEvent(new CustomEvent('auth:logout'));
      }
      return Promise.reject(error);
    },
  );
}
