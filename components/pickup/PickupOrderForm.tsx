"use client";

/**
 * FUTURE FEATURE — Pickup Order form (name, phone, email, pickup day, notes).
 * Not rendered anywhere yet; provided so the future "Order for Pickup" flow
 * can be wired in without new scaffolding. Enable via lib/flags.ts and submit
 * through submitPickupOrder() in PickupOrderContext.tsx (which emails the
 * request to the business, like the contact form).
 */
import { useState } from "react";
import {
  usePickupOrder,
  submitPickupOrder,
  type PickupCustomer,
} from "./PickupOrderContext";

const EMPTY: PickupCustomer = {
  name: "",
  phone: "",
  email: "",
  pickupDay: "",
  notes: "",
};

export default function PickupOrderForm() {
  const { items, clear } = usePickupOrder();
  const [customer, setCustomer] = useState<PickupCustomer>(EMPTY);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="rounded-md border border-sage/30 bg-sage/10 p-6">
        <h3 className="heading text-lg text-sage-dark">
          Pickup request received
        </h3>
        <p className="mt-2 text-charcoal-700">
          This is a pickup request. Your order is not final until Ghost Tree
          Livestock Supply confirms product availability and pickup details.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-md border border-charcoal/20 bg-white px-4 py-3 text-charcoal";

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        await submitPickupOrder(customer, items);
        clear();
        setDone(true);
      }}
    >
      <input
        className={field}
        placeholder="Name"
        required
        value={customer.name}
        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
      />
      <input
        className={field}
        placeholder="Phone"
        value={customer.phone}
        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
      />
      <input
        className={field}
        type="email"
        placeholder="Email"
        required
        value={customer.email}
        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
      />
      <input
        className={field}
        placeholder="Preferred pickup day"
        value={customer.pickupDay}
        onChange={(e) => setCustomer({ ...customer, pickupDay: e.target.value })}
      />
      <textarea
        className={field}
        placeholder="Notes"
        rows={3}
        value={customer.notes}
        onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
      />
      <button type="submit" className="btn-primary w-full">
        Submit Pickup Request
      </button>
    </form>
  );
}
