import Link from "next/link";
import { site } from "@/data/site";

/**
 * Ghost Tree wordmark + bare-tree mark (inline SVG, no image file needed).
 * Swap the SVG for a real logo file later if you have one.
 */
export default function Logo({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const textColor = variant === "light" ? "text-cream" : "text-charcoal";
  const subColor = variant === "light" ? "text-cream/70" : "text-charcoal-600";
  const strokeColor = variant === "light" ? "#f6f1e7" : "#1c1a17";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label={`${site.name} — home`}
    >
      <svg
        width="34"
        height="40"
        viewBox="0 0 34 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* bare "ghost tree" silhouette */}
        <path
          d="M17 39V16M17 16l-6-6M17 16l7-7M17 22l-8-7M17 24l9-8M17 11l-4-5M17 11l5-6"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="6" r="3" stroke={strokeColor} strokeWidth="1.6" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display uppercase tracking-wide text-lg sm:text-xl ${textColor}`}
        >
          Ghost Tree
        </span>
        <span
          className={`font-display uppercase tracking-[0.22em] text-[10px] sm:text-xs ${subColor}`}
        >
          Livestock Supply
        </span>
      </span>
    </Link>
  );
}
