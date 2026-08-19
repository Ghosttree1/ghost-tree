import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/data/site";
import { mainNav } from "@/lib/nav";

export default function Footer() {
  const year = 2026; // Update as needed, or wire to build date.

  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="container-site py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo variant="light" />
          <p className="mt-4 max-w-sm text-sm text-cream/70">
            {site.description}
          </p>
          <p className="mt-4 heading text-rust-light text-sm">
            {site.tagline}
          </p>
        </div>

        <div>
          <h2 className="heading text-cream text-sm mb-3">Explore</h2>
          <ul className="space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-cream transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="heading text-cream text-sm mb-3">Contact &amp; Pickup</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={site.contact.phoneHref} className="hover:text-cream">
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="hover:text-cream"
              >
                {site.contact.email}
              </a>
            </li>
            <li>Serving {site.serviceArea}</li>
            <li className="text-cream/60">Pickup only — no shipping at this time</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/60">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p>
            Placeholder contact details — update in{" "}
            <code className="text-cream/80">data/site.ts</code>.
          </p>
        </div>
      </div>
    </footer>
  );
}
