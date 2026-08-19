"use client";

import { flags } from "@/lib/flags";
import type { Product } from "@/data/types";

/**
 * FUTURE FEATURE — hidden while flags.pickupOrdering is false.
 * When enabled this becomes an "Add to Pickup Order" button. It renders
 * nothing today so incomplete ordering is never shown to customers.
 *
 * To activate: set flags.pickupOrdering = true and wrap the app in
 * <PickupOrderProvider>, then swap the disabled button for the hook version
 * shown in the comment below.
 */
export default function PickupOrderButton({ product }: { product: Product }) {
  if (!flags.pickupOrdering) return null;

  // Enabled version (uncomment after wiring PickupOrderProvider):
  //   const { add } = usePickupOrder();
  //   return (
  //     <button className="btn-primary w-full" onClick={() => add({
  //       slug: product.slug, name: product.productName, price: product.price,
  //     })}>Add to Pickup Order</button>
  //   );

  return (
    <button type="button" className="btn-primary w-full" disabled>
      Add to Pickup Order
    </button>
  );
}
