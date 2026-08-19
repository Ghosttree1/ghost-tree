import Link from "next/link";
import type { Product } from "@/data/types";
import { productTypeLabels } from "@/data/categories";
import { speciesName } from "@/data/species";
import { getRelatedProducts } from "@/data/products";
import { formatProductPrice } from "@/lib/labels";
import SmartImage from "./SmartImage";
import AvailabilityBadge from "./AvailabilityBadge";
import IngredientTable from "./IngredientTable";
import GuaranteedAnalysisTable from "./GuaranteedAnalysisTable";
import Breadcrumbs from "./Breadcrumbs";
import ProductGrid from "./ProductGrid";
import PickupOrderButton from "./pickup/PickupOrderButton";

function InfoRow({ label, value }: { label: string; value?: string }) {
  if (!value || value.trim() === "") return null;
  return (
    <div className="flex justify-between gap-4 py-2 border-b border-charcoal/10 last:border-0">
      <dt className="text-sm text-charcoal-600">{label}</dt>
      <dd className="text-sm font-semibold text-charcoal text-right">{value}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="heading text-xl text-charcoal border-b border-charcoal/10 pb-2">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const isPipe = (p: Product) =>
  p.category === "oil-pipe" || p.category === "stem-pipe";

export default function ProductDetail({ product }: { product: Product }) {
  const related = getRelatedProducts(product);
  const [primary, ...rest] = product.images;
  const speciesText = product.species.map((s) => speciesName(s)).join(", ");
  const categoryName = productTypeLabels[product.category];

  return (
    <div className="container-site py-8 lg:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: categoryName },
          { label: product.productName },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* Images */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-white shadow-card">
            <SmartImage
              src={primary}
              alt={product.productName}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {rest.length > 0 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {rest.slice(0, 4).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-md bg-white shadow-card"
                >
                  <SmartImage
                    src={img}
                    alt={`${product.productName} view ${i + 2}`}
                    sizes="25vw"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div>
          <p className="eyebrow">{categoryName}</p>
          <h1 className="heading mt-2 text-3xl sm:text-4xl text-charcoal">
            {product.productName}
          </h1>
          <p className="mt-2 text-charcoal-600">
            {product.brand ? product.brand : "Ghost Tree Livestock Supply"}
          </p>

          <div className="mt-4 flex items-center gap-4">
            <span className="font-display text-2xl text-charcoal">
              {formatProductPrice(product)}
            </span>
            <AvailabilityBadge status={product.availability} />
          </div>

          <p className="mt-4 text-lg text-charcoal-700 leading-relaxed">
            {product.shortDescription}
          </p>

          <dl className="mt-6 rounded-md border border-charcoal/10 bg-white p-4">
            <InfoRow label="Brand" value={product.brand} />
            <InfoRow label="Category" value={categoryName} />
            <InfoRow label="Species" value={speciesText} />
            <InfoRow label="Size" value={product.size} />
            {/* Pipe specs */}
            <InfoRow label="Diameter" value={product.pipeDiameter} />
            <InfoRow label="Pipe Type" value={product.pipeType} />
            <InfoRow label="Length" value={product.length} />
            <InfoRow label="Wall Thickness" value={product.wallThickness} />
            <InfoRow label="Weight" value={product.weight} />
            <InfoRow label="Condition" value={product.condition} />
            <InfoRow label="Quantity Available" value={product.quantityAvailable} />
            <InfoRow label="SKU" value={product.sku} />
          </dl>

          {product.localPickupOnly && (
            <p className="mt-4 rounded-md border border-rust/30 bg-rust/5 px-4 py-3 text-sm text-rust-dark">
              <strong>Local pickup only.</strong> Contact us to confirm
              availability and arrange pickup.
            </p>
          )}

          {/* Ordering: hidden until pickup ordering is enabled. */}
          <div className="mt-6 space-y-3">
            <PickupOrderButton product={product} />
            <Link href="/contact" className="btn-outline w-full">
              Ask about this product
            </Link>
            <p className="text-xs text-charcoal-600 text-center">
              Online ordering is coming soon. For now, contact us to check
              availability and arrange pickup.
            </p>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {product.description && (
            <Block title="Product Description">
              <p className="text-charcoal-700 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </Block>
          )}

          {product.intendedUse && (
            <Block title="Intended Use">
              <p className="text-charcoal-700 leading-relaxed">
                {product.intendedUse}
              </p>
            </Block>
          )}

          {product.feedingDirections && (
            <Block title="Feeding Directions">
              <p className="text-charcoal-700 leading-relaxed whitespace-pre-line">
                {product.feedingDirections}
              </p>
            </Block>
          )}
        </div>

        {/* Ingredients + Guaranteed Analysis — only for feed/supplements */}
        <aside className="space-y-8">
          {!isPipe(product) && product.category !== "fencing-accessory" && (
            <>
              <div>
                <h2 className="heading text-xl text-charcoal border-b border-charcoal/10 pb-2">
                  Guaranteed Analysis
                </h2>
                <div className="mt-4">
                  <GuaranteedAnalysisTable rows={product.guaranteedAnalysis} />
                </div>
              </div>

              <div>
                <h2 className="heading text-xl text-charcoal border-b border-charcoal/10 pb-2">
                  Ingredients
                </h2>
                <div className="mt-4">
                  <IngredientTable ingredients={product.ingredients} />
                </div>
              </div>
            </>
          )}

          {product.manufacturerInfo && (
            <div>
              <h2 className="heading text-xl text-charcoal border-b border-charcoal/10 pb-2">
                Manufacturer
              </h2>
              <p className="mt-4 text-sm text-charcoal-700">
                {product.manufacturerInfo}
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="heading text-2xl text-charcoal mb-6">
            Related Products
          </h2>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
}
