/**
 * ============================================================================
 *  SHARED DATA TYPES
 * ============================================================================
 *  These types describe products, species, categories, pipe, and winners.
 *  They are intentionally simple so the data files are easy to hand-edit today
 *  and easy to migrate to a CMS later (Sanity, Supabase, Contentful) without
 *  changing any page or component code.
 * ============================================================================
 */

/* ------------------------------------------------------------------ *
 *  SPECIES  (central list lives in data/species.ts)
 * ------------------------------------------------------------------ */
export type SpeciesSlug =
  | "sheep"
  | "goat"
  | "swine"
  | "beef"
  | "horse"
  | "chicken"
  | "turkey"
  | "game-bird"
  | "rabbit"
  | "dog"
  | "cat";

export interface Species {
  slug: SpeciesSlug;
  name: string; // e.g. "Sheep"
  /** Short label used on the "Shop feed by species" list, e.g. "Sheep Feed". */
  feedLabel: string;
  blurb: string;
  /** Optional card image relative to /public. Blank -> branded placeholder. */
  image?: string;
  /** Set false to hide a species everywhere without deleting it. */
  enabled: boolean;
  /** Sort order (lower = earlier). */
  order: number;
}

/* ------------------------------------------------------------------ *
 *  PRODUCT TYPE  (the "category" of a product) + purpose tags
 * ------------------------------------------------------------------ */
export type ProductType =
  | "feed"
  | "show-feed"
  | "supplement"
  | "show-supply"
  | "oil-pipe"
  | "stem-pipe"
  | "fencing-accessory"
  | "ranch-supply";

/** Goal/purpose tags for show feed & supplements (used for grouping/filter). */
export type PurposeTag =
  | "growth"
  | "muscle"
  | "bloom"
  | "finish"
  | "condition"
  | "digestive"
  | "hydration"
  | "electrolytes"
  | "show-prep"
  | "show-day"
  | "general";

/** Availability / inventory status — a small fixed set a future inventory
 *  system can map onto cleanly. */
export type Availability =
  | "in-stock"
  | "low-stock"
  | "out-of-stock"
  | "special-order"
  | "coming-soon";

/** A single row in a guaranteed analysis table (nutrient + value). */
export interface AnalysisRow {
  label: string; // e.g. "Crude Protein (min)"
  value: string; // e.g. "16.0%"
}

/* ------------------------------------------------------------------ *
 *  PRODUCT
 * ------------------------------------------------------------------ */
export interface Product {
  id: string;
  /** URL-safe, unique. Becomes the page URL: /products/[slug]. */
  slug: string;

  productName: string;
  brand: string; // manufacturer/brand; "" if none/unknown
  category: ProductType; // primary product type (see ProductType)
  species: SpeciesSlug[]; // one or more species (empty for pipe/ranch items)

  /** Convenience flag for show-oriented items (show-feed / show-supply). */
  showProduct?: boolean;
  /** Optional goal/purpose tags for filtering feed & supplements. */
  purposes?: PurposeTag[];

  shortDescription: string;
  description: string;
  intendedUse?: string;

  size?: string; // e.g. "50 lb bag"
  price?: string; // formatted string, or "" if not published
  priceUnit?: string; // e.g. "per bag", "per stick", "per ft"
  availability: Availability;
  quantityAvailable?: string; // optional loose quantity note

  /** Feed-label fields — only shown when provided. Never invent these. */
  ingredients?: string;
  guaranteedAnalysis?: AnalysisRow[];
  feedingDirections?: string;
  manufacturerInfo?: string;

  images: string[]; // relative to /public; first is the card image
  featured?: boolean;
  sku?: string;
  notes?: string; // internal, not shown to customers

  /** Per-product pickup flag. Pipe = true; small accessories can be false. */
  localPickupOnly?: boolean;
  comingSoon?: boolean;

  /* ---- Pipe / fencing-only fields (optional) ---- */
  pipeDiameter?: string; // e.g. '2 7/8"'
  pipeType?: string; // e.g. "Oil pipe", "Stem pipe"
  length?: string; // e.g. "~31 ft random"
  wallThickness?: string;
  weight?: string;
  condition?: string; // e.g. "Used — sound structural"
}

/* ------------------------------------------------------------------ *
 *  CATEGORY  (top-level product-type cards on the Products page)
 * ------------------------------------------------------------------ */
export interface Category {
  type: ProductType;
  name: string;
  blurb: string;
  href: string;
  image?: string;
}

/* ------------------------------------------------------------------ *
 *  WINNER
 * ------------------------------------------------------------------ */
export type WinnerSpecies =
  | "sheep"
  | "goat"
  | "swine"
  | "beef"
  | "chicken"
  | "turkey"
  | "rabbit"
  | "game-bird";

export interface Winner {
  id: string;
  animalName?: string;
  exhibitorName: string;
  species: WinnerSpecies;
  breed?: string;
  showName: string;
  placement?: string; // e.g. "Reserve Champion"
  award?: string; // e.g. "Market Lamb"
  date?: string; // free text, optional
  year: number; // used by the year filter
  feedUsed?: string;
  supplementsUsed?: string;
  breeder?: string;
  caption?: string;
  featured?: boolean;
  images: string[]; // relative to /public; first is shown on the card
}
