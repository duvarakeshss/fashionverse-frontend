import type { AxiosInstance, AxiosError } from 'axios';
import type { ApiError, ApiErrorResponse } from '@/types/api.types';

/**
 * Error interceptor — normalizes backend errors into a consistent ApiError shape.
 *
 * Backend error format: { success: false, detail: "error message" }
 * Validation errors: { success: false, detail: "field -> path: message; ..." }
 */
export function setupErrorInterceptor(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorResponse>) => {
      const normalized: ApiError = {
        code: 'UNKNOWN_ERROR',
        message: 'An unexpected error occurred',
        statusCode: 500,
      };

      if (error.response) {
        // Server responded with an error status
        const { status, data } = error.response;
        normalized.statusCode = status;
        normalized.code = `HTTP_${status}`;

        if (data && typeof data === 'object' && 'detail' in data) {
          // Backend returns { success: false, detail: "..." }
          normalized.message = data.detail;
        } else if (typeof data === 'string') {
          normalized.message = data;
        } else {
          normalized.message = getDefaultMessage(status);
        }
      } else if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
        // Request timed out
        normalized.code = 'TIMEOUT';
        normalized.message = 'Request timed out. Please try again.';
        normalized.statusCode = 408;
      } else if (!navigator.onLine || error.message === 'Network Error') {
        // Network error / offline
        normalized.code = 'NETWORK_ERROR';
        normalized.message = 'No internet connection. Please check your network.';
        normalized.statusCode = 0;
      } else if (error.code === 'ERR_CANCELED') {
        // Request was cancelled
        normalized.code = 'CANCELLED';
        normalized.message = 'Request was cancelled.';
        normalized.statusCode = 0;
      }

      // Reject with a proper Error object so React Query treats it correctly
      const apiError = new Error(normalized.message);
      Object.assign(apiError, normalized);
      return Promise.reject(apiError);
    },
  );
}

function getDefaultMessage(status: number): string {
  const messages: Record<number, string> = {
    400: 'Invalid request. Please check your input.',
    401: 'Your session has expired. Please log in again.',
    403: 'Email not verified. Please check your inbox.',
    404: 'The requested resource was not found.',
    413: 'File exceeds the 10MB size limit.',
    422: 'The provided data is invalid.',
    429: 'Too many requests. Please wait a moment.',
    500: 'Something went wrong on our end. Please try again.',
  };

  return messages[status] || 'An unexpected error occurred.';
}
