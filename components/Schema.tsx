import { site } from "@/data/site";
import type { Product } from "@/data/types";

/**
 * JSON-LD structured data. Rendered as <script type="application/ld+json">.
 * - LocalBusinessSchema: in the root layout (site-wide).
 * - ProductSchema: on each product detail page.
 */

export function LocalBusinessSchema() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.contact.phone,
    email: site.contact.email,
    areaServed: [site.serviceArea, ...site.serviceCities].map((name) => ({
      "@type": "Place",
      name,
    })),
    slogan: site.tagline,
  };

  // Only include a postal address if one has been published in site.ts
  if (site.contact.address) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: site.contact.address,
      addressRegion: site.contact.region,
      postalCode: site.contact.postalCode,
      addressCountry: site.contact.country,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProductSchema({ product }: { product: Product }) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.productName,
    description: product.shortDescription || product.description,
    category: product.category,
    sku: product.sku,
  };

  if (product.brand) {
    data.brand = { "@type": "Brand", name: product.brand };
  }
  if (product.images.length > 0) {
    data.image = product.images.map((src) => `${site.url}${src}`);
  }

  // Only advertise an offer/price when a real price is present.
  if (product.price && product.price.trim() !== "") {
    data.offers = {
      "@type": "Offer",
      price: product.price.replace(/[^0-9.]/g, ""),
      priceCurrency: "USD",
      availability:
        product.availability === "out-of-stock"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      seller: { "@type": "Organization", name: site.name },
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
