import Link from "next/link";
import type { Species } from "@/data/types";
import SmartImage from "./SmartImage";

/**
 * A single "Shop by Species" card. Links into the Products page filtered to
 * that species. Optionally scoped to a product type (e.g. feed) via `type`.
 */
export default function SpeciesCard({
  species,
  type,
}: {
  species: Species;
  type?: string;
}) {
  const href = type
    ? `/products?species=${species.slug}&type=${type}`
    : `/products?species=${species.slug}`;

  return (
    <Link
      href={href}
      className="card group relative block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-rust"
    >
      <div className="relative aspect-square overflow-hidden">
        <SmartImage
          src={species.image}
          alt={species.name}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
          label={species.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-3 text-cream">
        <h3 className="font-display uppercase tracking-wide text-base sm:text-lg leading-tight">
          {species.name}
        </h3>
      </div>
    </Link>
  );
}
