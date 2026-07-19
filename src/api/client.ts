import axios from 'axios';
import { API_CONFIG } from '@/constants/api';
import { setupAuthInterceptor } from './interceptors/auth.interceptor';
import { setupErrorInterceptor } from './interceptors/error.interceptor';
import { setupRetryInterceptor } from './interceptors/retry.interceptor';

/**
 * Configured Axios instance with all interceptors.
 *
 * Interceptor pipeline:
 * Request:  auth (add token) → retry (tag request)
 * Response: retry (handle 5xx) → error (normalize) → auth (handle 401)
 */
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Install interceptors in order
setupAuthInterceptor(apiClient);
setupErrorInterceptor(apiClient);
setupRetryInterceptor(apiClient);

export { apiClient };
