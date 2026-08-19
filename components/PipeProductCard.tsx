import Link from "next/link";
import type { Product } from "@/data/types";
import { formatProductPrice } from "@/lib/labels";
import SmartImage from "./SmartImage";
import AvailabilityBadge from "./AvailabilityBadge";

function Spec({ label, value }: { label: string; value?: string }) {
  if (!value || value.trim() === "") return null;
  return (
    <div className="rounded-md border border-charcoal/10 bg-white px-3 py-2">
      <dt className="text-[11px] uppercase tracking-wide text-charcoal-600">
        {label}
      </dt>
      <dd className="mt-0.5 font-display text-base text-charcoal">{value}</dd>
    </div>
  );
}

/**
 * Card for pipe / fencing products. Surfaces the pipe-specific spec fields
 * (diameter, length, wall thickness, weight, condition) plus pickup status.
 */
export default function PipeProductCard({ product }: { product: Product }) {
  return (
    <article className="grid gap-6 rounded-lg border border-charcoal/10 bg-cream-200/40 p-4 sm:p-6 md:grid-cols-2">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] overflow-hidden rounded-md bg-white shadow-card block"
        aria-label={`View ${product.productName}`}
      >
        <SmartImage
          src={product.images[0]}
          alt={product.productName}
          sizes="(max-width: 768px) 100vw, 50vw"
          label="Add pipe photo"
        />
      </Link>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="heading text-xl sm:text-2xl text-charcoal">
            <Link
              href={`/products/${product.slug}`}
              className="hover:text-rust-dark transition-colors"
            >
              {product.productName}
            </Link>
          </h3>
          <AvailabilityBadge status={product.availability} />
        </div>

        <p className="mt-1 font-display text-lg text-charcoal">
          {formatProductPrice(product)}
        </p>

        <p className="mt-2 text-sm text-charcoal-700">
          {product.shortDescription}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Spec label="Diameter" value={product.pipeDiameter} />
          <Spec label="Type" value={product.pipeType} />
          <Spec label="Length" value={product.length} />
          <Spec label="Wall" value={product.wallThickness} />
          <Spec label="Weight" value={product.weight} />
          <Spec label="Condition" value={product.condition} />
          <Spec label="Qty Available" value={product.quantityAvailable} />
        </dl>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link href={`/products/${product.slug}`} className="btn-outline !py-2 !px-4">
            View details
          </Link>
          {product.localPickupOnly && (
            <span className="text-xs font-semibold text-rust-dark">
              Local pickup only
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
