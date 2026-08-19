/**
 * ============================================================================
 *  SITE CONFIGURATION — Ghost Tree Livestock Supply
 * ============================================================================
 *
 *  This is the single place to edit business-wide information: name, contact
 *  details, service area, hours, and social links. Everything on the site
 *  (header, footer, contact page, SEO metadata, LocalBusiness schema) reads
 *  from here.
 *
 *  >>> PLACEHOLDER VALUES <<<
 *  Anything marked "PLACEHOLDER" below is safe to replace with real business
 *  information whenever you have it. Nothing here is invented — the phone,
 *  email, and address are intentionally left as obvious placeholders.
 * ============================================================================
 */

export const site = {
  name: "Ghost Tree Livestock Supply",
  shortName: "Ghost Tree",
  tagline: "Feed. Supply. Show. Win.",
  description:
    "Premium show feed, supplements, livestock supplies, and ranch materials serving Central Oregon show families, breeders, and ranchers.",

  // The public URL of the site once deployed. Used for SEO canonical links,
  // sitemap, and Open Graph tags. Update after you choose a domain.
  url: "https://www.ghosttreefeed.com", // PLACEHOLDER domain

  serviceArea: "Central Oregon",
  serviceCities: ["Redmond", "Bend", "Sisters", "Terrebonne", "Prineville"],

  contact: {
    phone: "(541) 555-0000", // PLACEHOLDER — replace with real phone
    phoneHref: "tel:+15415550000", // PLACEHOLDER — keep in sync with phone above
    email: "info@ghosttreefeed.com", // PLACEHOLDER — replace with real email
    // Leave `address` empty to keep the physical location private. Fill it in
    // if/when you decide to publish a pickup address.
    address: "", // PLACEHOLDER — e.g. "12345 Ranch Rd, Redmond, OR 97756"
    // Used only for the map/LocalBusiness schema if an address is published.
    region: "OR",
    postalCode: "", // PLACEHOLDER
    country: "US",
  },

  // Business hours placeholder. Edit days/times as needed; set `note` for any
  // special instructions (e.g. "By appointment only").
  hours: {
    note: "Hours by appointment — call or message to arrange pickup.", // PLACEHOLDER
    days: [
      { day: "Monday – Friday", time: "By appointment" },
      { day: "Saturday", time: "By appointment" },
      { day: "Sunday", time: "Closed" },
    ],
  },

  pickup: {
    // Shown on Contact and Oil Pipe pages.
    note: "All orders are pickup only at this time. Oil pipe is local pickup only unless other arrangements are made.",
  },

  social: {
    // PLACEHOLDER — add real links (empty strings are hidden automatically).
    facebook: "",
    instagram: "",
  },
};

export type Site = typeof site;
