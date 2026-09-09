# KRM Gadgets

Static demo storefront for a prospective Nigerian gadget retailer.

**KRM Gadgets** — Smart Tech. Better Choices.

This repository is a polished, client-ready preview. Payment, inventory, orders, messaging, and live business details are not connected yet. Unknown information lives in one file so it can be replaced without touching page components.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

The app serves at [http://localhost:43125](http://localhost:43125).

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/shop` | Product catalogue |
| `/deals` | Selected offers |
| `/product/[slug]` | Product detail |
| `/cart` | Shopping cart |
| `/checkout` | Demo checkout preview |
| `/about` | About KRM Gadgets |
| `/contact` | Contact and demo message form |
| `/faq` | Frequently asked questions |
| `/delivery` | Delivery information |
| `/warranty` | Warranty information |
| `/returns` | Returns and exchanges |

Example product pages:

- `/product/samsung-galaxy-s25`
- `/product/macbook-air-13-m3`
- `/product/sony-wh-1000xm5`

```bash
npm run build
npm start
```

## Updating business details

Edit `data/business.ts`. Set a field's `value` and change `status` to `"live"`. Components then show the real copy and build the right links:

- `contact.phone` → `tel:`
- `contact.whatsapp` → `https://wa.me/...`
- `contact.email` → `mailto:`
- `socials.*` → external profile URLs

Leave a value as `null` with `status: "placeholder"` to keep the polished “Details coming soon” / “To be confirmed” copy from `data/notices.ts`.

Customer-facing demo disclosures (cart, checkout, pricing, footer) live in `data/notices.ts` and render through `components/ui/DemoNotice.tsx`.

## Brand assets

Vector logos live in `public/brand/`:

| File | Use |
| --- | --- |
| `krm-logo-dark.svg` | Horizontal lockup on light surfaces |
| `krm-logo-light.svg` | Horizontal lockup on Deep Navy |
| `krm-mark-dark.svg` | Compact mark on light surfaces |
| `krm-mark-light.svg` | Compact mark on Deep Navy |
| `favicon.svg` | Browser icon |

Render them through the `Logo` component (`variant="dark" | "light" | "mark"`). Do not paste SVG markup into page components.

## Design tokens

Colors, type, spacing, radius, shadows, motion, and container widths are defined in `app/globals.css` and mirrored in `lib/tokens.ts`. Components should use token classes (`bg-navy`, `text-primary`, `font-heading`) rather than raw hex values.

## Architecture

```
app/            routes and global styles
components/     reusable UI (layout, branding, commerce, cart, checkout, product, shop, trust, support)
data/           static catalog, business config, notices, product sources, and site copy
lib/            tokens, utils, commerce boundary, cart helpers, SEO helpers
public/brand/   logo system
public/products/ local product photography by category
```

`data/products.ts` is the demo catalogue. Prices and stock are sample data (`isDemo: true`), not live inventory.

`data/business.ts` is the single source of truth for brand, contact, social, delivery, warranty, and returns. Do not invent missing details in components.

`data/notices.ts` is the single source of truth for placeholder wording and demo disclosures.

`data/productSources.ts` documents the official manufacturer origin of every product image. Those URLs are not shown on the storefront.

`lib/commerce.ts` reads local data today. `lib/cart.ts` holds cart calculations. Cart contents persist in `localStorage` on the client. Payments, auth, orders, email, and live messaging are intentionally unimplemented.

## Constraints

This is a static demo. Do not connect a database, Supabase, Firebase, Paystack, Flutterwave, WhatsApp sending, email, authentication, or analytics in this stage. Catalogue search and filters run in the browser against `data/products.ts`. Checkout fields do not submit. The contact form does not send messages. WhatsApp only opens `wa.me` when `business.contact.whatsapp` is live. Do not invent phone numbers, social handles, delivery fees, or warranty periods.
