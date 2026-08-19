# Ghost Tree Livestock Supply — Website

A fast, mobile-first website for **Ghost Tree Livestock Supply**, a Central Oregon
ranch-based feed, livestock, show supply, and fencing business. Built with
**Next.js (App Router) + TypeScript + Tailwind CSS**.

The site is **data-driven**: you add products, species, categories, pipe, and
winners by editing simple files in `/data` — no page or component code to touch.

---

## Quick start

```bash
npm install      # install dependencies (one time)
npm run dev      # local dev server → http://localhost:3000
npm run build    # production build
npm run start    # run the production build locally
```

Requires [Node.js](https://nodejs.org) 18.18+.

---

## The files you'll edit (this is the whole job)

| To change…                                  | Edit this file          |
| ------------------------------------------- | ----------------------- |
| Products (feed, show feed, supplements, supplies, pipe, accessories) | `data/products.ts` |
| Species (the animals you carry feed for)    | `data/species.ts`       |
| Product categories / product types + labels | `data/categories.ts`    |
| Winners                                     | `data/winners.ts`       |
| Business name, phone, email, hours, domain  | `data/site.ts`          |
| Navigation menu                             | `lib/nav.ts`            |

Every one of these files has step-by-step comments at the top.

Photos live in `/public/images/` (`products/`, `winners/`, `species/`,
`categories/`, `hero/`, `branding/`).

---

## Add a **product**

1. Open **`data/products.ts`**.
2. Copy an existing object in the `products` array; paste it as a new entry.
3. Give it a unique `id` and `slug` (URL-safe: lowercase, dashes). The slug
   becomes the page URL `/products/your-slug`.
4. Set `category` (the product type) and `species`:
   - `category`: `"feed"`, `"show-feed"`, `"supplement"`, `"show-supply"`,
     `"oil-pipe"`, `"stem-pipe"`, `"fencing-accessory"`, or `"ranch-supply"`.
   - `species`: an array, e.g. `["chicken","turkey","game-bird"]`
     (leave `[]` for pipe/ranch items).
5. Save. It appears automatically on the Products page (with filters), the
   relevant category/species views, and its own detail page.

### Product photos

- Put files in **`public/images/products/`**.
- List them in `images`, e.g. `images: ["/images/products/lamb-feed.jpg"]`.
  The **first** image is the card image; add more for the detail gallery.
- Empty `images` → a branded placeholder shows automatically.

### Ingredients

- Set `ingredients` to the manufacturer's **exact** ingredient statement.
  Leave blank until you have the real label.

### Guaranteed analysis

- Set `guaranteedAnalysis` to rows straight from the feed tag:

  ```ts
  guaranteedAnalysis: [
    { label: "Crude Protein (min)", value: "16.0%" },
    { label: "Crude Fat (min)",     value: "3.0%" },
  ],
  ```

  It renders as a clean, phone-friendly table. Don't guess values.

### Feeding directions

- Set `feedingDirections` to the label's directions (free text).

### Pricing

- `price` is a formatted string, e.g. `"$32.00"` (blank shows "Call for pricing").
- `priceUnit` is optional, e.g. `"per bag"`, `"per stick"`, `"per ft"`.

### Inventory status

- `availability`: `"in-stock"`, `"low-stock"`, `"out-of-stock"`,
  `"special-order"`, or `"coming-soon"` — shown as a colored badge.
- `quantityAvailable` is an optional loose note (e.g. `"Limited quantity"`).

### Feature a product

- Set `featured: true` to surface it in the homepage "Featured" rails.

---

## Add a **species**

1. Open **`data/species.ts`**.
2. Copy an entry in the `species` array; give it a unique `slug` and an `order`.
3. Set `name` (e.g. "Sheep"), `feedLabel` (e.g. "Sheep Feed"), and a `blurb`.
4. To **rename**, change `name`/`feedLabel`. To **reorder**, change `order`.
   To **hide** without deleting, set `enabled: false`.
5. Optional photo: drop a file in `public/images/species/` and set `image`.

The homepage "Shop by Species" grid, the Feed page, and the product filters
update automatically.

---

## Add a **product category (type)**

Product types are fixed in code (`ProductType` in `data/types.ts`) and labeled
in **`data/categories.ts`**. To change which categories show as cards on the
Products page, edit the `categories` array there (name, blurb, link, image).
To add a brand-new type, add it to `ProductType`, `productTypeLabels`, and
`productTypeOrder` in those two files.

---

## Add a **pipe size** or **fencing accessory**

Pipe and accessories are just products in **`data/products.ts`**:

- **Oil pipe** → `category: "oil-pipe"` (e.g. add a 4½" size by copying the
  2 7/8" entry and changing `pipeDiameter`, `slug`, `id`).
- **Stem pipe** → `category: "stem-pipe"`.
- **Clips & accessories** → `category: "fencing-accessory"`.

Pipe entries support extra fields: `pipeDiameter`, `pipeType`, `length`,
`wallThickness`, `weight`, `condition`, plus `price`, `priceUnit`, and
`quantityAvailable`. They group automatically into the Oil Pipe / Stem Pipe /
Clips & Accessories sections on the Oil Pipe & Fencing page.

### Local pickup status (per product)

- Set `localPickupOnly: true` on pipe and large items (shows a pickup notice).
- Small accessories (clips, hardware) can set `localPickupOnly: false` so they
  can be shipped in the future. Pickup status is **per product** — the fencing
  category is not globally pickup-only.

---

## Add a **winner**

The easiest thing to update.

1. Drop the photo(s) in **`public/images/winners/`**.
2. Open **`data/winners.ts`**, copy an entry, paste it at the **top** (newest
   first), and edit the fields.
3. Point `images` at your file(s), e.g. `["/images/winners/lamb-2026.jpg"]`.
4. Save. It appears in the gallery immediately, filterable by species and year.

Fields: `id`, `exhibitorName`, `species`, `showName`, `year`, `images`
(required); `animalName`, `breed`, `placement`, `award`, `date`, `feedUsed`,
`supplementsUsed`, `breeder`, `caption`, `featured` (optional).

- **Change show/award info:** edit `showName`, `placement`, `award`, `year`.
- **Feature a winner:** set `featured: true` to put it in the "Featured
  Winners" row at the top of the page.
- `species` must be one of: `sheep`, `goat`, `swine`, `beef`, `chicken`,
  `turkey`, `rabbit`, `game-bird`.

The page never hard-codes winners — it renders whatever is in the array.

---

## Business info & the contact form

Everything (header, footer, contact page, SEO, LocalBusiness schema) reads from
**`data/site.ts`** — phone, email, hours, service area, domain, and (optional)
address. Values marked `PLACEHOLDER` are safe to replace.

The **contact form** currently logs submissions server-side but does not email
yet. Open **`app/api/contact/route.ts`** and follow the comments to connect an
email service (e.g. [Resend](https://resend.com)).

---

## Future: "Order for Pickup"

Built and ready, but intentionally **hidden**. The product architecture already
supports it, so turning it on later won't require rebuilding anything.

- Components: `components/pickup/` — `PickupOrderButton`, `PickupCart`,
  `PickupOrderForm`, and the cart state in `PickupOrderContext`.
- Feature flag: `lib/flags.ts` → `pickupOrdering: false`.
- When ready: set the flag `true`, wrap the app in `<PickupOrderProvider>`,
  implement `submitPickupOrder()` to email the request, and (optionally) change
  the header button from "View Products" to "Order for Pickup" in `lib/nav.ts`.

The flow: browse → choose quantity → add to pickup order → enter
name/phone/email/preferred pickup day/notes → submit. The confirmation states
the order is a **pickup request** and is not final until Ghost Tree confirms.
No online payment is included at this stage.

---

## SEO

Per-page meta titles/descriptions target phrases like *"feed store Central
Oregon"*, *"show lamb feed Central Oregon"*, *"chicken feed Central Oregon"*,
*"2 7/8 oil pipe Central Oregon"*, and *"livestock supplies Redmond/Bend/Sisters
Oregon"*. Includes `LocalBusiness` schema site-wide, `Product` schema per
product, Open Graph tags, and auto-generated `sitemap.xml` + `robots.txt`.
Set your real domain in `data/site.ts` (`url`).

---

## Project structure

```
app/                     # Pages (Next.js App Router)
  page.tsx               # Home (hero, shop by species, featured rails)
  feed/                  # Feed — shop by species + all feed
  show-feed/             # Show Feed (by species, goal chips)
  supplements/           # Supplements (filter by purpose)
  show-supplies/         # Show Supplies + Coming Soon
  oil-pipe-fencing/      # Oil Pipe / Stem Pipe / Clips & Accessories
  products/              # Filterable catalog + [slug] detail pages
  winners/               # Winners gallery (featured + filters)
  about/  contact/       # About & Contact
  api/contact/route.ts   # Contact handler (stub → connect email)
  sitemap.ts  robots.ts  # SEO
components/              # Header, Footer, Hero, SpeciesCard/Grid,
  pickup/                #   ProductCard/Grid/Filters, ProductDetail,
                         #   Ingredient/GuaranteedAnalysis tables,
                         #   PipeProductCard, Winner* , ContactForm, …
data/     # >>> EDIT THESE <<< products, species, categories, winners, site
lib/                    # nav, feature flags, labels/helpers
public/images/          # products / winners / species / categories / hero / branding
```

---

## Deploying

Standard Next.js app — deploys cleanly to [Vercel](https://vercel.com)
(recommended) or any Node host. Push to a Git repo, import into Vercel, deploy.
Then set your domain and update `url` in `data/site.ts`.

---

## Migrating to a CMS later

The data files export plain typed objects (`Product`, `Species`, `Winner`,
`Category` in `data/types.ts`). To move to Sanity, Supabase, or Contentful,
replace the exports in the `data/*.ts` files with functions that fetch from the
CMS and return the same shapes — pages and components won't change.

---

## A note on content

All product names, prices, brands, ingredients, guaranteed-analysis values,
winner names, and contact details are **clearly labeled placeholders /
samples**. Nothing about the business has been invented. Replace the
placeholder content with real information before going live.
