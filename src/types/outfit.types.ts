/**
 * Outfit types — matched to backend models.
 * Source of truth: app/schemas/outfit.py → DailyOutfitResponse, OutfitItemDetail
 */

/**
 * Single wardrobe item within an outfit recommendation.
 * Source of truth: app/schemas/outfit.py → OutfitItemDetail
 */
export interface OutfitItemDetail {
  id: number;
  category: string;
  image_path: string;
  brand: string | null;
  notes: string | null;
}

/**
 * Daily outfit recommendation response.
 * Source of truth: app/schemas/outfit.py → DailyOutfitResponse
 */
export interface DailyOutfitResponse {
  date: string;
  season: string;
  top: OutfitItemDetail | null;
  bottom: OutfitItemDetail | null;
  shoes: OutfitItemDetail | null;
  accessories: OutfitItemDetail | null;
  missing_categories: string[];
}
