import Link from "next/link";
import type { Category } from "@/data/types";
import SmartImage from "./SmartImage";

export default function ProductCategoryCard({
  category,
  count,
}: {
  category: Category;
  count?: number;
}) {
  return (
    <Link
      href={category.href}
      className="card group relative block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-rust"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SmartImage
          src={category.image}
          alt={category.name}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          label="Category photo"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
        <div className="flex items-center justify-between">
          <h3 className="font-display uppercase tracking-wide text-xl">
            {category.name}
          </h3>
          {typeof count === "number" && (
            <span className="text-xs font-semibold text-cream/70">
              {count} {count === 1 ? "item" : "items"}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-cream/80 line-clamp-2">
          {category.blurb}
        </p>
        <span className="mt-3 inline-block font-display uppercase tracking-wide text-sm text-rust-light">
          Shop {category.name} &rarr;
        </span>
      </div>
    </Link>
  );
}
