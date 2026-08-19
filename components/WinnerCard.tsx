import type { Winner } from "@/data/types";
import { winnerSpeciesLabels } from "@/data/categories";
import SmartImage from "./SmartImage";

/** Build a readable award heading from placement + award, e.g.
 *  "Reserve Champion Market Lamb". */
function awardHeading(w: Winner): string {
  return [w.placement, w.award].filter(Boolean).join(" ") || "Ghost Tree Winner";
}

export default function WinnerCard({ winner }: { winner: Winner }) {
  return (
    <article className="card flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden">
        <SmartImage
          src={winner.images[0]}
          alt={
            winner.animalName
              ? `${winner.animalName} — ${awardHeading(winner)}`
              : awardHeading(winner)
          }
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          label="Add winner photo"
        />
        <div className="absolute left-3 top-3 rounded-full bg-rust px-3 py-1 text-xs font-display uppercase tracking-wide text-cream">
          {winnerSpeciesLabels[winner.species]}
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-semibold text-cream">
          {winner.year}
        </div>
      </div>

      <div className="p-5">
        <h3 className="heading text-lg text-charcoal leading-tight">
          {awardHeading(winner)}
        </h3>
        {winner.animalName && (
          <p className="mt-1 text-sm italic text-charcoal-600">
            {winner.animalName}
          </p>
        )}
        <dl className="mt-3 space-y-1 text-sm text-charcoal-700">
          <div>
            <span className="text-charcoal-600">Exhibited by: </span>
            <span className="font-semibold">{winner.exhibitorName}</span>
          </div>
          <div>
            <span className="text-charcoal-600">Show: </span>
            {winner.showName}
          </div>
          {winner.breed && (
            <div>
              <span className="text-charcoal-600">Breed: </span>
              {winner.breed}
            </div>
          )}
          {winner.feedUsed && (
            <div>
              <span className="text-charcoal-600">Fed: </span>
              {winner.feedUsed}
            </div>
          )}
          {winner.supplementsUsed && (
            <div>
              <span className="text-charcoal-600">Supplements: </span>
              {winner.supplementsUsed}
            </div>
          )}
          {winner.breeder && (
            <div>
              <span className="text-charcoal-600">Breeder: </span>
              {winner.breeder}
            </div>
          )}
        </dl>
        {winner.caption && (
          <p className="mt-3 text-sm text-charcoal-600">{winner.caption}</p>
        )}
      </div>
    </article>
  );
}
