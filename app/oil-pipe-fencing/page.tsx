import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import PipeProductCard from "@/components/PipeProductCard";
import ProductGrid from "@/components/ProductGrid";
import {
  getOilPipe,
  getStemPipe,
  getFencingAccessories,
} from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: 'Oil Pipe & Fencing — 2 3/8", 2 7/8" Oil Pipe & 1" Stem Pipe',
  description: `Oil pipe (2 3/8", 2 7/8"), stem pipe (1"), and fencing clips & accessories in ${site.serviceArea} for corrals, pens, gates, and fencing. Local pickup from ${site.name}.`,
  alternates: { canonical: "/oil-pipe-fencing" },
  keywords: [
    "oil pipe Central Oregon",
    '2 3/8 oil pipe Central Oregon',
    '2 7/8 oil pipe Central Oregon',
    "stem pipe Central Oregon",
    "ranch fencing pipe Central Oregon",
  ],
};

const COMMON_USES = [
  "Livestock fencing",
  "Sheep pens",
  "Goat pens",
  "Cattle corrals",
  "Horse fencing",
  "Gate posts",
  "Fence braces",
  "Alleyways",
  "Working pens",
  "Ranch gates",
  "Perimeter fencing",
  "Ranch construction",
];

function PipeSection({
  id,
  title,
  subtitle,
  items,
}: {
  id: string;
  title: string;
  subtitle?: string;
  items: ReturnType<typeof getOilPipe>;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-6">
        <h2 className="heading text-2xl sm:text-3xl text-charcoal">{title}</h2>
        {subtitle && <p className="mt-1 text-charcoal-600">{subtitle}</p>}
      </div>
      {items.length === 0 ? (
        <div className="rounded-md border border-dashed border-charcoal/20 bg-white/50 p-8 text-center text-charcoal-600">
          Inventory coming soon — contact us for current availability.
        </div>
      ) : (
        <div className="space-y-6">
          {items.map((p) => (
            <PipeProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function OilPipePage() {
  const oilPipe = getOilPipe();
  const stemPipe = getStemPipe();
  const accessories = getFencingAccessories();

  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Oil Pipe & Fencing" }]}
      />

      <div className="mt-6">
        <PageHeader
          eyebrow="Ranch & fencing supply"
          title="Oil Pipe, Stem Pipe & Fencing"
          lead="Heavy-duty pipe and fencing materials for livestock fencing, corrals, pens, gates, and ranch construction. Additional sizes and products are added as inventory expands."
        />
      </div>

      {/* Pickup notice */}
      <div className="mt-8 rounded-md border border-rust/30 bg-rust/5 p-4 text-sm text-rust-dark">
        <strong>Pipe is local pickup only</strong> unless other arrangements are
        made — we do not calculate shipping on pipe. Smaller clips and
        accessories may be shippable; pickup status is noted per product.{" "}
        <Link href="/contact" className="underline font-semibold">
          Contact us
        </Link>{" "}
        for current inventory and pricing.
      </div>

      {/* Quick nav */}
      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Pipe sections">
        {[
          { href: "#oil-pipe", label: "Oil Pipe" },
          { href: "#stem-pipe", label: "Stem Pipe" },
          { href: "#clips-accessories", label: "Clips & Accessories" },
        ].map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="rounded-full border border-charcoal/15 bg-white px-4 py-1.5 text-sm font-display uppercase tracking-wide text-charcoal-700 hover:border-rust/50"
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-16">
        <PipeSection
          id="oil-pipe"
          title="Oil Pipe"
          subtitle='2 3/8" and 2 7/8" — heavy-duty pipe for corrals, pens, and fencing.'
          items={oilPipe}
        />
        <PipeSection
          id="stem-pipe"
          title="Stem Pipe"
          subtitle='1" — lighter pipe for braces, top rails, and panels.'
          items={stemPipe}
        />

        {/* Clips & Accessories (uses standard product cards) */}
        <section id="clips-accessories" className="scroll-mt-24">
          <div className="mb-6">
            <h2 className="heading text-2xl sm:text-3xl text-charcoal">
              Clips &amp; Accessories
            </h2>
            <p className="mt-1 text-charcoal-600">
              Pipe clips, fence clips, gate hardware, and fencing accessories.
              Add more items any time in the product data.
            </p>
          </div>
          <ProductGrid
            products={accessories}
            emptyMessage="Clips & accessories coming soon — contact us for availability."
          />
        </section>
      </div>

      {/* Common uses */}
      <div className="mt-16">
        <h2 className="heading text-2xl text-charcoal mb-6">Common uses</h2>
        <ul className="flex flex-wrap gap-2">
          {COMMON_USES.map((u) => (
            <li
              key={u}
              className="rounded-full border border-charcoal/15 bg-white px-3 py-1 text-sm text-charcoal-700"
            >
              {u}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
