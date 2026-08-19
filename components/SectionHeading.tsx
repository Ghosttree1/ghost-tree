import Link from "next/link";

/** Section heading with an optional "view all" link, used on landing pages. */
export default function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel = "View all",
}: {
  eyebrow?: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="heading mt-1 text-2xl sm:text-3xl text-charcoal">
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="shrink-0 font-display uppercase tracking-wide text-sm text-rust-dark hover:text-rust-dark"
        >
          {linkLabel} &rarr;
        </Link>
      )}
    </div>
  );
}
