import type { Winner } from "./types";

/**
 * ============================================================================
 *  GHOST TREE WINNERS  —  the easiest file on the site to update
 * ============================================================================
 *
 *  HOW TO ADD A WINNER
 *  -------------------
 *  1. Drop the photo(s) in:  /public/images/winners/
 *  2. Copy an entry in the `winners` array below.
 *  3. Paste it at the TOP of the array (newest first) and edit the fields.
 *  4. Set `images` to your file path(s), e.g. ["/images/winners/lamb-2026.jpg"].
 *  5. Save. It appears in the gallery immediately and is filterable by
 *     species and year — no layout/component editing required.
 *
 *  Required: id, exhibitorName, species, showName, year, images.
 *  Optional: animalName, breed, placement, award, date, feedUsed,
 *            supplementsUsed, breeder, caption, featured.
 *  `species` must be one of:
 *    "sheep" | "goat" | "swine" | "beef" | "chicken" | "turkey"
 *    | "rabbit" | "game-bird".
 *  Set `featured: true` to surface an entry in the "Featured winners" row.
 *
 *  These entries are CLEARLY LABELED PLACEHOLDERS with no real names.
 *  Do not present them as real results. Replace with real wins + permission.
 * ============================================================================
 */

export const winners: Winner[] = [
  {
    id: "ph-lamb-1",
    animalName: "",
    exhibitorName: "[Exhibitor Name]",
    species: "sheep",
    breed: "",
    showName: "[Show Name]",
    placement: "Reserve Champion",
    award: "Market Lamb",
    year: 2025,
    feedUsed: "[Feed Used]",
    supplementsUsed: "",
    caption: "Placeholder entry — replace with a real photo and details.",
    featured: true,
    images: [], // add "/images/winners/…"; placeholder shows if empty
  },
  {
    id: "ph-goat-1",
    exhibitorName: "[Exhibitor Name]",
    species: "goat",
    showName: "[Show Name]",
    placement: "Champion",
    award: "Market Goat",
    year: 2025,
    feedUsed: "[Feed Used]",
    caption: "Placeholder entry — replace with a real photo and details.",
    featured: true,
    images: [],
  },
  {
    id: "ph-swine-1",
    exhibitorName: "[Exhibitor Name]",
    species: "swine",
    showName: "[Show Name]",
    placement: "Grand Champion",
    award: "Market Hog",
    year: 2025,
    feedUsed: "[Feed Used]",
    caption: "Placeholder entry — replace with a real photo and details.",
    featured: true,
    images: [],
  },
  {
    id: "ph-beef-1",
    exhibitorName: "[Exhibitor Name]",
    species: "beef",
    showName: "[Show Name]",
    placement: "Class Winner",
    award: "Market Steer",
    year: 2024,
    feedUsed: "[Feed Used]",
    caption: "Placeholder entry — replace with a real photo and details.",
    images: [],
  },
  {
    id: "ph-turkey-1",
    exhibitorName: "[Exhibitor Name]",
    species: "turkey",
    showName: "[Show Name]",
    placement: "Grand Champion",
    award: "Market Turkey",
    year: 2024,
    feedUsed: "[Feed Used]",
    caption: "Placeholder entry — replace with a real photo and details.",
    images: [],
  },
  {
    id: "ph-chicken-1",
    exhibitorName: "[Exhibitor Name]",
    species: "chicken",
    showName: "[Show Name]",
    placement: "Champion",
    award: "Poultry Entry",
    year: 2024,
    feedUsed: "[Feed Used]",
    caption: "Placeholder entry — replace with a real photo and details.",
    images: [],
  },
  {
    id: "ph-rabbit-1",
    exhibitorName: "[Exhibitor Name]",
    species: "rabbit",
    breed: "",
    showName: "[Show Name]",
    placement: "Best of Breed",
    award: "Rabbit",
    year: 2024,
    caption: "Placeholder entry — replace with a real photo and details.",
    images: [],
  },
  {
    id: "ph-gamebird-1",
    exhibitorName: "[Exhibitor Name]",
    species: "game-bird",
    showName: "[Show Name]",
    placement: "Champion",
    award: "Game Bird",
    year: 2024,
    caption: "Placeholder entry — replace with a real photo and details.",
    images: [],
  },
];

/* ---- Helpers (you don't normally edit below) ------------------------ */
export const getFeaturedWinners = (): Winner[] =>
  winners.filter((w) => w.featured);

export const getWinnerYears = (): number[] =>
  Array.from(new Set(winners.map((w) => w.year))).sort((a, b) => b - a);
