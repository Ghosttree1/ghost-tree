"use client";

import type { WinnerSpecies } from "@/data/types";
import { winnerSpeciesLabels } from "@/data/categories";

/**
 * Presentational filter chips for the winners gallery (species + year).
 * State is owned by WinnerGallery and passed down here.
 */
export default function WinnerFilters({
  speciesOptions,
  years,
  species,
  year,
  onSpecies,
  onYear,
}: {
  speciesOptions: WinnerSpecies[];
  years: number[];
  species: WinnerSpecies | "all";
  year: number | "all";
  onSpecies: (s: WinnerSpecies | "all") => void;
  onYear: (y: number | "all") => void;
}) {
  const chip = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-display uppercase tracking-wide transition-colors ${
      active
        ? "bg-rust text-charcoal"
        : "bg-white text-charcoal-700 border border-charcoal/15 hover:border-rust/50"
    }`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-semibold text-charcoal-600">
          Species:
        </span>
        <button className={chip(species === "all")} onClick={() => onSpecies("all")}>
          All
        </button>
        {speciesOptions.map((s) => (
          <button key={s} className={chip(species === s)} onClick={() => onSpecies(s)}>
            {winnerSpeciesLabels[s]}
          </button>
        ))}
      </div>

      {years.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold text-charcoal-600">
            Year:
          </span>
          <button className={chip(year === "all")} onClick={() => onYear("all")}>
            All
          </button>
          {years.map((y) => (
            <button key={y} className={chip(year === y)} onClick={() => onYear(y)}>
              {y}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
