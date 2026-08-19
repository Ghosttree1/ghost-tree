"use client";

import { useMemo, useState } from "react";
import type { Product, PurposeTag } from "@/data/types";
import { purposeLabels, purposeOrder } from "@/data/categories";
import ProductGrid from "./ProductGrid";

/**
 * Filter a set of products by purpose tag (Growth, Muscle, Bloom, etc.).
 * Used on the Supplements page and reusable anywhere a purpose filter helps.
 * Only shows filter chips that actually appear in the given products.
 */
export default function CategoryFilter({ products }: { products: Product[] }) {
  const [active, setActive] = useState<PurposeTag | "all">("all");

  const available = useMemo(() => {
    const present = new Set<PurposeTag>();
    products.forEach((p) => p.purposes?.forEach((t) => present.add(t)));
    return purposeOrder.filter((t) => present.has(t));
  }, [products]);

  const filtered =
    active === "all"
      ? products
      : products.filter((p) => p.purposes?.includes(active));

  const chip = (isActive: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-display uppercase tracking-wide transition-colors ${
      isActive
        ? "bg-rust text-charcoal"
        : "bg-white text-charcoal-700 border border-charcoal/15 hover:border-rust/50"
    }`;

  return (
    <div>
      {available.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold text-charcoal-600">
            Filter by purpose:
          </span>
          <button className={chip(active === "all")} onClick={() => setActive("all")}>
            All
          </button>
          {available.map((t) => (
            <button
              key={t}
              className={chip(active === t)}
              onClick={() => setActive(t)}
            >
              {purposeLabels[t]}
            </button>
          ))}
        </div>
      )}

      <ProductGrid products={filtered} />
    </div>
  );
}
