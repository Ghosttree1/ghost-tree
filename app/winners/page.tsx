import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import WinnerGallery from "@/components/WinnerGallery";
import { winners } from "@/data/winners";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Ghost Tree Winners — Show Results",
  description: `Animals and exhibitors associated with ${site.name} products in ${site.serviceArea}. Filter winners by species and year — sheep, goats, swine, beef, poultry, rabbits, and more.`,
  alternates: { canonical: "/winners" },
};

export default function WinnersPage() {
  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Winners" }]} />

      <div className="mt-6 mb-10">
        <PageHeader
          eyebrow="Our community"
          title="Ghost Tree Winners"
          lead="Animals and exhibitors associated with Ghost Tree Livestock Supply products. Filter by species or year."
        />
      </div>

      <WinnerGallery winners={winners} />

      <p className="mt-14 rounded-md border border-charcoal/10 bg-white p-5 text-sm text-charcoal-600">
        These photos celebrate animals and exhibitors associated with Ghost Tree
        Livestock Supply products. We do not guarantee show results. Got a win
        to share?{" "}
        <a href={`mailto:${site.contact.email}`} className="text-rust-dark underline">
          Send us your photo and details
        </a>
        .
      </p>
    </div>
  );
}
