import type { Product, ProductType, SpeciesSlug } from "./types";

/**
 * ============================================================================
 *  PRODUCTS  —  the single catalog file (feed, show feed, supplements,
 *               show supplies, oil pipe, stem pipe, and fencing accessories)
 * ============================================================================
 *
 *  HOW TO ADD A PRODUCT
 *  --------------------
 *  1. Copy an existing object in the `products` array below.
 *  2. Paste it as a new entry and edit the fields.
 *  3. `id` and `slug` must be unique. `slug` is URL-safe (lowercase, dashes)
 *     and becomes the page URL:  /products/your-slug
 *  4. Set `category` (product type) and `species` (one or more).
 *  5. Save. It appears automatically on the Products page (with filters), its
 *     category/species views, and its own detail page. No page edits needed.
 *
 *  FIELDS AT A GLANCE
 *  ------------------
 *  category:   "feed" | "show-feed" | "supplement" | "show-supply"
 *              | "oil-pipe" | "stem-pipe" | "fencing-accessory" | "ranch-supply"
 *  species:    array, e.g. ["chicken","turkey","game-bird"]  (empty for pipe)
 *  availability: "in-stock" | "low-stock" | "out-of-stock"
 *              | "special-order" | "coming-soon"
 *  purposes:   optional goal tags for feed/supplements
 *              (growth, muscle, bloom, finish, condition, digestive,
 *               hydration, electrolytes, show-prep, show-day, general)
 *
 *  PHOTOS:      put files in /public/images/products/ and list paths in
 *               `images`. First image is used on cards. Empty -> placeholder.
 *  INGREDIENTS / GUARANTEED ANALYSIS / FEEDING DIRECTIONS:
 *               paste the manufacturer's EXACT wording/values from the feed
 *               tag. Leave blank until you have the real label — never guess.
 *  PRICING:     `price` is a formatted string ("$32.00"); `priceUnit`
 *               is e.g. "per bag" / "per stick" / "per ft".
 *  PICKUP:      set `localPickupOnly: true` per product (pipe = true). Small
 *               accessories can be false so they can ship later.
 *
 *  IMPORTANT: every entry below is a CLEARLY LABELED SAMPLE / PLACEHOLDER.
 *  Brands ("Sample Brand"), prices, ingredients, and analysis values are
 *  examples only — replace with real product data before launch.
 * ============================================================================
 */

