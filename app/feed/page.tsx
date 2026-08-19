import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import SpeciesGrid from "@/components/SpeciesGrid";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import { enabledSpecies } from "@/data/species";
import { getProductsByType } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Feed — Livestock, Poultry, Horse, Rabbit & Pet Feed",
  description: `Feed for sheep, goats, swine, beef, horses, chickens, turkeys, game birds, rabbits, dogs, and cats in ${site.serviceArea}. Shop feed by species at ${site.name}.`,
  alternates: { canonical: "/feed" },
  keywords: [
    "feed store Central Oregon",
    "livestock feed Central Oregon",
    "chicken feed Central Oregon",
    "horse feed Central Oregon",
    "rabbit feed Central Oregon",
    "dog food Central Oregon",
  ],
};

export default function FeedPage() {
  const speciesList = enabledSpecies();
  const feed = getProductsByType("feed");

  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Feed" }]} />

      <div className="mt-6">
        <PageHeader
          eyebrow="For every animal on the place"
          title="Feed"
          lead="Feed for livestock, poultry, horses, rabbits, and pets. Start by choosing a species, or browse all feed below."
        />
      </div>

      {/* Shop feed by species */}
      <section className="mt-10">
        <SectionHeading eyebrow="Start here" title="Shop feed by species" />
        <SpeciesGrid species={speciesList} type="feed" />
        <p className="mt-4 text-sm text-charcoal-600">
          Don&apos;t see a species yet? More products are added regularly —{" "}
          <Link href="/contact" className="text-rust-dark underline">
            ask us
          </Link>{" "}
          what we can get.
        </p>
      </section>

      {/* All feed */}
      <section className="mt-14">
        <h2 className="heading text-2xl text-charcoal mb-6">All feed</h2>
        <ProductGrid products={feed} />
      </section>
    </div>
  );
}
