import type { Species, SpeciesSlug } from "./types";

/**
 * ============================================================================
 *  SPECIES  —  the central list of animals we carry feed/products for
 * ============================================================================
 *
 *  This is the ONE place species are defined. The homepage "Shop by Species"
 *  grid, the Feed page, product filters, and species labels all read from
 *  here. Editing this file updates the whole site.
 *
 *  TO ADD A SPECIES:   copy an entry, change the fields, give it a unique
 *                      `slug`, and set `order`.
 *  TO RENAME:          change `name` / `feedLabel`.
 *  TO REORDER:         change `order` (lower shows first).
 *  TO HIDE (not delete): set `enabled: false`.
 *
 *  A species photo is optional — drop a file in /public/images/species/ and
 *  set `image`, otherwise a branded placeholder shows.
 * ============================================================================
 */

export const species: Species[] = [
  {
    slug: "sheep",
    name: "Sheep",
    feedLabel: "Sheep Feed",
    blurb: "Show lamb and flock feed, plus supplements and show supplies.",
    image: "", // e.g. "/images/species/sheep.jpg"
    enabled: true,
    order: 1,
  },
  {
    slug: "goat",
    name: "Goats",
    feedLabel: "Goat Feed",
    blurb: "Show goat and herd feed, supplements, and supplies.",
    image: "",
    enabled: true,
    order: 2,
  },
  {
    slug: "swine",
    name: "Swine",
    feedLabel: "Swine Feed",
    blurb: "Show pig and swine feed built for muscle and finish.",
    image: "",
    enabled: true,
    order: 3,
  },
  {
    slug: "beef",
    name: "Beef",
    feedLabel: "Beef Feed",
    blurb: "Show cattle and beef feed for bloom, cover, and finish.",
    image: "",
    enabled: true,
    order: 4,
  },
  {
    slug: "horse",
    name: "Horses",
    feedLabel: "Horse Feed",
    blurb: "Horse feed and supplements for work and pleasure horses.",
    image: "",
    enabled: true,
    order: 5,
  },
  {
    slug: "chicken",
    name: "Chickens",
    feedLabel: "Chicken Feed",
    blurb: "Layer, starter, and broiler feed for backyard and show flocks.",
    image: "",
    enabled: true,
    order: 6,
  },
  {
    slug: "turkey",
    name: "Turkeys",
    feedLabel: "Turkey Feed",
    blurb: "Turkey feed for growing and show birds.",
    image: "",
    enabled: true,
    order: 7,
  },
  {
    slug: "game-bird",
    name: "Game Birds",
    feedLabel: "Game Bird Feed",
    blurb: "Game bird feed for quail, pheasant, and more.",
    image: "",
    enabled: true,
    order: 8,
  },
  {
    slug: "rabbit",
    name: "Rabbits",
    feedLabel: "Rabbit Feed",
    blurb: "Rabbit feed for pets, breeders, and show rabbits.",
    image: "",
    enabled: true,
    order: 9,
  },
  {
    slug: "dog",
    name: "Dogs",
    feedLabel: "Dog Food",
    blurb: "Dog food for ranch dogs and companions.",
    image: "",
    enabled: true,
    order: 10,
  },
  {
    slug: "cat",
    name: "Cats",
    feedLabel: "Cat Food",
    blurb: "Cat food for barn cats and house cats.",
    image: "",
    enabled: true,
    order: 11,
  },
];

/* ---- Helpers (you don't normally edit below) ------------------------- */

export const enabledSpecies = (): Species[] =>
  species.filter((s) => s.enabled).sort((a, b) => a.order - b.order);

export const speciesBySlug = (slug: string): Species | undefined =>
  species.find((s) => s.slug === slug);

/** Quick name lookup for any species slug (falls back to the slug). */
export const speciesName = (slug: SpeciesSlug): string =>
  speciesBySlug(slug)?.name ?? slug;
