"use client";

/**
 * ============================================================================
 *  PICKUP ORDER — CART CONTEXT  (FUTURE FEATURE, currently hidden)
 * ============================================================================
 *  A minimal in-memory cart for a future "Order for Pickup" system. It is
 *  fully client-side and does NOT submit anywhere yet. When you're ready to
 *  go live:
 *    1. Set flags.pickupOrdering = true in lib/flags.ts
 *    2. Wrap the app in <PickupOrderProvider> (in app/layout.tsx)
 *    3. Implement submitPickupOrder() to POST to an API route / email service
 *
 *  Nothing here is shown to customers while the flag is false.
 * ============================================================================
 */

import { createContext, useContext, useMemo, useState } from "react";

export interface PickupItem {
  slug: string;
  name: string;
  price?: string;
  quantity: number;
}

export interface PickupCustomer {
  name: string;
  phone: string;
  email: string;
  pickupDay: string;
  notes: string;
}

interface PickupOrderState {
  items: PickupItem[];
  add: (item: Omit<PickupItem, "quantity">, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  count: number;
}

const PickupOrderContext = createContext<PickupOrderState | null>(null);

export function PickupOrderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<PickupItem[]>([]);

  const value = useMemo<PickupOrderState>(() => {
    const add: PickupOrderState["add"] = (item, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.slug === item.slug);
        if (existing) {
          return prev.map((i) =>
            i.slug === item.slug
              ? { ...i, quantity: i.quantity + quantity }
              : i,
          );
        }
        return [...prev, { ...item, quantity }];
      });
    };

    const setQuantity: PickupOrderState["setQuantity"] = (slug, quantity) => {
      setItems((prev) =>
        quantity <= 0
          ? prev.filter((i) => i.slug !== slug)
          : prev.map((i) => (i.slug === slug ? { ...i, quantity } : i)),
      );
    };

    const remove: PickupOrderState["remove"] = (slug) =>
      setItems((prev) => prev.filter((i) => i.slug !== slug));

    const clear = () => setItems([]);

    const count = items.reduce((sum, i) => sum + i.quantity, 0);

    return { items, add, setQuantity, remove, clear, count };
  }, [items]);

  return (
    <PickupOrderContext.Provider value={value}>
      {children}
    </PickupOrderContext.Provider>
  );
}

export function usePickupOrder() {
  const ctx = useContext(PickupOrderContext);
  if (!ctx) {
    throw new Error(
      "usePickupOrder must be used within <PickupOrderProvider>. " +
        "This feature is currently disabled (see lib/flags.ts).",
    );
  }
  return ctx;
}

/**
 * STUB: replace with a real submission (API route -> email to the business).
 * Kept here so the whole flow is documented in one place.
 */
export async function submitPickupOrder(
  _customer: PickupCustomer,
  _items: PickupItem[],
): Promise<{ ok: boolean; message: string }> {
  // Example future implementation:
  //   const res = await fetch("/api/pickup-order", {
  //     method: "POST",
  //     body: JSON.stringify({ customer: _customer, items: _items }),
  //   });
  //   return res.json();
  return {
    ok: false,
    message: "Pickup ordering is not enabled yet.",
  };
}
