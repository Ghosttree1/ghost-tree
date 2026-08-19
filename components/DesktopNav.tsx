"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/nav";

/** Desktop horizontal nav with active-link highlighting. */
export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav
      className="hidden xl:flex items-center gap-1"
      aria-label="Primary"
    >
      {mainNav.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`px-2.5 py-2 font-display uppercase tracking-wide text-sm transition-colors ${
              active
                ? "text-rust-light"
                : "text-cream/85 hover:text-cream"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
