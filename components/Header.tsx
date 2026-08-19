import Link from "next/link";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { DesktopNav } from "./DesktopNav";
import { primaryAction } from "@/lib/nav";

/**
 * Sticky site header. Dark charcoal bar, brand on the left, desktop nav in the
 * middle, prominent action button + mobile menu on the right.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-charcoal text-cream border-b border-cream/10">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Logo variant="light" />

        <DesktopNav />

        <div className="flex items-center gap-2">
          <Link
            href={primaryAction.href}
            className="hidden sm:inline-flex btn-primary !py-2.5 !px-5"
          >
            {primaryAction.label}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
