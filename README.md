# KRM Gadgets

Static demo storefront for a Nigerian gadget retailer.

**KRM Gadgets** — Smart Tech. Better Choices.

This repository currently contains the brand system and a static homepage demo. Catalog pages, checkout, and production integrations are not in this stage. Product photography uses local manufacturer assets where sourced; remaining items use labelled placeholders.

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

```bash
npm run build
npm start
```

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
components/     reusable UI (layout, branding, commerce, shadcn primitives)
data/           static catalog, product sources, and site copy
lib/            tokens, utils, commerce boundary
public/brand/   logo system
public/products/ local product photography by category
```

`data/productSources.ts` documents where each catalogue image was sourced. Those URLs are not shown on the storefront.

`lib/commerce.ts` reads local data today. Payments, auth, orders, email, and messaging are intentionally unimplemented so those can be added later without rebuilding the frontend.

## Constraints

This is a static demo. Do not connect a database, Supabase, Firebase, Paystack, Flutterwave, WhatsApp sending, email, authentication, or analytics in this stage.
