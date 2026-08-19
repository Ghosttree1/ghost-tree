"use client";

import { useMemo, useState } from "react";
import type {
  Product,
  ProductType,
  SpeciesSlug,
  Availability,
} from "@/data/types";
import { productTypeLabels, productTypeOrder } from "@/data/categories";
import { enabledSpecies } from "@/data/species";
import { availabilityMeta } from "@/lib/labels";
import ProductGrid from "./ProductGrid";

const availabilityOrder: Availability[] = [
  "in-stock",
  "low-stock",
  "special-order",
  "coming-soon",
  "out-of-stock",
];

/**
 * Client-side product browser with Species / Product Type / Availability
 * filters. Works well on mobile (wrapping chip rows, large tap targets). The
 * page passes the full product list plus any initial filters from the URL
 * (?species=…&type=…).
 */
export default function ProductFilters({
  products,
  initialSpecies = "all",
  initialType = "all",
}: {
  products: Product[];
  initialSpecies?: SpeciesSlug | "all";
  initialType?: ProductType | "all";
}) {
  const [species, setSpecies] = useState<SpeciesSlug | "all">(initialSpecies);
  const [type, setType] = useState<ProductType | "all">(initialType);
  const [availability, setAvailability] = useState<Availability | "all">("all");

  const speciesOptions = useMemo(() => enabledSpecies(), []);

  // Only show type chips that exist in the catalog.
  const typeOptions = useMemo(() => {
    const present = new Set(products.map((p) => p.category));
    return productTypeOrder.filter((t) => present.has(t));
  }, [products]);

  const filtered = products.filter((p) => {
    if (species !== "all" && !p.species.includes(species)) return false;
    if (type !== "all" && p.category !== type) return false;
    if (availability !== "all" && p.availability !== availability) return false;
    return true;
  });

  const chip = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-display uppercase tracking-wide transition-colors ${
      active
        ? "bg-rust text-charcoal"
        : "bg-white text-charcoal-700 border border-charcoal/15 hover:border-rust/50"
    }`;

  const anyFilter =
    species !== "all" || type !== "all" || availability !== "all";

  return (
    <div>
      <div className="space-y-4 rounded-lg border border-charcoal/10 bg-cream-200/40 p-4 sm:p-5">
        {/* Species */}
        <FilterRow label="Species">
          <button className={chip(species === "all")} onClick={() => setSpecies("all")}>
            All
          </button>
          {speciesOptions.map((s) => (
            <button
              key={s.slug}
              className={chip(species === s.slug)}
              onClick={() => setSpecies(s.slug)}
            >
              {s.name}
            </button>
          ))}
        </FilterRow>

        {/* Product type */}
        <FilterRow label="Type">
          <button className={chip(type === "all")} onClick={() => setType("all")}>
            All
          </button>
          {typeOptions.map((t) => (
            <button
              key={t}
              className={chip(type === t)}
              onClick={() => setType(t)}
            >
              {productTypeLabels[t]}
            </button>
          ))}
        </FilterRow>

        {/* Availability */}
        <FilterRow label="Availability">
          <button
            className={chip(availability === "all")}
            onClick={() => setAvailability("all")}
          >
            All
          </button>
          {availabilityOrder.map((a) => (
            <button
              key={a}
              className={chip(availability === a)}
              onClick={() => setAvailability(a)}
            >
              {availabilityMeta[a].label}
            </button>
          ))}
        </FilterRow>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-charcoal-600">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
        {anyFilter && (
          <button
            onClick={() => {
              setSpecies("all");
              setType("all");
              setAvailability("all");
            }}
            className="text-sm font-display uppercase tracking-wide text-rust-dark hover:text-rust-dark"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="mt-4">
        <ProductGrid
          products={filtered}
          emptyMessage="No products match those filters. Try clearing one."
        />
      </div>
    </div>
  );
}

function FilterRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-full sm:w-auto text-sm font-semibold text-charcoal-600">
        {label}:
      </span>
      {children}
    </div>
  );
}
