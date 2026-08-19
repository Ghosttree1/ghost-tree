/**
 * ============================================================================
 *  FEATURE FLAGS
 * ============================================================================
 *  Central switches for functionality that is built but intentionally not yet
 *  exposed to customers.
 *
 *  ORDER FOR PICKUP
 *  ----------------
 *  The pickup-order system is architected and its components exist
 *  (components/pickup/*), but it is HIDDEN until you're ready. When you set
 *  `pickupOrdering` to true:
 *    - "Add to Pickup Order" buttons appear on product pages
 *    - the /order page and cart become reachable
 *    - the header "View Products" button can be switched to "Order for Pickup"
 *      in lib/nav.ts
 *  Leave it false to keep ordering completely hidden.
 * ============================================================================
 */
export const flags = {
  pickupOrdering: false,
} as const;
