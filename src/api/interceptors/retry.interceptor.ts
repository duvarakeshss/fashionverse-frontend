import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_CONFIG } from '@/constants/api';

interface RetryConfig extends InternalAxiosRequestConfig {
  _retryCount?: number;
}

/**
 * Retry interceptor — retries failed requests with exponential backoff.
 *
 * Only retries:
 * - Server errors (5xx)
 * - Network errors
 * - Timeout errors
 *
 * Does NOT retry:
 * - Client errors (4xx)
 * - POST requests (not idempotent) — unless explicitly marked
 */
export function setupRetryInterceptor(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const config = error.config as RetryConfig | undefined;

      if (!config) {
        return Promise.reject(error);
      }

      const retryCount = config._retryCount || 0;
      const isRetryable = isRetryableError(error);
      const isIdempotent = isIdempotentMethod(config.method);

      if (!isRetryable || !isIdempotent || retryCount >= API_CONFIG.MAX_RETRIES) {
        return Promise.reject(error);
      }

      config._retryCount = retryCount + 1;

      // Exponential backoff: 1s, 2s, 4s
      const delay = API_CONFIG.RETRY_DELAY_BASE * Math.pow(2, retryCount);

      await sleep(delay);

      return client(config);
    },
  );
}

function isRetryableError(error: AxiosError): boolean {
  // Network error or timeout
  if (!error.response) {
    return error.code !== 'ERR_CANCELED';
  }

  // Server errors (5xx)
  return error.response.status >= 500;
}

function isIdempotentMethod(method?: string): boolean {
  const idempotent = ['get', 'put', 'delete', 'head', 'options'];
  return idempotent.includes(method?.toLowerCase() || '');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
