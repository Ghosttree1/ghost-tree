import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductGrid from "@/components/ProductGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getProductsByType } from "@/data/products";
import { speciesName } from "@/data/species";
import type { SpeciesSlug } from "@/data/types";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Show Feed — Sheep, Goat, Swine & Beef Show Feed",
  description: `Show lamb, show goat, show pig, and show cattle feed in ${site.serviceArea}. Feed for growth, muscle, bloom, finish, condition, and show preparation from ${site.name}.`,
  alternates: { canonical: "/show-feed" },
  keywords: [
    "show feed Central Oregon",
    "show lamb feed Central Oregon",
    "show goat feed Central Oregon",
    "show pig feed Central Oregon",
    "show cattle feed Central Oregon",
  ],
};

// Show feed is organized around these species. Add more here as products grow.
const SHOW_SPECIES: SpeciesSlug[] = ["sheep", "goat", "swine", "beef"];

const GOALS = [
  "Growth",
  "Muscle",
  "Bloom",
  "Finish",
  "Condition",
  "Digestive support",
  "Hydration",
  "Show preparation",
];

export default function ShowFeedPage() {
  const all = getProductsByType("show-feed");

  const bySpecies = SHOW_SPECIES.map((s) => ({
    species: s,
    items: all.filter((p) => p.species.includes(s)),
  }));

  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Show Feed" }]}
      />

      <div className="mt-6">
        <PageHeader
          eyebrow="A specialty of the house"
          title="Show Feed"
          lead="Ghost Tree Livestock Supply focuses on products used for show livestock — supporting conditioning, growth, muscle development, bloom, finish, and presentation. Organized by species below."
        />
      </div>

      {/* Goal chips (informational) */}
      <div className="mt-6 flex flex-wrap gap-2">
        {GOALS.map((g) => (
          <span
            key={g}
            className="rounded-full border border-charcoal/15 bg-white px-3 py-1 text-xs font-display uppercase tracking-wide text-charcoal-700"
          >
            {g}
          </span>
        ))}
      </div>

      <div className="mt-12 space-y-16">
        {bySpecies.map(({ species, items }) => (
          <section key={species} id={species} className="scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
              <h2 className="heading text-2xl sm:text-3xl text-charcoal">
                {speciesName(species)}
              </h2>
              <span className="h-px flex-1 bg-charcoal/10" />
            </div>
            <ProductGrid
              products={items}
              emptyMessage={`${speciesName(species)} show feed coming soon — more products are added as inventory expands.`}
            />
          </section>
        ))}
      </div>

      <p className="mt-14 rounded-md border border-charcoal/10 bg-white p-5 text-sm text-charcoal-600">
        Product details, ingredients, and guaranteed analysis are provided from
        manufacturer labels. Ghost Tree Livestock Supply does not make medical
        or guaranteed performance claims, and does not imply that any feed
        guarantees show results.
      </p>
    </div>
  );
}
