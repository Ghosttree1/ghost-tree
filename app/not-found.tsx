import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="heading mt-2 text-4xl text-charcoal">Trail ends here</h1>
      <p className="mt-4 text-charcoal-600">
        We couldn&apos;t find that page. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Home
        </Link>
        <Link href="/products" className="btn-outline">
          View Products
        </Link>
      </div>
    </div>
  );
}
