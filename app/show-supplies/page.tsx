import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductGrid from "@/components/ProductGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getProductsByType } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Show Supplies — Grooming, Sprays, Adhesives, Brushes & Combs",
  description: `Show livestock supplies in ${site.serviceArea}: grooming products, brushes, combs, sprays, adhesives, show sticks, feed pans, and show-day equipment from ${site.name}.`,
  alternates: { canonical: "/show-supplies" },
  keywords: [
    "show livestock supplies Central Oregon",
    "livestock grooming supplies Central Oregon",
    "show supplies Redmond Oregon",
  ],
};

// Descriptive supply areas shown above the grid. Add more any time.
const areas = [
  { name: "Grooming", note: "Everyday grooming and fitting products." },
  { name: "Show-Day Preparation", note: "Sprays, adhesives, and finishing." },
  { name: "Brushes & Combs", note: "Fitting brushes, combs, and tools." },
  { name: "Sprays & Adhesives", note: "Hold, condition, and finish products." },
  { name: "Feed & Water Equipment", note: "Pans, buckets, and barn gear." },
  { name: "Show Sticks", note: "Show sticks and showmanship tools." },
];

const comingSoon = [
  { name: "Halters", note: "Show and lead halters — coming soon." },
  { name: "Grooming Equipment", note: "Blowers, clippers & more — coming soon." },
  { name: "Additional Show Equipment", note: "Expanding as inventory grows." },
];

export default function ShowSuppliesPage() {
  const items = getProductsByType("show-supply");

  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Show Supplies" }]}
      />

      <div className="mt-6 mb-10">
        <PageHeader
          eyebrow="Show-day ready"
          title="Show Supplies"
          lead="Grooming products, brushes, combs, sprays, adhesives, show sticks, feed pans, and show-day equipment — the gear that gets you ready for the ring."
        />
      </div>

      {/* Supply areas */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {areas.map((a) => (
          <div
            key={a.name}
            className="rounded-md border border-charcoal/10 bg-white p-4"
          >
            <h2 className="heading text-base text-charcoal">{a.name}</h2>
            <p className="mt-1 text-xs text-charcoal-600">{a.note}</p>
          </div>
        ))}
      </div>

      {/* Products */}
      <div className="mt-12">
        <h2 className="heading text-2xl text-charcoal mb-6">Available now</h2>
        <ProductGrid products={items} />
      </div>

      {/* Coming soon */}
      <div className="mt-14">
        <h2 className="heading text-2xl text-charcoal mb-6">Coming soon</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {comingSoon.map((c) => (
            <div
              key={c.name}
              className="rounded-md border border-dashed border-charcoal/25 bg-cream-200/50 p-6"
            >
              <span className="inline-block rounded-full bg-charcoal px-3 py-0.5 text-xs font-display uppercase tracking-wide text-cream">
                Coming Soon
              </span>
              <h3 className="heading mt-3 text-lg text-charcoal">{c.name}</h3>
              <p className="mt-1 text-sm text-charcoal-600">{c.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
