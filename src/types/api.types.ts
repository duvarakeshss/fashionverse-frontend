/**
 * API response types — matched to backend error/response patterns.
 *
 * Backend error shape: { success: false, detail: string }
 * Backend success shape: direct model (no wrapper)
 */

/**
 * Backend error response shape.
 * Source of truth: app/main.py exception handlers
 */
export interface ApiErrorResponse {
  success: false;
  detail: string;
}

/**
 * Normalized API error used throughout the frontend.
 * Created by the error interceptor from backend responses.
 */
export interface ApiError {
  code: string;
  message: string;
  statusCode: number;
}

/**
 * Paginated response wrapper (client-side, for future use).
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasMore: boolean;
}

/**
 * Pagination request params.
 */
export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

/**
 * Sort params.
 */
export interface SortParams {
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

/**
 * Filter params (generic key-value).
 */
export type FilterParams = Record<string, string | string[] | number | boolean | undefined>;
