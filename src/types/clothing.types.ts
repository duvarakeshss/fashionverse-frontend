/**
 * Wardrobe / Clothing item types — matched to backend models.
 * Source of truth: app/schemas/wardrobe.py → WardrobeItemResponse
 */

/** Valid wardrobe categories as defined by the backend. */
export type WardrobeCategory = 'top' | 'bottom' | 'shoes' | 'accessories';

export const WARDROBE_CATEGORIES: WardrobeCategory[] = ['top', 'bottom', 'shoes', 'accessories'];

/**
 * Wardrobe item as returned by the backend.
 * Source of truth: app/schemas/wardrobe.py → WardrobeItemResponse
 */
export interface WardrobeItem {
  id: number;
  user_id: number;
  category: string;
  image_path: string;
  image_url: string;  // Fully resolved public URL — set by backend
  brand: string | null;
  notes: string | null;
  created_at: string;
}

/**
 * Upload state for a single file in the upload queue (client-side only).
 */
export interface UploadItem {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: 'pending' | 'compressing' | 'uploading' | 'processing' | 'complete' | 'error';
  error?: string;
  wardrobeItemId?: number;
}

/**
 * Wardrobe filter options (client-side).
 */
export interface WardrobeFilters {
  category?: WardrobeCategory;
  search?: string;
}

/**
 * Wardrobe sort options (client-side).
 */
export type WardrobeSortBy = 'newest' | 'oldest' | 'category';
