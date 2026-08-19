import type { Product } from "@/data/types";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  emptyMessage = "No products in this category yet — check back soon.",
}: {
  products: Product[];
  emptyMessage?: string;
}) {
  if (products.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-charcoal/20 bg-white/50 p-10 text-center text-charcoal-600">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
