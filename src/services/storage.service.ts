/**
 * Storage service — abstraction over localStorage/sessionStorage.
 * Provides type-safe get/set with JSON serialization and error handling.
 */

type StorageType = 'local' | 'session';

function getStorage(type: StorageType): Storage {
  return type === 'local' ? window.localStorage : window.sessionStorage;
}

export const storageService = {
  get<T>(key: string, type: StorageType = 'local'): T | null {
    try {
      const item = getStorage(type).getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch {
      return null;
    }
  },

  set<T>(key: string, value: T, type: StorageType = 'local'): void {
    try {
      getStorage(type).setItem(key, JSON.stringify(value));
    } catch {
      console.warn(`Failed to save "${key}" to ${type}Storage`);
    }
  },

  remove(key: string, type: StorageType = 'local'): void {
    try {
      getStorage(type).removeItem(key);
    } catch {
      console.warn(`Failed to remove "${key}" from ${type}Storage`);
    }
  },

  clear(type: StorageType = 'local'): void {
    try {
      getStorage(type).clear();
    } catch {
      console.warn(`Failed to clear ${type}Storage`);
    }
  },
} as const;
