import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { WardrobeItem } from '@/types/clothing.types';

/* ═══════════════════════════════════════════════════════════════
   CLOSET SERVICE
   Manages wardrobe item persistence.
   
   Backend constraint: There is no GET /wardrobe list endpoint.
   Items are tracked locally after successful upload and 
   supplemented by items visible in the daily outfit response.
   ═══════════════════════════════════════════════════════════════ */

const STORAGE_KEY = 'fashionverse_wardrobe_items';

/**
 * Get stored user ID from localStorage.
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

export const closetService = {
  /** Persist a newly uploaded item to local storage. */
  saveItem(item: WardrobeItem): void {
    const items = closetService.getLocalItems();
    // Avoid duplicates
    if (!items.find((i) => i.id === item.id)) {
      items.unshift(item); // newest first
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  },

  /** Get all locally-persisted wardrobe items. */
  getLocalItems(): WardrobeItem[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as WardrobeItem[];
    } catch {
      return [];
    }
  },

  /** Merge items from outfit response into local storage (dedup by id). */
  mergeOutfitItems(outfitItems: WardrobeItem[]): void {
    const existing = closetService.getLocalItems();
    const existingIds = new Set(existing.map((i) => i.id));
    const newItems = outfitItems.filter((i) => !existingIds.has(i.id));
    if (newItems.length > 0) {
      const merged = [...newItems, ...existing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    }
  },

  /** Clear all local wardrobe items. */
  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};
