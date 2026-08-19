import Image from "next/image";

/**
 * Renders a next/image when a real `src` is provided, otherwise a branded
 * placeholder box. This lets the whole site work before any photos are added —
 * drop files into /public/images and set the paths in the data files.
 */
export default function SmartImage({
  src,
  alt,
  className = "",
  sizes,
  priority = false,
  label = "Photo coming soon",
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: string;
}) {
  const hasImage = typeof src === "string" && src.trim() !== "";

  if (!hasImage) {
    return (
      <div
        role="img"
        aria-label={`${alt} — ${label}`}
        className={`relative flex items-center justify-center bg-gradient-to-br from-tan/30 via-cream-200 to-tan/20 ${className}`}
      >
        <div className="flex flex-col items-center gap-2 text-charcoal/40 p-4 text-center">
          <svg width="40" height="46" viewBox="0 0 34 40" fill="none" aria-hidden="true">
            <path
              d="M17 39V16M17 16l-6-6M17 16l7-7M17 22l-8-7M17 24l9-8M17 11l-4-5M17 11l5-6"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="17" cy="6" r="3" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span className="font-display uppercase tracking-widest text-[10px]">
            {label}
          </span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src as string}
      alt={alt}
      fill
      sizes={sizes ?? "(max-width: 768px) 100vw, 33vw"}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
