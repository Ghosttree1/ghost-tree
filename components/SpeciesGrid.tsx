import type { Species } from "@/data/types";
import SpeciesCard from "./SpeciesCard";

/** Responsive grid of species cards. Feed the enabled species in. */
export default function SpeciesGrid({
  species,
  type,
}: {
  species: Species[];
  type?: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {species.map((s) => (
        <SpeciesCard key={s.slug} species={s} type={type} />
      ))}
    </div>
  );
}
