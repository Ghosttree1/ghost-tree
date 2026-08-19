import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductCategoryCard from "@/components/ProductCategoryCard";
import ProductFilters from "@/components/ProductFilters";
import Breadcrumbs from "@/components/Breadcrumbs";
import { categories } from "@/data/categories";
import { products, getProductsByType } from "@/data/products";
import { speciesBySlug } from "@/data/species";
import type { ProductType, SpeciesSlug } from "@/data/types";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Products — Feed, Show Feed, Supplements, Supplies & Pipe",
  description: `Browse and filter feed, show feed, supplements, show supplies, and oil pipe & fencing from ${site.name}, serving ${site.serviceArea}. Filter by species, type, and availability.`,
  alternates: { canonical: "/products" },
};

const VALID_TYPES: ProductType[] = [
  "feed",
  "show-feed",
  "supplement",
  "show-supply",
  "oil-pipe",
  "stem-pipe",
  "fencing-accessory",
  "ranch-supply",
];

export default function ProductsPage({
  searchParams,
}: {
  searchParams: { species?: string; type?: string };
}) {
  // Read initial filters from the URL (?species=…&type=…), validate them.
  const spParam = searchParams.species;
  const initialSpecies: SpeciesSlug | "all" =
    spParam && speciesBySlug(spParam) ? (spParam as SpeciesSlug) : "all";

  const tParam = searchParams.type;
  const initialType: ProductType | "all" =
    tParam && VALID_TYPES.includes(tParam as ProductType)
      ? (tParam as ProductType)
      : "all";

  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />

      <div className="mt-6">
        <PageHeader
          eyebrow="Everything we carry"
          title="Products"
          lead="Feed, show feed, supplements, show supplies, and ranch materials. Filter by species, type, and availability — or jump into a category below."
        />
      </div>

      {/* Category cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((c) => (
          <ProductCategoryCard
            key={c.type}
            category={c}
            count={getProductsByType(c.type).length}
          />
        ))}
      </div>

      {/* Filterable catalog */}
      <div className="mt-16">
        <h2 className="heading text-2xl text-charcoal mb-6">Browse all products</h2>
        <ProductFilters
          products={products}
          initialSpecies={initialSpecies}
          initialType={initialType}
        />
      </div>
    </div>
  );
}
