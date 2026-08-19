import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CategoryFilter from "@/components/CategoryFilter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getProductsByType } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Livestock Supplements — Growth, Muscle, Bloom & Electrolytes",
  description: `Show and performance supplements in ${site.serviceArea}: growth, muscle, bloom, finish, condition, digestive support, hydration, electrolytes, and show-day products from ${site.name}.`,
  alternates: { canonical: "/supplements" },
  keywords: [
    "livestock supplements Central Oregon",
    "show supplements Central Oregon",
    "performance supplements Central Oregon",
  ],
};

export default function SupplementsPage() {
  const items = getProductsByType("supplement");

  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Supplements" }]}
      />

      <div className="mt-6 mb-10">
        <PageHeader
          eyebrow="Dial in the details"
          title="Supplements"
          lead="Show, performance, and conditioning supplements. Filter by purpose to find growth, muscle, bloom, finish, digestive support, hydration, electrolytes, and show-day products. Looking for a specific animal? Use the species filter on the Products page."
        />
      </div>

      <CategoryFilter products={items} />
    </div>
  );
}
