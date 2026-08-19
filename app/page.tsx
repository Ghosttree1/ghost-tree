import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ProductGrid from "@/components/ProductGrid";
import SpeciesGrid from "@/components/SpeciesGrid";
import WinnerCard from "@/components/WinnerCard";
import { enabledSpecies } from "@/data/species";
import {
  getFeaturedProducts,
  getProductsByType,
} from "@/data/products";
import { getFeaturedWinners, winners } from "@/data/winners";
import { site } from "@/data/site";

export default function HomePage() {
  const speciesList = enabledSpecies();
  const featured = getFeaturedProducts();
  const feed = getProductsByType("feed").slice(0, 3);
  const showFeed = getProductsByType("show-feed").slice(0, 3);
  const supplements = getProductsByType("supplement").slice(0, 3);
  const supplies = getProductsByType("show-supply").slice(0, 3);
  const winnerPreview = (getFeaturedWinners().length
    ? getFeaturedWinners()
    : winners
  ).slice(0, 3);

  return (
    <>
      <Hero />

      {/* Shop by species -------------------------------------------------- */}
      <section className="container-site py-14 lg:py-20">
        <SectionHeading
          eyebrow="Feed for every animal"
          title="Shop by species"
          href="/feed"
          linkLabel="All feed"
        />
        <SpeciesGrid species={speciesList} />
      </section>

      {/* Featured feed ---------------------------------------------------- */}
      <section className="bg-cream-200/60 py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="For the barn & flock"
            title="Featured feed"
            href="/feed"
          />
          <ProductGrid products={feed} />
        </div>
      </section>

      {/* Show feed -------------------------------------------------------- */}
      <section className="container-site py-14 lg:py-20">
        <SectionHeading
          eyebrow="Built for the ring"
          title="Show feed"
          href="/show-feed"
        />
        <ProductGrid products={showFeed} />
      </section>

      {/* Supplements ------------------------------------------------------ */}
      <section className="bg-cream-200/60 py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Dial it in"
            title="Supplements"
            href="/supplements"
          />
          <ProductGrid products={supplements} />
        </div>
      </section>

      {/* Why Ghost Tree --------------------------------------------------- */}
      <section className="bg-charcoal text-cream py-16 lg:py-24">
        <div className="container-site">
          <p className="eyebrow text-rust-light">Why Ghost Tree</p>
          <h2 className="heading mt-2 text-3xl sm:text-4xl max-w-2xl">
            One local stop for feed, show, and ranch.
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "We live it",
                body: "Run by people actively raising, feeding, fitting, and showing livestock — not a generic farm store.",
              },
              {
                title: "Straightforward info",
                body: "Clear product details, ingredients, and guaranteed analysis so you can make good decisions.",
              },
              {
                title: "Local & available",
                body: `Feed, supplements, show supplies, and ranch materials serving ${site.serviceArea}.`,
              },
            ].map((f) => (
              <div key={f.title}>
                <h3 className="heading text-xl text-rust-light">{f.title}</h3>
                <p className="mt-2 text-cream/80 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
          <Link href="/about" className="btn-ghost-light mt-10">
            Our Story
          </Link>
        </div>
      </section>

      {/* Show supplies ---------------------------------------------------- */}
      <section className="container-site py-14 lg:py-20">
        <SectionHeading
          eyebrow="Show-day ready"
          title="Show supplies"
          href="/show-supplies"
        />
        <ProductGrid products={supplies} />
      </section>

      {/* Oil pipe & fencing band ------------------------------------------ */}
      <section className="bg-cream-200/60 py-14 lg:py-20">
        <div className="container-site grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Ranch & fencing</p>
            <h2 className="heading mt-2 text-3xl sm:text-4xl text-charcoal">
              Oil Pipe, Stem Pipe &amp; Fencing
            </h2>
            <p className="mt-4 text-charcoal-700 leading-relaxed">
              2 3/8&quot; and 2 7/8&quot; oil pipe, 1&quot; stem pipe, and
              fencing clips &amp; accessories for corrals, pens, gates, and ranch
              projects. Pipe is local pickup — contact us for current inventory.
            </p>
            <Link href="/oil-pipe-fencing" className="btn-secondary mt-6">
              View Oil Pipe &amp; Fencing
            </Link>
          </div>
          <div className="rounded-lg bg-charcoal p-8 text-cream">
            <ul className="grid grid-cols-2 gap-4 text-sm">
              {[
                "Livestock fencing",
                "Cattle corrals",
                "Sheep & goat pens",
                "Horse fencing",
                "Gate posts & braces",
                "Ranch construction",
              ].map((u) => (
                <li key={u} className="flex items-center gap-2">
                  <span className="text-rust-light">&#10003;</span>
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Winners preview -------------------------------------------------- */}
      <section className="container-site py-14 lg:py-20">
        <SectionHeading
          eyebrow="Our community"
          title="Ghost Tree Winners"
          href="/winners"
          linkLabel="See all winners"
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {winnerPreview.map((w) => (
            <WinnerCard key={w.id} winner={w} />
          ))}
        </div>
      </section>

      {/* Featured products ------------------------------------------------ */}
      {featured.length > 0 && (
        <section className="bg-cream-200/60 py-14 lg:py-20">
          <div className="container-site">
            <SectionHeading eyebrow="Fresh picks" title="Featured products" />
            <ProductGrid products={featured} />
          </div>
        </section>
      )}

      {/* Contact / pickup ------------------------------------------------- */}
      <section className="bg-rust text-charcoal py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="heading text-3xl sm:text-4xl">
              Need something? Let&apos;s talk.
            </h2>
            <p className="mt-2 text-charcoal/80 max-w-xl">
              Pickup only for now — reach out to check availability and arrange a
              time. Serving {site.serviceArea}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn bg-charcoal text-cream hover:bg-charcoal-700">
              Contact Us
            </Link>
            <a href={site.contact.phoneHref} className="btn border border-charcoal/40 bg-transparent text-charcoal hover:bg-charcoal hover:text-cream">
              {site.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
