import type { WardrobeFilters, WardrobeSortBy } from '@/types/clothing.types';

/**
 * TanStack Query key factory.
 *
 * Provides hierarchical, type-safe query keys for cache management.
 * Hierarchy enables granular invalidation — e.g., invalidating `wardrobe.all`
 * clears all wardrobe queries (list, detail, etc.).
 */
export const queryKeys = {
  auth: {
    all: ['auth'] as const,
    session: () => [...queryKeys.auth.all, 'session'] as const,
  },

  user: {
    all: ['user'] as const,
    profile: () => [...queryKeys.user.all, 'profile'] as const,
    settings: () => [...queryKeys.user.all, 'settings'] as const,
  },

  onboarding: {
    all: ['onboarding'] as const,
    progress: () => [...queryKeys.onboarding.all, 'progress'] as const,
  },

  wardrobe: {
    all: ['wardrobe'] as const,
    list: (filters?: WardrobeFilters, sort?: WardrobeSortBy) =>
      [...queryKeys.wardrobe.all, 'list', { filters, sort }] as const,
    detail: (id: string) => [...queryKeys.wardrobe.all, 'detail', id] as const,
    infinite: (filters?: WardrobeFilters) =>
      [...queryKeys.wardrobe.all, 'infinite', { filters }] as const,
  },

  outfits: {
    all: ['outfits'] as const,
    today: () => [...queryKeys.outfits.all, 'today'] as const,
    list: () => [...queryKeys.outfits.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.outfits.all, 'detail', id] as const,
    history: () => [...queryKeys.outfits.all, 'history'] as const,
  },

  planner: {
    all: ['planner'] as const,
    week: (weekStart: string) => [...queryKeys.planner.all, 'week', weekStart] as const,
    occasion: (occasionId?: string) =>
      [...queryKeys.planner.all, 'occasion', occasionId] as const,
  },

  shopping: {
    all: ['shopping'] as const,
    feed: (filters?: Record<string, unknown>) =>
      [...queryKeys.shopping.all, 'feed', { filters }] as const,
    gaps: () => [...queryKeys.shopping.all, 'gaps'] as const,
    wishlist: () => [...queryKeys.shopping.all, 'wishlist'] as const,
  },

  analytics: {
    all: ['analytics'] as const,
    summary: () => [...queryKeys.analytics.all, 'summary'] as const,
    insights: () => [...queryKeys.analytics.all, 'insights'] as const,
    wearFrequency: () => [...queryKeys.analytics.all, 'wear-frequency'] as const,
  },

  notifications: {
    all: ['notifications'] as const,
    list: () => [...queryKeys.notifications.all, 'list'] as const,
    unreadCount: () => [...queryKeys.notifications.all, 'unread-count'] as const,
  },

  weather: {
    all: ['weather'] as const,
    current: (location?: string) => [...queryKeys.weather.all, 'current', location] as const,
  },

  dashboard: {
    all: ['dashboard'] as const,
    data: () => [...queryKeys.dashboard.all, 'data'] as const,
  },
} as const;
