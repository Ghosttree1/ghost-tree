import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-charcoal-600">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {item.href && !last ? (
                <Link href={item.href} className="hover:text-rust-dark">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-charcoal">
                  {item.label}
                </span>
              )}
              {!last && <span className="text-charcoal/30">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
