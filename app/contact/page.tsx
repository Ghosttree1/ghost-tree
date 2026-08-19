import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Pickup",
  description: `Contact ${site.name} in ${site.serviceArea} for show feed, supplements, supplies, and oil pipe. Pickup information, hours, and a contact form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <div className="mt-6 mb-10">
        <PageHeader
          eyebrow="Get in touch"
          title="Contact & Pickup"
          lead={`Serving ${site.serviceArea}. Send a message and we'll get back to you to confirm availability and arrange pickup.`}
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-5">
        {/* Info column */}
        <aside className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="heading text-lg text-charcoal mb-3">Reach us</h2>
            <dl className="space-y-3 text-charcoal-700">
              <div>
                <dt className="text-sm text-charcoal-600">Business</dt>
                <dd className="font-semibold">{site.name}</dd>
              </div>
              <div>
                <dt className="text-sm text-charcoal-600">Service area</dt>
                <dd>{site.serviceArea}</dd>
              </div>
              <div>
                <dt className="text-sm text-charcoal-600">Phone</dt>
                <dd>
                  <a href={site.contact.phoneHref} className="text-rust-dark hover:underline">
                    {site.contact.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-charcoal-600">Email</dt>
                <dd>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-rust-dark hover:underline break-all"
                  >
                    {site.contact.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="heading text-lg text-charcoal mb-3">Hours</h2>
            <ul className="space-y-1 text-charcoal-700">
              {site.hours.days.map((d) => (
                <li key={d.day} className="flex justify-between gap-4">
                  <span>{d.day}</span>
                  <span className="text-charcoal-600">{d.time}</span>
                </li>
              ))}
            </ul>
            {site.hours.note && (
              <p className="mt-2 text-sm text-charcoal-600">{site.hours.note}</p>
            )}
          </div>

          <div>
            <h2 className="heading text-lg text-charcoal mb-3">Pickup</h2>
            <p className="text-charcoal-700">{site.pickup.note}</p>
          </div>

          {/* Map / location placeholder */}
          <div>
            <h2 className="heading text-lg text-charcoal mb-3">Location</h2>
            {site.contact.address ? (
              <p className="text-charcoal-700">{site.contact.address}</p>
            ) : (
              <div className="rounded-md border border-dashed border-charcoal/25 bg-cream-200/50 p-6 text-sm text-charcoal-600">
                Physical location is available on request. A map will appear here
                once an address is published in{" "}
                <code>data/site.ts</code>.
              </div>
            )}
          </div>
        </aside>

        {/* Form column */}
        <div className="lg:col-span-3">
          <div className="rounded-lg border border-charcoal/10 bg-white p-6 sm:p-8 shadow-card">
            <h2 className="heading text-xl text-charcoal mb-6">
              Send us a message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
