import { useMemo, useSyncExternalStore } from 'react';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/api/query-keys';
import { CACHE_TIMES } from '@/constants/api';
import { useAuth } from '@/contexts/auth.context';
import { dashboardService } from '@/features/dashboard/services/dashboard.service';
import { closetService } from '../services/closet.service';
import type { WardrobeItem, WardrobeCategory } from '@/types/clothing.types';
import type { DailyOutfitResponse, OutfitItemDetail } from '@/features/dashboard/types/dashboard.types';

/* ═══════════════════════════════════════════════════════════════
   CLOSET HOOKS
   Provides wardrobe item list by merging:
   1. Items returned by the daily outfit endpoint
   2. Items persisted in localStorage after upload
   ═══════════════════════════════════════════════════════════════ */

/** Convert OutfitItemDetail to WardrobeItem shape. */
function outfitDetailToWardrobeItem(detail: OutfitItemDetail): WardrobeItem {
  return {
    id: detail.id,
    user_id: 0, // not available from outfit response
    category: detail.category,
    image_path: detail.image_path,
    image_url: detail.image_url ?? '',
    brand: detail.brand,
    notes: detail.notes,
    created_at: new Date().toISOString(),
  };
}

/** Subscribe to localStorage changes for external store. */
function subscribeToStorage(callback: () => void) {
  const handler = (e: StorageEvent) => {
    if (e.key === 'fashionverse_wardrobe_items') callback();
  };
  window.addEventListener('storage', handler);
  // Also listen for custom events from within the same tab
  window.addEventListener('wardrobe-updated', callback);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener('wardrobe-updated', callback);
  };
}

function getStorageSnapshot(): string {
  return localStorage.getItem('fashionverse_wardrobe_items') ?? '[]';
}

/**
 * Hook that provides the full list of wardrobe items
 * by merging outfit API data with local upload history.
 */
export function useClosetItems(categoryFilter?: WardrobeCategory | 'all') {
  const { isAuthenticated } = useAuth();

  // Fetch daily outfit to discover items the backend knows about
  const outfitQuery = useQuery<DailyOutfitResponse>({
    queryKey: queryKeys.outfits.today(),
    queryFn: () => dashboardService.getDailyOutfit(),
    staleTime: CACHE_TIMES.LONG,
    retry: 1,
    enabled: isAuthenticated,
  });

  // Subscribe to localStorage for items persisted after upload
  const storageSnapshot = useSyncExternalStore(subscribeToStorage, getStorageSnapshot);
  const localItems: WardrobeItem[] = useMemo(() => {
    try {
      return JSON.parse(storageSnapshot);
    } catch {
      return [];
    }
  }, [storageSnapshot]);

  // Extract items from outfit response and merge
  const outfitItems: WardrobeItem[] = useMemo(() => {
    if (!outfitQuery.data) return [];
    const pieces = [
      outfitQuery.data.top,
      outfitQuery.data.bottom,
      outfitQuery.data.shoes,
      outfitQuery.data.accessories,
    ].filter((p): p is OutfitItemDetail => p !== null);

    const items = pieces.map(outfitDetailToWardrobeItem);

    // Merge into local storage (side effect, but only when data changes)
    if (items.length > 0) {
      closetService.mergeOutfitItems(items);
    }

    return items;
  }, [outfitQuery.data]);

  // Merge and deduplicate
  const allItems: WardrobeItem[] = useMemo(() => {
    const map = new Map<number, WardrobeItem>();
    // Local items first (they have richer data from upload response)
    for (const item of localItems) {
      map.set(item.id, item);
    }
    // Outfit items fill gaps
    for (const item of outfitItems) {
      if (!map.has(item.id)) {
        map.set(item.id, item);
      }
    }
    // Sort newest first by created_at
    return Array.from(map.values()).sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  }, [localItems, outfitItems]);

  // Apply filter
  const filteredItems = useMemo(() => {
    if (!categoryFilter || categoryFilter === 'all') return allItems;
    return allItems.filter((i) => i.category === categoryFilter);
  }, [allItems, categoryFilter]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allItems.length };
    for (const item of allItems) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [allItems]);

  return {
    items: filteredItems,
    allItems,
    categoryCounts,
    isLoading: outfitQuery.isLoading,
    isError: outfitQuery.isError,
    error: outfitQuery.error,
    refetch: outfitQuery.refetch,
  };
}
