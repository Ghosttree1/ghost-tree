"use client";

import { useMemo, useState } from "react";
import type { Winner, WinnerSpecies } from "@/data/types";
import { winnerSpeciesOrder } from "@/data/categories";
import WinnerCard from "./WinnerCard";
import WinnerFilters from "./WinnerFilters";

/**
 * Responsive, filterable winners gallery. Reads the winners array (from
 * data/winners.ts). A "Featured winners" row shows at the top; the filterable
 * gallery follows. Adding a winner never requires touching this file.
 */
export default function WinnerGallery({ winners }: { winners: Winner[] }) {
  const [species, setSpecies] = useState<WinnerSpecies | "all">("all");
  const [year, setYear] = useState<number | "all">("all");

  const years = useMemo(
    () => Array.from(new Set(winners.map((w) => w.year))).sort((a, b) => b - a),
    [winners],
  );

  const speciesPresent = useMemo(
    () => winnerSpeciesOrder.filter((s) => winners.some((w) => w.species === s)),
    [winners],
  );

  const featured = winners.filter((w) => w.featured);

  const filtered = winners.filter(
    (w) =>
      (species === "all" || w.species === species) &&
      (year === "all" || w.year === year),
  );

  return (
    <div>
      {/* Featured winners */}
      {featured.length > 0 && (
        <section className="mb-12">
          <h2 className="heading text-2xl text-charcoal mb-6">
            Featured Winners
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((w) => (
              <WinnerCard key={`f-${w.id}`} winner={w} />
            ))}
          </div>
        </section>
      )}

      <h2 className="heading text-2xl text-charcoal mb-6">Browse Winners</h2>

      <WinnerFilters
        speciesOptions={speciesPresent}
        years={years}
        species={species}
        year={year}
        onSpecies={setSpecies}
        onYear={setYear}
      />

      <div className="mt-8">
        {filtered.length === 0 ? (
          <div className="rounded-md border border-dashed border-charcoal/20 bg-white/50 p-10 text-center text-charcoal-600">
            No winners match that filter yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((w) => (
              <WinnerCard key={w.id} winner={w} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
