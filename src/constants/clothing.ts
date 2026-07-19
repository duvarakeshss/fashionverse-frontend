/**
 * Clothing / wardrobe taxonomy constants.
 * Source of truth: backend app/schemas/wardrobe.py → WardrobeCategory
 */

/**
 * Valid wardrobe categories as defined by the backend.
 * Backend normalizes these to lowercase.
 */
export const WARDROBE_CATEGORIES = ['top', 'bottom', 'shoes', 'accessories'] as const;
export type WardrobeCategory = (typeof WARDROBE_CATEGORIES)[number];

/** Display labels for categories */
export const CATEGORY_LABELS: Record<WardrobeCategory, string> = {
  top: 'Tops',
  bottom: 'Bottoms',
  shoes: 'Shoes',
  accessories: 'Accessories',
};

/**
 * Colors — used for UI preferences (client-side, not validated by backend).
 */
export const CLOTHING_COLORS = [
  'black', 'white', 'gray', 'navy', 'beige', 'brown',
  'red', 'burgundy', 'pink', 'orange', 'yellow', 'gold',
  'green', 'olive', 'teal', 'blue', 'purple', 'lavender',
  'cream', 'tan', 'coral', 'mint', 'multicolor',
] as const;

export type ClothingColor = (typeof CLOTHING_COLORS)[number];

/**
 * Style preferences — used in user profile (stored as preferred_style array).
 */
export const STYLE_PREFERENCES = [
  'minimalist',
  'classic',
  'streetwear',
  'bohemian',
  'preppy',
  'athletic',
  'grunge',
  'romantic',
  'avant-garde',
  'vintage',
  'business-casual',
  'smart-casual',
] as const;

export type StylePreference = (typeof STYLE_PREFERENCES)[number];

/**
 * Preferred fit options — validated by backend.
 * Source of truth: app/schemas/user.py → validate_preferred_fit
 */
export const FIT_OPTIONS = ['Slim', 'Regular', 'Oversized'] as const;
export type PreferredFit = (typeof FIT_OPTIONS)[number];
