import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { products } from "@/data/products";

/**
 * Auto-generated sitemap. New products (and any static pages you add to the
 * `staticPaths` list) are included automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");

  const staticPaths = [
    "",
    "/products",
    "/feed",
    "/show-feed",
    "/supplements",
    "/show-supplies",
    "/oil-pipe-fencing",
    "/winners",
    "/about",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticEntries, ...productEntries];
}
