import type { Availability, Product } from "@/data/types";

/**
 * Display labels + styling for availability / inventory status.
 * The small fixed status set maps to human text and a badge color here. A
 * future inventory system only needs to set the status string.
 */
export const availabilityMeta: Record<
  Availability,
  { label: string; className: string }
> = {
  "in-stock": {
    label: "In Stock",
    className: "bg-sage/15 text-sage-dark border border-sage/30",
  },
  "low-stock": {
    label: "Low Stock",
    className: "bg-tan/20 text-tan-dark border border-tan/40",
  },
  "out-of-stock": {
    label: "Out of Stock",
    className: "bg-charcoal/10 text-charcoal-600 border border-charcoal/20",
  },
  "special-order": {
    label: "Special Order",
    className: "bg-rust/10 text-rust-dark border border-rust/30",
  },
  "coming-soon": {
    label: "Coming Soon",
    className: "bg-charcoal text-cream border border-charcoal",
  },
};

/** Format a bare price string, falling back to "Call for pricing". */
export function formatPrice(price?: string): string {
  return price && price.trim() !== "" ? price : "Call for pricing";
}

/** Format price + optional unit, e.g. "$32.00 per bag" or "Call for pricing". */
export function formatProductPrice(product: Pick<Product, "price" | "priceUnit">): string {
  if (!product.price || product.price.trim() === "") return "Call for pricing";
  return product.priceUnit
    ? `${product.price} ${product.priceUnit}`
    : product.price;
}
