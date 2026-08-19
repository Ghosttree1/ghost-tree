import type { AnalysisRow } from "@/data/types";

/**
 * Guaranteed Analysis — rendered as a clean two-column list that stays highly
 * readable on a phone (label left, value right, generous row height, no
 * horizontal scroll). Semantic <dl> for accessibility.
 */
export default function GuaranteedAnalysisTable({
  rows,
}: {
  rows?: AnalysisRow[];
}) {
  if (!rows || rows.length === 0) {
    return (
      <p className="text-sm text-charcoal-600">
        Guaranteed analysis will be listed here. (Add it in{" "}
        <code>data/products.ts</code> from the product&apos;s feed tag.)
      </p>
    );
  }

  return (
    <dl className="divide-y divide-charcoal/10 rounded-md border border-charcoal/10 bg-white">
      {rows.map((row, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-4 px-4 py-3"
        >
          <dt className="text-sm text-charcoal-700">{row.label}</dt>
          <dd className="font-display text-base text-charcoal tabular-nums">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
