import { useState, useCallback, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/api/query-keys';
import { wardrobeService } from '../services/wardrobe.service';
import { UPLOAD_CONFIG } from '@/constants/api';
import type { UploadItem, WardrobeCategory } from '@/types/clothing.types';
import toast from 'react-hot-toast';

/* ═══════════════════════════════════════════════════════════════
   WARDROBE UPLOAD HOOK
   Manages a queue of file uploads with progress, retry, and
   concurrent upload limiting.
   ═══════════════════════════════════════════════════════════════ */

/**
 * Validates a file before adding it to the upload queue.
 * Returns an error string or null if valid.
 */
function validateFile(file: File): string | null {
  const accepted = Object.keys(UPLOAD_CONFIG.ACCEPTED_TYPES);
  if (!accepted.includes(file.type)) {
    return `${file.name} is not a supported image format. Use JPG, PNG, or WebP.`;
  }
  if (file.size > UPLOAD_CONFIG.MAX_FILE_SIZE) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return `${file.name} is ${sizeMB}MB — max is 10MB.`;
  }
  return null;
}

/**
 * Creates an UploadItem from a File, including an object URL preview.
 */
function createUploadItem(file: File): UploadItem {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    file,
    preview: URL.createObjectURL(file),
    progress: 0,
    status: 'pending',
  };
}

/**
 * Hook managing the full wardrobe upload lifecycle:
 * - File validation and queuing
 * - Concurrent upload limiting (3 at a time)
 * - Per-file progress tracking via Axios events
 * - Retry failed uploads
 * - Automatic wardrobe cache invalidation on success
 * - Toast notifications for user feedback
 */
export function useWardrobeUpload() {
  const queryClient = useQueryClient();
  const [items, setItems] = useState<UploadItem[]>([]);
  const [category, setCategory] = useState<WardrobeCategory>('top');
  const activeUploadsRef = useRef(0);

  /** Update a single item in the queue by ID. */
  const updateItem = useCallback((id: string, patch: Partial<UploadItem>) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }, []);

  /** Upload a single file and update its status/progress. */
  const uploadSingle = useCallback(
    async (item: UploadItem, cat: WardrobeCategory) => {
      updateItem(item.id, { status: 'uploading', progress: 0, error: undefined });
      activeUploadsRef.current += 1;

      try {
        const result = await wardrobeService.uploadItem({
          file: item.file,
          category: cat,
          onProgress: (percent) => {
            updateItem(item.id, { progress: percent });
          },
        });

        updateItem(item.id, {
          status: 'complete',
          progress: 100,
          wardrobeItemId: result.id,
        });

        // Persist to local wardrobe cache for the Closet page
        const { closetService } = await import('../services/closet.service');
        closetService.saveItem(result);
        window.dispatchEvent(new Event('wardrobe-updated'));

        // Invalidate wardrobe queries so lists refresh
        queryClient.invalidateQueries({ queryKey: queryKeys.wardrobe.all });
        queryClient.invalidateQueries({ queryKey: queryKeys.outfits.all });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Upload failed';
        updateItem(item.id, { status: 'error', error: message, progress: 0 });
      } finally {
        activeUploadsRef.current -= 1;
      }
    },
    [updateItem, queryClient],
  );

  /** Process the upload queue, respecting concurrency limits. */
  const processQueue = useCallback(
    (currentItems: UploadItem[], cat: WardrobeCategory) => {
      const pending = currentItems.filter((i) => i.status === 'pending');
      const slotsAvailable = UPLOAD_CONFIG.CONCURRENT_UPLOADS - activeUploadsRef.current;

      const batch = pending.slice(0, slotsAvailable);
      batch.forEach((item) => {
        uploadSingle(item, cat).then(() => {
          // After each upload completes, process more from the queue
          setItems((latest) => {
            const stillPending = latest.filter((i) => i.status === 'pending');
            if (stillPending.length > 0) {
              setTimeout(() => processQueue(latest, cat), 0);
            } else {
              // All done — show summary toast
              const completed = latest.filter((i) => i.status === 'complete').length;
              const failed = latest.filter((i) => i.status === 'error').length;

              if (failed === 0 && completed > 0) {
                setTimeout(() => {
                  toast.success(
                    completed === 1
                      ? 'Item added to your wardrobe'
                      : `${completed} items added to your wardrobe`,
                  );
                }, 0);
              } else if (failed > 0 && completed > 0) {
                setTimeout(() => {
                  toast.error(`${completed} uploaded, ${failed} failed. Tap to retry.`);
                }, 0);
              }
            }
            return latest;
          });
        });
      });
    },
    [uploadSingle],
  );

  /** Add files to the queue, validate, and start uploading. */
  const addFiles = useCallback(
    (files: File[]) => {
      const newItems: UploadItem[] = [];
      let rejected = 0;

      files.forEach((file) => {
        const error = validateFile(file);
        if (error) {
          toast.error(error);
          rejected++;
        } else {
          newItems.push(createUploadItem(file));
        }
      });

      if (newItems.length === 0) return;

      setItems((prev) => {
        const updated = [...prev, ...newItems];
        // Kick off processing after state update
        setTimeout(() => processQueue(updated, category), 0);
        return updated;
      });
    },
    [category, processQueue],
  );

  /** Remove an item from the queue and revoke its preview URL. */
  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.preview);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  /** Retry a single failed upload. */
  const retryItem = useCallback(
    (id: string) => {
      setItems((prev) => {
        const item = prev.find((i) => i.id === id);
        if (item && item.status === 'error') {
          uploadSingle(item, category);
        }
        return prev;
      });
    },
    [category, uploadSingle],
  );

  /** Retry all failed uploads. */
  const retryAll = useCallback(() => {
    setItems((prev) => {
      const updated = prev.map((item) =>
        item.status === 'error'
          ? { ...item, status: 'pending', error: undefined, progress: 0 }
          : item
      );
      setTimeout(() => processQueue(updated, category), 0);
      return updated;
    });
  }, [category, processQueue]);

  /** Clear all completed items from the list. */
  const clearCompleted = useCallback(() => {
    setItems((prev) => {
      prev.filter((i) => i.status === 'complete').forEach((i) => URL.revokeObjectURL(i.preview));
      return prev.filter((i) => i.status !== 'complete');
    });
  }, []);

  /** Clear everything and revoke all object URLs. */
  const clearAll = useCallback(() => {
    setItems((prev) => {
      prev.forEach((i) => URL.revokeObjectURL(i.preview));
      return [];
    });
  }, []);

  // Derived state
  const stats = {
    total: items.length,
    pending: items.filter((i) => i.status === 'pending').length,
    uploading: items.filter((i) => i.status === 'uploading').length,
    complete: items.filter((i) => i.status === 'complete').length,
    error: items.filter((i) => i.status === 'error').length,
    isUploading: items.some((i) => i.status === 'uploading' || i.status === 'pending'),
    overallProgress:
      items.length > 0
        ? Math.round(items.reduce((sum, i) => sum + i.progress, 0) / items.length)
        : 0,
  };

  return {
    items,
    category,
    setCategory,
    addFiles,
    removeItem,
    retryItem,
    retryAll,
    clearCompleted,
    clearAll,
    stats,
  };
}
