import Link from "next/link";
import SmartImage from "./SmartImage";
import { site } from "@/data/site";

/**
 * Hero background photo. Drop a file at /public/images/hero/hero.jpg and set
 * this to "/images/hero/hero.jpg" to activate it. Left empty by default so a
 * branded placeholder shows instead of a broken image.
 */
const HERO_IMAGE = ""; // e.g. "/images/hero/hero.jpg"

/**
 * Homepage hero. Large background photo (drop one at
 * /public/images/hero/hero.jpg), dark overlay, big western headline, and the
 * primary calls to action.
 */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-cream">
      {/* Background image (or branded placeholder until you add one) */}
      <div className="absolute inset-0 -z-10">
        <SmartImage
          src={HERO_IMAGE}
          alt="Show livestock in a premium ranch setting"
          className=""
          sizes="100vw"
          priority
          label="Add hero photo → /public/images/hero/hero.jpg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />
      </div>

      <div className="container-site py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <p className="eyebrow text-rust-light">
            Feed · Show · Supply · Ranch · {site.serviceArea}
          </p>
          <h1 className="heading mt-4 text-5xl sm:text-6xl lg:text-7xl leading-[0.95]">
            Feed. Supply.
            <br />
            <span className="text-rust-light">Show. Win.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cream/85 leading-relaxed">
            {site.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/feed" className="btn-primary">
              Shop Feed
            </Link>
            <Link href="/show-feed" className="btn-ghost-light">
              Shop Show Feed
            </Link>
            <Link href="/show-supplies" className="btn-ghost-light">
              View Supplies
            </Link>
            <Link href="/oil-pipe-fencing" className="btn-ghost-light">
              Shop Pipe &amp; Fencing
            </Link>
            <Link href="/winners" className="btn-ghost-light">
              See Our Winners
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
