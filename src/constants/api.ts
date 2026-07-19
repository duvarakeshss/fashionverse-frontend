/**
 * API configuration constants.
 */
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
  TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT) || 15000,
  MAX_RETRIES: 3,
  RETRY_DELAY_BASE: 1000,
} as const;

/**
 * Upload configuration.
 */
export const UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB (matches backend MAX_CONTENT_LENGTH)
  MAX_BATCH_SIZE: 50,
  CONCURRENT_UPLOADS: 3,
  ACCEPTED_TYPES: {
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'image/webp': ['.webp'],
  },
  COMPRESSION_TARGET: 800 * 1024, // 800KB
  MAX_DIMENSION: 2048,
} as const;

/**
 * Cache durations (milliseconds).
 */
export const CACHE_TIMES = {
  SHORT: 1 * 60 * 1000, // 1 minute
  MEDIUM: 5 * 60 * 1000, // 5 minutes
  LONG: 30 * 60 * 1000, // 30 minutes
  VERY_LONG: 60 * 60 * 1000, // 1 hour
} as const;
