/**
 * Common utility types used across features.
 */

/**
 * Make specific properties optional.
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make specific properties required.
 */
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/**
 * Extract the resolved type of a Promise.
 */
export type Awaited<T> = T extends Promise<infer R> ? R : T;

/**
 * Notification item.
 */
export interface Notification {
  id: string;
  type: 'outfit' | 'wardrobe' | 'shopping' | 'system' | 'achievement';
  title: string;
  message: string;
  imageUrl?: string;
  actionUrl?: string;
  isRead: boolean;
  createdAt: string;
}

/**
 * Analytics summary.
 */
export interface AnalyticsSummary {
  totalItems: number;
  totalOutfits: number;
  averageCostPerWear: number;
  mostWornCategory: string;
  leastWornItems: string[];
  styleScore: number;
  wardrobeValue: number;
  weeklyOutfitVariety: number;
}

/**
 * Shopping product.
 */
export interface ShoppingProduct {
  id: string;
  name: string;
  brand: string;
  imageUrl: string;
  price: number;
  currency: string;
  matchPercentage: number;
  affiliateUrl: string;
  category: string;
  isWishlisted: boolean;
}
