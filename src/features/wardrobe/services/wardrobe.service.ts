import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { WardrobeItem, WardrobeCategory } from '@/types/clothing.types';

/* ═══════════════════════════════════════════════════════════════
   WARDROBE API SERVICE
   Handles file uploads with Axios progress events.
   Backend: POST /api/v1/wardrobe/{user_id}/upload (multipart/form-data)
   ═══════════════════════════════════════════════════════════════ */

export interface WardrobeUploadParams {
  file: File;
  category: WardrobeCategory;
  brand?: string;
  notes?: string;
  onProgress?: (percent: number) => void;
}

/**
 * Get stored user ID from localStorage.
 * Key matches AuthProvider's storage key.
 */
function getStoredUserId(): number {
  const stored = localStorage.getItem('fashionverse_user');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed?.id) return parsed.id;
    } catch { /* fallthrough */ }
  }
  return 0;
}

export const wardrobeService = {
  /**
   * Upload a single wardrobe item with progress tracking.
   * Uses Axios onUploadProgress for real-time progress events.
   */
  async uploadItem(params: WardrobeUploadParams): Promise<WardrobeItem> {
    const userId = getStoredUserId();
    const formData = new FormData();
    formData.append('file', params.file);
    formData.append('category', params.category);
    if (params.brand) formData.append('brand', params.brand);
    if (params.notes) formData.append('notes', params.notes);

    const { data } = await apiClient.post<WardrobeItem>(
      ENDPOINTS.WARDROBE.UPLOAD(userId),
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (event) => {
          if (event.total && params.onProgress) {
            const percent = Math.round((event.loaded / event.total) * 100);
            params.onProgress(percent);
          }
        },
      },
    );

    return data;
  },
};
