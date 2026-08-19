import type { Metadata } from "next";
// Self-hosted fonts (via @fontsource) — no external Google Fonts request at
// runtime. To change a typeface, swap these imports and update the
// fontFamily tokens in tailwind.config.ts + the CSS variables in globals.css.
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/600.css";
import "@fontsource/oswald/700.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/600.css";
import "@fontsource/source-sans-3/700.css";
import "./globals.css";
import { site } from "@/data/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LocalBusinessSchema } from "@/components/Schema";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Show Feed & Livestock Supply — ${site.serviceArea}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "show feed Central Oregon",
    "livestock feed Central Oregon",
    "show lamb feed Central Oregon",
    "show cattle feed Central Oregon",
    "show goat feed Central Oregon",
    "show pig feed Central Oregon",
    "livestock supplements Central Oregon",
    "show livestock supplies Central Oregon",
    "oil pipe Central Oregon",
    "ranch fencing pipe Central Oregon",
    "livestock supplies Redmond Oregon",
    "livestock supplies Bend Oregon",
    "livestock supplies Sisters Oregon",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <LocalBusinessSchema />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
