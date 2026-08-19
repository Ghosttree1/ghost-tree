"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { mainNav, primaryAction } from "@/lib/nav";
import { site } from "@/data/site";

/**
 * Slide-down mobile navigation. Client component (needs state + pathname).
 * Locks body scroll while open and closes on route change.
 */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close when the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-cream hover:bg-charcoal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rust"
      >
        <span className="sr-only">Menu</span>
        {open ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[var(--header-h,64px)] bottom-0 z-40 bg-charcoal text-cream overflow-y-auto"
        >
          <nav className="container-site py-6" aria-label="Mobile">
            <ul className="flex flex-col divide-y divide-cream/10">
              {mainNav.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center justify-between py-4 font-display uppercase tracking-wide text-lg ${
                        active ? "text-rust-light" : "text-cream"
                      }`}
                    >
                      {item.label}
                      <span aria-hidden="true" className="text-cream/40">
                        &rsaquo;
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link href={primaryAction.href} className="btn-primary mt-6 w-full">
              {primaryAction.label}
            </Link>

            <div className="mt-8 text-sm text-cream/70">
              <a href={site.contact.phoneHref} className="block py-1 hover:text-cream">
                {site.contact.phone}
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className="block py-1 hover:text-cream"
              >
                {site.contact.email}
              </a>
              <p className="mt-2">Serving {site.serviceArea}</p>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
