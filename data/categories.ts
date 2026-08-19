import type {
  Category,
  ProductType,
  PurposeTag,
  WinnerSpecies,
} from "./types";

/**
 * ============================================================================
 *  PRODUCT TYPES (CATEGORIES) + LABELS
 * ============================================================================
 *  `categories` powers the category cards on the Products page and the
 *  Product Type filter. Human-readable labels for product types, purposes, and
 *  winner species live here too so they're defined in one place.
 * ============================================================================
 */

export const categories: Category[] = [
  {
    type: "feed",
    name: "Feed",
    blurb: "Everyday feed for livestock, poultry, horses, rabbits, and pets.",
    href: "/feed",
    image: "",
  },
  {
    type: "show-feed",
    name: "Show Feed",
    blurb:
      "Species-specific show feed for sheep, goats, swine, and beef — growth, muscle, bloom, and finish.",
    href: "/show-feed",
    image: "",
  },
  {
    type: "supplement",
    name: "Supplements",
    blurb:
      "Show, performance, and conditioning supplements, electrolytes, and digestive support.",
    href: "/supplements",
    image: "",
  },
  {
    type: "show-supply",
    name: "Show Supplies",
    blurb:
      "Grooming products, brushes, combs, sprays, adhesives, show sticks, and show-day gear.",
    href: "/show-supplies",
    image: "",
  },
  {
    type: "oil-pipe",
    name: "Oil Pipe & Fencing",
    blurb:
      'Oil pipe (2 3/8", 2 7/8"), stem pipe (1"), and fencing clips & accessories.',
    href: "/oil-pipe-fencing",
    image: "",
  },
];

/** Human-readable labels for every product type (used in filters & cards). */
export const productTypeLabels: Record<ProductType, string> = {
  feed: "Feed",
  "show-feed": "Show Feed",
  supplement: "Supplement",
  "show-supply": "Show Supply",
  "oil-pipe": "Oil Pipe",
  "stem-pipe": "Stem Pipe",
  "fencing-accessory": "Fencing Accessory",
  "ranch-supply": "Ranch Supply",
};

/** Order product types appear in the filter UI. */
export const productTypeOrder: ProductType[] = [
  "feed",
  "show-feed",
  "supplement",
  "show-supply",
  "oil-pipe",
  "stem-pipe",
  "fencing-accessory",
  "ranch-supply",
];

/** Purpose/goal labels for show feed & supplements. */
export const purposeLabels: Record<PurposeTag, string> = {
  growth: "Growth",
  muscle: "Muscle",
  bloom: "Bloom",
  finish: "Finish",
  condition: "Condition",
  digestive: "Digestive Support",
  hydration: "Hydration",
  electrolytes: "Electrolytes",
  "show-prep": "Show Preparation",
  "show-day": "Show-Day",
  general: "General",
};

export const purposeOrder: PurposeTag[] = [
  "growth",
  "muscle",
  "bloom",
  "finish",
  "condition",
  "digestive",
  "hydration",
  "electrolytes",
  "show-prep",
  "show-day",
  "general",
];

/** Winner species labels + order (winners cover a subset of species). */
export const winnerSpeciesLabels: Record<WinnerSpecies, string> = {
  sheep: "Sheep",
  goat: "Goats",
  swine: "Swine",
  beef: "Beef",
  chicken: "Chickens",
  turkey: "Turkeys",
  rabbit: "Rabbits",
  "game-bird": "Game Birds",
};

export const winnerSpeciesOrder: WinnerSpecies[] = [
  "sheep",
  "goat",
  "swine",
  "beef",
  "chicken",
  "turkey",
  "rabbit",
  "game-bird",
];
