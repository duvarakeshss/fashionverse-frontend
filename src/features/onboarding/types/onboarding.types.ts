/* ═══════════════════════════════════════════════════════════════
   ONBOARDING TYPES & OPTION CONSTANTS
   Maps to UserProfile model fields.
   ═══════════════════════════════════════════════════════════════ */

/** Accumulated onboarding form data across all steps. */
export interface OnboardingData {
  /* Screen 2: Identity */
  gender?: Gender;
  height?: string;
  bodyShape?: BodyShape;

  /* Screen 3: Palette */
  palettes: string[];

  /* Screen 4: Lifestyle */
  occasions: string[];
  climate?: string;
  goals: string[];

  /* Screen 5: Standards */
  budgetTier?: string;
  brands: string[];

  /* Screen 6: Wardrobe */
  wardrobeItems: WardrobeUploadItem[];
}

export const EMPTY_ONBOARDING_DATA: OnboardingData = {
  palettes: [],
  occasions: [],
  goals: [],
  brands: [],
  wardrobeItems: [],
};

/** Upload item tracking. */
export interface WardrobeUploadItem {
  id: string;
  file: File;
  previewUrl: string;
  status: 'uploading' | 'done' | 'error';
}

/* ─── Enums ─── */

export type Gender = 'womens' | 'mens' | 'both' | 'not-specified';
export type BodyShape = 'slim' | 'athletic' | 'curvy' | 'broad' | 'petite';

/* ─── Option Definitions ─── */

export interface SelectOption<T = string> {
  value: T;
  label: string;
  emoji?: string;
}

export interface PaletteOption {
  id: string;
  name: string;
  colors: string[];
}

export interface BudgetTierOption {
  id: string;
  range: string;
  vibe: string;
}

/* ─── Constants ─── */

export const GENDER_OPTIONS: SelectOption<Gender>[] = [
  { value: 'womens', label: "Women's" },
  { value: 'mens', label: "Men's" },
  { value: 'both', label: 'Both' },
  { value: 'not-specified', label: "I'd rather not say" },
];

export const BODY_SHAPE_OPTIONS: SelectOption<BodyShape>[] = [
  { value: 'slim', label: 'Slim' },
  { value: 'athletic', label: 'Athletic' },
  { value: 'curvy', label: 'Curvy' },
  { value: 'broad', label: 'Broad' },
  { value: 'petite', label: 'Petite' },
];

export const PALETTE_OPTIONS: PaletteOption[] = [
  { id: 'monochrome', name: 'Monochrome', colors: ['#1a1a1a', '#555555', '#f5f5f5'] },
  { id: 'heritage', name: 'Heritage', colors: ['#1b2a4a', '#6b2c3e', '#4a5b3a'] },
  { id: 'earth-stone', name: 'Earth & Stone', colors: ['#c4a77d', '#f5f0e8', '#9caa8e'] },
  { id: 'soft-light', name: 'Soft Light', colors: ['#f0b4c8', '#c8b8e8', '#a8d0e8'] },
  { id: 'bold-contrast', name: 'Bold Contrast', colors: ['#1438a0', '#c41a30', '#f5f0e8'] },
  { id: 'quiet-luxury', name: 'Quiet Luxury', colors: ['#d4c5a9', '#c9b896', '#b5a882'] },
  { id: 'after-dark', name: 'After Dark', colors: ['#1a1a1a', '#3d1f5c', '#d4a84b'] },
  { id: 'easy-weekend', name: 'Easy Weekend', colors: ['#5b8cb8', '#f5f5f5', '#c4a77d'] },
];

export const OCCASION_OPTIONS: SelectOption[] = [
  { value: 'office', label: 'Office days', emoji: '💼' },
  { value: 'creative', label: 'Creative work', emoji: '🎨' },
  { value: 'casual', label: 'Casual weekdays', emoji: '☕' },
  { value: 'workouts', label: 'Workouts', emoji: '🏋️' },
  { value: 'dates', label: 'Date nights', emoji: '🍷' },
  { value: 'events', label: 'Events & parties', emoji: '🎉' },
  { value: 'travel', label: 'Travel', emoji: '✈️' },
  { value: 'home', label: 'Mostly at home', emoji: '🏠' },
  { value: 'content', label: 'Content creation', emoji: '📸' },
];

export const CLIMATE_OPTIONS: SelectOption[] = [
  { value: 'hot', label: 'Hot year-round' },
  { value: 'cold', label: 'Cold year-round' },
  { value: 'four-seasons', label: 'Four seasons' },
  { value: 'tropical', label: 'Tropical' },
  { value: 'dry-mild', label: 'Dry & mild' },
];

export const GOAL_OPTIONS: SelectOption[] = [
  { value: 'dress-better', label: 'Dress better every day' },
  { value: 'capsule', label: 'Build a capsule wardrobe' },
  { value: 'stop-wasting', label: 'Stop buying things I never wear' },
  { value: 'find-style', label: 'Find my personal style' },
  { value: 'effortless', label: 'Look put-together with less effort' },
  { value: 'explore', label: 'Explore new looks' },
];

export const BUDGET_TIERS: BudgetTierOption[] = [
  { id: 'budget', range: 'Under ₹2,000', vibe: 'Smart finds' },
  { id: 'mid', range: '₹2,000–₹5,000', vibe: 'Considered picks' },
  { id: 'premium', range: '₹5,000–₹15,000', vibe: 'Investment pieces' },
  { id: 'luxury', range: '₹15,000+', vibe: 'No limits' },
];

export const BRAND_OPTIONS: string[] = [
  'Zara', 'H&M', 'Uniqlo', 'Massimo Dutti', 'Mango', 'COS',
  '& Other Stories', 'Arket', 'Marks & Spencer', 'Tommy Hilfiger',
  'Ralph Lauren', 'Calvin Klein', "Levi's", 'Nike', 'Adidas',
  'New Balance', 'Acne Studios', 'A.P.C.', 'Local boutiques',
];

/** Total number of onboarding screens. */
export const ONBOARDING_TOTAL_STEPS = 7;

/** Max selection limits. */
export const MAX_PALETTES = 3;
export const MAX_GOALS = 2;
export const MAX_BRANDS = 5;