export const products: Product[] = [
  /* ================================================================= *
   *  EVERYDAY FEED  (one sample per species so browsing isn't empty)
   * ================================================================= */
  {
    id: "feed-sheep-1",
    slug: "sample-sheep-feed",
    productName: "Sample Sheep Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["sheep"],
    shortDescription: "Example everyday sheep ration for the flock.",
    description:
      "Sample everyday sheep feed. Replace with real manufacturer copy and label data.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    featured: false,
    sku: "SMP-FEED-SHEEP",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-goat-1",
    slug: "sample-goat-feed",
    productName: "Sample Goat Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["goat"],
    shortDescription: "Example everyday goat ration for the herd.",
    description: "Sample everyday goat feed. Replace with real label data.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-GOAT",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-swine-1",
    slug: "sample-swine-feed",
    productName: "Sample Swine Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["swine"],
    shortDescription: "Example everyday swine ration.",
    description: "Sample everyday swine feed. Replace with real label data.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-SWINE",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-beef-1",
    slug: "sample-beef-feed",
    productName: "Sample Beef Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["beef"],
    shortDescription: "Example everyday beef cattle ration.",
    description: "Sample everyday beef feed. Replace with real label data.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-BEEF",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-horse-1",
    slug: "sample-horse-feed",
    productName: "Sample Horse Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["horse"],
    shortDescription: "Example horse feed for work and pleasure horses.",
    description: "Sample horse feed. Replace with real label data.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-HORSE",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-chicken-1",
    slug: "sample-chicken-layer-feed",
    productName: "Sample Chicken Layer Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["chicken"],
    shortDescription: "Example layer feed for backyard and show flocks.",
    description:
      "Sample chicken layer feed. Replace with real label data. Example only.",
    size: "40 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    // Sample of full label fields on one everyday feed for demonstration.
    ingredients:
      "SAMPLE INGREDIENT STATEMENT — replace with the manufacturer's exact wording.",
    guaranteedAnalysis: [
      { label: "Crude Protein (min)", value: "16.0%" },
      { label: "Lysine (min)", value: "0.70%" },
      { label: "Methionine (min)", value: "0.30%" },
      { label: "Crude Fat (min)", value: "3.0%" },
      { label: "Crude Fiber (max)", value: "5.0%" },
      { label: "Calcium (min)", value: "3.25%" },
      { label: "Calcium (max)", value: "4.25%" },
      { label: "Phosphorus (min)", value: "0.50%" },
    ],
    feedingDirections:
      "SAMPLE FEEDING DIRECTIONS — replace with the label instructions.",
    images: [],
    featured: true,
    sku: "SMP-FEED-CHICK",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-turkey-1",
    slug: "sample-turkey-feed",
    productName: "Sample Turkey Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["turkey", "game-bird"],
    shortDescription: "Example feed for growing turkeys and game birds.",
    description: "Sample turkey/game bird feed. Replace with real label data.",
    size: "40 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-TURKEY",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-gamebird-1",
    slug: "sample-game-bird-feed",
    productName: "Sample Game Bird Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["game-bird"],
    shortDescription: "Example game bird feed for quail, pheasant, and more.",
    description: "Sample game bird feed. Replace with real label data.",
    size: "40 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-GAME",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-rabbit-1",
    slug: "sample-rabbit-feed",
    productName: "Sample Rabbit Feed",
    brand: "Sample Brand",
    category: "feed",
    species: ["rabbit"],
    shortDescription: "Example rabbit pellet for pets, breeders, and show.",
    description: "Sample rabbit feed. Replace with real label data.",
    size: "25 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-RABBIT",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-dog-1",
    slug: "sample-dog-food",
    productName: "Sample Dog Food",
    brand: "Sample Brand",
    category: "feed",
    species: ["dog"],
    shortDescription: "Example dog food for ranch dogs and companions.",
    description: "Sample dog food. Replace with real label data.",
    size: "40 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-DOG",
    notes: "PLACEHOLDER — replace with real product data.",
  },
  {
    id: "feed-cat-1",
    slug: "sample-cat-food",
    productName: "Sample Cat Food",
    brand: "Sample Brand",
    category: "feed",
    species: ["cat"],
    shortDescription: "Example cat food for barn cats and house cats.",
    description: "Sample cat food. Replace with real label data.",
    size: "16 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    images: [],
    sku: "SMP-FEED-CAT",
    notes: "PLACEHOLDER — replace with real product data.",
  },

  /* ================================================================= *
   *  SHOW FEED  (sheep, goat, swine, beef)
   * ================================================================= */
  {
    id: "showfeed-sheep-1",
    slug: "sample-show-lamb-feed",
    productName: "Sample Show Lamb Feed",
    brand: "Sample Brand",
    category: "show-feed",
    species: ["sheep"],
    showProduct: true,
    purposes: ["growth", "muscle", "finish"],
    shortDescription:
      "Example show lamb ration for conditioning, growth, and finish.",
    description:
      "Sample show lamb feed. Replace with real manufacturer copy. Ghost Tree Livestock Supply focuses on products used to support conditioning, growth, muscle development, and presentation for show sheep.",
    intendedUse:
      "Complete show ration to support growth, muscle, and finish in market and breeding sheep.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    ingredients:
      "SAMPLE INGREDIENT STATEMENT — replace with the manufacturer's exact wording. Example: processed grain by-products, plant protein products, roughage products, cane molasses, salt, calcium carbonate, vitamin A, vitamin E.",
    guaranteedAnalysis: [
      { label: "Crude Protein (min)", value: "16.0%" },
      { label: "Crude Fat (min)", value: "3.0%" },
      { label: "Crude Fiber (max)", value: "12.0%" },
      { label: "Calcium (min)", value: "0.60%" },
      { label: "Calcium (max)", value: "1.10%" },
      { label: "Phosphorus (min)", value: "0.40%" },
      { label: "Salt (min)", value: "0.30%" },
      { label: "Salt (max)", value: "0.80%" },
    ],
    feedingDirections:
      "SAMPLE FEEDING DIRECTIONS — replace with label instructions. Example: introduce gradually over 7–10 days; provide clean water and free-choice roughage.",
    manufacturerInfo: "Manufacturer information to be added.",
    images: [],
    featured: true,
    sku: "SMP-SHOW-LAMB",
    notes: "PLACEHOLDER — replace all label data before launch.",
  },
  {
    id: "showfeed-goat-1",
    slug: "sample-show-goat-feed",
    productName: "Sample Show Goat Feed",
    brand: "Sample Brand",
    category: "show-feed",
    species: ["goat"],
    showProduct: true,
    purposes: ["growth", "muscle", "condition"],
    shortDescription: "Example show goat ration for muscle and condition.",
    description:
      "Sample show goat feed. Replace with real manufacturer copy and label data.",
    intendedUse:
      "Support muscle development, growth, and condition in show goats.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "in-stock",
    ingredients:
      "SAMPLE INGREDIENT STATEMENT — replace with the manufacturer's exact wording.",
    guaranteedAnalysis: [
      { label: "Crude Protein (min)", value: "17.0%" },
      { label: "Crude Fat (min)", value: "3.5%" },
      { label: "Crude Fiber (max)", value: "14.0%" },
      { label: "Calcium (min)", value: "0.70%" },
      { label: "Phosphorus (min)", value: "0.40%" },
    ],
    feedingDirections:
      "SAMPLE FEEDING DIRECTIONS — replace with label instructions.",
    images: [],
    featured: true,
    sku: "SMP-SHOW-GOAT",
    notes: "PLACEHOLDER — replace all label data before launch.",
  },
  {
    id: "showfeed-swine-1",
    slug: "sample-show-swine-feed",
    productName: "Sample Show Swine Feed",
    brand: "Sample Brand",
    category: "show-feed",
    species: ["swine"],
    showProduct: true,
    purposes: ["muscle", "finish"],
    shortDescription: "Example show pig ration for muscle and finish.",
    description:
      "Sample show swine feed. Replace with real manufacturer copy and label data.",
    intendedUse: "Support muscle shape, leanness, and finish in show pigs.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "low-stock",
    ingredients:
      "SAMPLE INGREDIENT STATEMENT — replace with the manufacturer's exact wording.",
    guaranteedAnalysis: [
      { label: "Crude Protein (min)", value: "18.0%" },
      { label: "Lysine (min)", value: "1.10%" },
      { label: "Crude Fat (min)", value: "4.0%" },
      { label: "Crude Fiber (max)", value: "5.0%" },
    ],
    feedingDirections:
      "SAMPLE FEEDING DIRECTIONS — replace with label instructions.",
    images: [],
    sku: "SMP-SHOW-SWINE",
    notes: "PLACEHOLDER — replace all label data before launch.",
  },
  {
    id: "showfeed-beef-1",
    slug: "sample-show-beef-feed",
    productName: "Sample Show Beef Feed",
    brand: "Sample Brand",
    category: "show-feed",
    species: ["beef"],
    showProduct: true,
    purposes: ["growth", "bloom", "finish"],
    shortDescription: "Example show cattle ration for bloom and finish.",
    description:
      "Sample show beef feed. Replace with real manufacturer copy and label data.",
    intendedUse: "Support growth, bloom, hair, and finish in show cattle.",
    size: "50 lb bag",
    price: "",
    priceUnit: "per bag",
    availability: "special-order",
    ingredients:
      "SAMPLE INGREDIENT STATEMENT — replace with the manufacturer's exact wording.",
    guaranteedAnalysis: [
      { label: "Crude Protein (min)", value: "14.0%" },
      { label: "Crude Fat (min)", value: "4.0%" },
      { label: "Crude Fiber (max)", value: "10.0%" },
      { label: "Calcium (min)", value: "0.60%" },
      { label: "Phosphorus (min)", value: "0.35%" },
    ],
    feedingDirections:
      "SAMPLE FEEDING DIRECTIONS — replace with label instructions.",
    images: [],
    sku: "SMP-SHOW-BEEF",
    notes: "PLACEHOLDER — replace all label data before launch.",
  },

  /* ================================================================= *
   *  SUPPLEMENTS
   * ================================================================= */
  {
    id: "supp-muscle-1",
    slug: "sample-muscle-growth-supplement",
    productName: "Sample Muscle & Growth Supplement",
    brand: "Sample Brand",
    category: "supplement",
    species: ["sheep", "goat", "swine", "beef"],
    showProduct: true,
    purposes: ["muscle", "growth"],
    shortDescription:
      "Example top-dress supplement to support muscle and growth.",
    description:
      "Sample supplement. Replace with real manufacturer copy and label data.",
    intendedUse: "Top-dress to support muscle development and growth.",
    size: "20 lb pail",
    price: "",
    priceUnit: "per pail",
    availability: "in-stock",
    ingredients:
      "SAMPLE INGREDIENT STATEMENT — replace with the manufacturer's exact wording.",
    guaranteedAnalysis: [
      { label: "Crude Protein (min)", value: "30.0%" },
      { label: "Crude Fat (min)", value: "5.0%" },
      { label: "Crude Fiber (max)", value: "6.0%" },
    ],
    feedingDirections:
      "SAMPLE FEEDING DIRECTIONS — replace with label instructions.",
    images: [],
    featured: true,
    sku: "SMP-SUP-MUSCLE",
    notes: "PLACEHOLDER — replace all label data before launch.",
  },
  {
    id: "supp-electrolyte-1",
    slug: "sample-show-day-electrolyte",
    productName: "Sample Show-Day Electrolyte",
    brand: "Sample Brand",
    category: "supplement",
    species: ["sheep", "goat", "swine", "beef"],
    showProduct: true,
    purposes: ["hydration", "electrolytes", "show-day"],
    shortDescription: "Example electrolyte to support hydration on show day.",
    description:
      "Sample electrolyte. Replace with real manufacturer copy and label data.",
    intendedUse: "Support hydration and appetite during hauling and show day.",
    size: "5 lb jug",
    price: "",
    priceUnit: "per jug",
    availability: "in-stock",
    images: [],
    sku: "SMP-SUP-ELECT",
    notes: "PLACEHOLDER — replace all label data before launch.",
  },
  {
    id: "supp-digestive-1",
    slug: "sample-digestive-support",
    productName: "Sample Digestive Support Supplement",
    brand: "Sample Brand",
    category: "supplement",
    species: ["sheep", "goat", "beef"],
    purposes: ["digestive", "condition"],
    shortDescription: "Example digestive-support product for gut health.",
    description:
      "Sample digestive supplement. Replace with real manufacturer copy and label data.",
    intendedUse: "Support digestion and steady feed intake.",
    size: "10 lb pail",
    price: "",
    priceUnit: "per pail",
    availability: "in-stock",
    images: [],
    sku: "SMP-SUP-DIGEST",
    notes: "PLACEHOLDER — replace all label data before launch.",
  },

  /* ================================================================= *
   *  SHOW SUPPLIES
   * ================================================================= */
  {
    id: "supply-adhesive-1",
    slug: "sample-adhesive-spray",
    productName: "Sample Adhesive Spray",
    brand: "Sample Brand",
    category: "show-supply",
    species: ["sheep", "goat", "beef"],
    showProduct: true,
    purposes: ["show-day"],
    shortDescription: "Example adhesive for fitting and holding hair.",
    description: "Sample show supply. Replace with real product details.",
    size: "Aerosol can",
    price: "",
    availability: "in-stock",
    images: [],
    sku: "SMP-SUPPLY-ADH",
    notes: "PLACEHOLDER — replace details before launch.",
  },
  {
    id: "supply-comb-1",
    slug: "sample-show-comb",
    productName: "Sample Show Comb",
    brand: "Sample Brand",
    category: "show-supply",
    species: ["beef", "sheep", "goat"],
    showProduct: true,
    shortDescription: "Example comb for fitting and grooming.",
    description: "Sample grooming tool. Replace with real product details.",
    price: "",
    availability: "in-stock",
    images: [],
    sku: "SMP-SUPPLY-COMB",
    notes: "PLACEHOLDER — replace details before launch.",
  },
  {
    id: "supply-showstick-1",
    slug: "sample-show-stick",
    productName: "Sample Show Stick",
    brand: "Sample Brand",
    category: "show-supply",
    species: ["beef"],
    showProduct: true,
    shortDescription: "Example show stick for cattle showmanship.",
    description: "Sample show stick. Replace with real product details.",
    price: "",
    availability: "in-stock",
    images: [],
    sku: "SMP-SUPPLY-STICK",
    notes: "PLACEHOLDER — replace details before launch.",
  },
  {
    id: "supply-feedpan-1",
    slug: "sample-rubber-feed-pan",
    productName: "Sample Rubber Feed Pan",
    brand: "Sample Brand",
    category: "show-supply",
    species: [],
    shortDescription: "Example durable feed pan for barn and shows.",
    description: "Sample feed/water equipment. Replace with real details.",
    size: "Assorted sizes",
    price: "",
    availability: "in-stock",
    images: [],
    sku: "SMP-SUPPLY-PAN",
    notes: "PLACEHOLDER — replace details before launch.",
  },

  /* ================================================================= *
   *  OIL PIPE  (2 3/8", 2 7/8")
   * ================================================================= */
  {
    id: "pipe-oil-2-3-8",
    slug: "oil-pipe-2-3-8",
    productName: '2 3/8" Oil Pipe',
    brand: "",
    category: "oil-pipe",
    species: [],
    shortDescription:
      'Heavy-duty 2 3/8" oil pipe for fencing, pens, and gate posts. Local pickup.',
    description:
      '2 3/8" oil pipe is a durable material for livestock fencing, pens, corrals, gate posts, and ranch construction. Availability, length, and pricing vary with inventory — contact us to confirm current stock.',
    intendedUse:
      "Livestock fencing, pens, corrals, gate posts, braces, and ranch construction.",
    price: "",
    priceUnit: "per stick",
    availability: "in-stock",
    quantityAvailable: "", // PLACEHOLDER — set current quantity
    images: [],
    featured: true,
    sku: "PIPE-OIL-2-3-8",
    localPickupOnly: true,
    // Pipe spec fields (fill in as known):
    pipeDiameter: '2 3/8"',
    pipeType: "Oil pipe",
    length: "", // PLACEHOLDER
    wallThickness: "", // PLACEHOLDER
    weight: "", // PLACEHOLDER
    condition: "Used — sound structural pipe", // PLACEHOLDER, verify wording
    notes: "PLACEHOLDER inventory. Update specs, price, and quantity.",
  },
  {
    id: "pipe-oil-2-7-8",
    slug: "oil-pipe-2-7-8",
    productName: '2 7/8" Oil Pipe',
    brand: "",
    category: "oil-pipe",
    species: [],
    shortDescription:
      'Heavy-duty 2 7/8" oil pipe for corrals, pens, and heavy fencing. Local pickup.',
    description:
      '2 7/8" oil pipe is a durable, heavy-duty material for corrals, pens, gate posts, and heavy-duty fencing projects. Availability, length, and pricing vary with inventory — contact us to confirm current stock.',
    intendedUse:
      "Cattle corrals, working pens, gate posts, alleyways, and heavy-duty fencing.",
    price: "",
    priceUnit: "per stick",
    availability: "in-stock",
    quantityAvailable: "",
    images: [],
    featured: true,
    sku: "PIPE-OIL-2-7-8",
    localPickupOnly: true,
    pipeDiameter: '2 7/8"',
    pipeType: "Oil pipe",
    length: "",
    wallThickness: "",
    weight: "",
    condition: "Used — sound structural pipe",
    notes: "PLACEHOLDER inventory. Update specs, price, and quantity.",
  },

  /* ================================================================= *
   *  STEM PIPE  (1")
   * ================================================================= */
  {
    id: "pipe-stem-1",
    slug: "stem-pipe-1-inch",
    productName: '1" Stem Pipe',
    brand: "",
    category: "stem-pipe",
    species: [],
    shortDescription:
      'Lighter 1" stem pipe for braces, top rails, and fence projects. Local pickup.',
    description:
      '1" stem pipe is a lighter-weight pipe useful for braces, top rails, panels, and lighter fencing projects. Availability, length, and pricing vary with inventory — contact us to confirm current stock.',
    intendedUse: "Braces, top rails, panels, and lighter fencing projects.",
    price: "",
    priceUnit: "per stick",
    availability: "in-stock",
    quantityAvailable: "",
    images: [],
    sku: "PIPE-STEM-1",
    localPickupOnly: true,
    pipeDiameter: '1"',
    pipeType: "Stem pipe",
    length: "",
    wallThickness: "",
    weight: "",
    condition: "Used — sound structural pipe",
    notes: "PLACEHOLDER inventory. Update specs, price, and quantity.",
  },

  /* ================================================================= *
   *  FENCING ACCESSORIES  (Clips & Accessories)
   *  Small items can be shippable later -> localPickupOnly: false.
   * ================================================================= */
  {
    id: "acc-pipe-clip-1",
    slug: "sample-pipe-clip",
    productName: "Sample Pipe Clip",
    brand: "Sample Brand",
    category: "fencing-accessory",
    species: [],
    shortDescription: "Example pipe/fence clip for panel and fence attachment.",
    description:
      "Sample fencing accessory. Replace with real product details. Small items like clips may be shippable in the future.",
    intendedUse: "Attaching panels and wire to pipe fence.",
    price: "",
    priceUnit: "each",
    availability: "in-stock",
    images: [],
    sku: "SMP-ACC-CLIP",
    localPickupOnly: false, // small item — can ship later
    notes: "PLACEHOLDER — replace details before launch.",
  },
  {
    id: "acc-gate-hardware-1",
    slug: "sample-gate-hardware",
    productName: "Sample Gate Hardware",
    brand: "Sample Brand",
    category: "fencing-accessory",
    species: [],
    shortDescription: "Example gate hardware for ranch gates and fencing.",
    description:
      "Sample gate/fence hardware. Replace with real product details.",
    intendedUse: "Hanging and latching ranch gates.",
    price: "",
    priceUnit: "each",
    availability: "in-stock",
    images: [],
    sku: "SMP-ACC-GATE",
    localPickupOnly: false,
    notes: "PLACEHOLDER — replace details before launch.",
  },
];

/* ==================================================================== *
 *  Convenience lookups — you normally don't edit below this line.
 * ==================================================================== */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByType(type: ProductType): Product[] {
  return products.filter((p) => p.category === type);
}

export function getProductsBySpecies(sp: SpeciesSlug): Product[] {
  return products.filter((p) => p.species.includes(sp));
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  // Prefer same type; fall back to shared species.
  const sameType = products.filter(
    (p) => p.slug !== product.slug && p.category === product.category,
  );
  if (sameType.length >= limit) return sameType.slice(0, limit);
  const sharedSpecies = products.filter(
    (p) =>
      p.slug !== product.slug &&
      p.category !== product.category &&
      p.species.some((s) => product.species.includes(s)),
  );
  return [...sameType, ...sharedSpecies].slice(0, limit);
}

/** Pipe/fencing helpers for the Oil Pipe & Fencing page sections. */
export const getOilPipe = () => getProductsByType("oil-pipe");
export const getStemPipe = () => getProductsByType("stem-pipe");
export const getFencingAccessories = () =>
  getProductsByType("fencing-accessory");
