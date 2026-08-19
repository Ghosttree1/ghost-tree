import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { ProductSchema } from "@/components/Schema";
import { products, getProductBySlug } from "@/data/products";
import { productTypeLabels } from "@/data/categories";
import { site } from "@/data/site";

interface Params {
  params: { slug: string };
}

/** Pre-render every product page at build time. */
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product not found" };

  const categoryName = productTypeLabels[product.category];

  return {
    title: `${product.productName}${product.brand ? ` — ${product.brand}` : ""}`,
    description:
      product.shortDescription ||
      `${product.productName} available from ${site.name} in ${site.serviceArea}.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.productName} | ${site.name}`,
      description: product.shortDescription,
      type: "website",
      images:
        product.images.length > 0
          ? product.images.map((src) => ({ url: src }))
          : undefined,
    },
    keywords: [
      product.productName,
      product.brand,
      categoryName,
      `${categoryName} ${site.serviceArea}`,
    ].filter(Boolean),
  };
}

export default function ProductPage({ params }: Params) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <>
      <ProductSchema product={product} />
      <ProductDetail product={product} />
    </>
  );
}
