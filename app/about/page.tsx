import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Ghost Tree Livestock Supply",
  description: `${site.name} is a ranch-based feed, livestock, show supply, and fencing business serving ${site.serviceArea}, created by people who raise, feed, and show animals.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <div className="mt-6">
        <PageHeader eyebrow="Our story" title="About Ghost Tree Livestock Supply" />
      </div>

      <div className="mt-8 max-w-2xl space-y-6 text-lg leading-relaxed text-charcoal-700">
        <p>
          Ghost Tree Livestock Supply was created by people actively involved
          in livestock, ranching, feeding, and showing animals.
        </p>
        <p>
          We understand what it is like to need the right feed, supplement,
          pipe, or show product without having to drive all over Central Oregon
          looking for it.
        </p>
        <p>
          Our goal is to provide quality feed, livestock supplies, show
          products, supplements, and ranch materials — backed by straightforward
          information and local service — for show families, breeders, ranchers,
          4-H and FFA families, and everyday livestock, poultry, horse, rabbit,
          and pet owners across {site.serviceArea}.
        </p>
      </div>

      {/* Values */}
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {[
          {
            title: "Quality products",
            body: "Feed, supplements, show supplies, and ranch materials chosen for real animals and real projects.",
          },
          {
            title: "Straightforward info",
            body: "Clear details, ingredients, and guaranteed analysis so you can decide what's right for your animals.",
          },
          {
            title: "Local service",
            body: `A ${site.serviceArea} source for the things you need, without the extra driving.`,
          },
        ].map((v) => (
          <div
            key={v.title}
            className="rounded-md border border-charcoal/10 bg-white p-6"
          >
            <h2 className="heading text-lg text-rust-dark">{v.title}</h2>
            <p className="mt-2 text-charcoal-700">{v.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/products" className="btn-primary">
          View Products
        </Link>
        <Link href="/contact" className="btn-outline">
          Contact Us
        </Link>
      </div>
    </div>
  );
}
