import Link from "next/link";
import type { Product } from "@/data/types";
import { productTypeLabels } from "@/data/categories";
import { speciesName } from "@/data/species";
import { formatProductPrice } from "@/lib/labels";
import SmartImage from "./SmartImage";
import AvailabilityBadge from "./AvailabilityBadge";

export default function ProductCard({ product }: { product: Product }) {
  const speciesText = product.species
    .slice(0, 3)
    .map((s) => speciesName(s))
    .join(", ");

  return (
    <article className="card group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="block focus:outline-none"
        aria-label={`View ${product.productName}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <SmartImage
            src={product.images[0]}
            alt={product.productName}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute left-3 top-3">
            <AvailabilityBadge status={product.availability} />
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="eyebrow text-xs">{productTypeLabels[product.category]}</p>
        <h3 className="mt-1 font-display uppercase tracking-wide text-lg leading-tight text-charcoal">
          <Link
            href={`/products/${product.slug}`}
            className="hover:text-rust-dark transition-colors"
          >
            {product.productName}
          </Link>
        </h3>

        <p className="mt-1 text-sm text-charcoal-600">
          {product.brand ? product.brand : "Ghost Tree Livestock Supply"}
          {product.size ? ` · ${product.size}` : ""}
        </p>

        {speciesText && (
          <p className="mt-0.5 text-xs text-charcoal-600">{speciesText}</p>
        )}

        <p className="mt-2 text-sm text-charcoal-700 line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between pt-2 border-t border-charcoal/5">
          <span className="font-display text-charcoal text-sm">
            {formatProductPrice(product)}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="font-display uppercase tracking-wide text-sm text-rust-dark hover:text-rust-dark"
          >
            View Product &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
