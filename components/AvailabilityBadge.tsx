import type { Availability } from "@/data/types";
import { availabilityMeta } from "@/lib/labels";

export default function AvailabilityBadge({
  status,
  className = "",
}: {
  status: Availability;
  className?: string;
}) {
  const meta = availabilityMeta[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.className} ${className}`}
    >
      {meta.label}
    </span>
  );
}
