"use client";

/**
 * FUTURE FEATURE — Pickup cart summary (list items, adjust quantity, remove).
 * Not rendered anywhere yet. Provided so the future "Order for Pickup" flow
 * has its cart UI ready. Enable via lib/flags.ts.
 */
import { flags } from "@/lib/flags";
import { usePickupOrder } from "./PickupOrderContext";

export default function PickupCart() {
  if (!flags.pickupOrdering) return null;

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { items, setQuantity, remove, count } = usePickupOrder();

  if (count === 0) {
    return <p className="text-charcoal-600">Your pickup order is empty.</p>;
  }

  return (
    <ul className="divide-y divide-charcoal/10">
      {items.map((item) => (
        <li key={item.slug} className="flex items-center justify-between py-3">
          <div>
            <p className="font-semibold text-charcoal">{item.name}</p>
            {item.price && (
              <p className="text-sm text-charcoal-600">{item.price}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => setQuantity(item.slug, Number(e.target.value))}
              className="w-16 rounded-md border border-charcoal/20 px-2 py-1"
              aria-label={`Quantity for ${item.name}`}
            />
            <button
              onClick={() => remove(item.slug)}
              className="text-sm text-rust-dark hover:text-rust-dark"
            >
              Remove
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
