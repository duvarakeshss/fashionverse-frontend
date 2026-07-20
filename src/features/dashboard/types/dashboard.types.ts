/**
 * Dashboard types — matched to backend response schemas.
 * Source of truth: app/schemas/outfit.py, app/schemas/user.py
 */

/** A single wardrobe item within an outfit recommendation. */
export interface OutfitItemDetail {
  id: number;
  category: string;
  image_path: string;
  image_url: string;  // Fully resolved public URL — set by backend
  brand: string | null;
  notes: string | null;
}

/** Response from GET /outfits/{user_id}/daily. */
export interface DailyOutfitResponse {
  date: string;
  season: string;
  top: OutfitItemDetail | null;
  bottom: OutfitItemDetail | null;
  shoes: OutfitItemDetail | null;
  accessories: OutfitItemDetail | null;
  missing_categories: string[];
}

/** Derived wardrobe summary for the dashboard (client-side). */
export interface WardrobeSummary {
  hasItems: boolean;
  filledCategories: string[];
  missingCategories: string[];
  outfitPieces: OutfitItemDetail[];
}
