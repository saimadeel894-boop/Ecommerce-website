## AhmedHub.shop Frontend

Modern storefront scaffold built with Next.js App Router, TypeScript, Tailwind CSS, and reusable UI primitives.

## Website Overview

- **Name / Domain**: AhmedHub – `ahmedhub.shop`
- **Business Model**: Fashion & clothing store curated from AliExpress with manual fulfillment (orders placed on AliExpress after each sale). Typical pricing strategy doubles the upstream cost (e.g., $10 item sold for $20).
- **Platform Stack**: WordPress + WooCommerce for the production store; this repository mirrors the storefront experience in Next.js for rapid prototyping.
- **Management Goal**: Run the business entirely from mobile—frontend, admin dashboard, orders, payments, and shipment tracking must be usable on phones.

### Mobile-Friendly System

- Fully responsive layout across all breakpoints, with a mobile-optimized admin panel.
- Order, product, and payment management workflows must be accessible without a desktop.
- Customer notifications, shipment tracking, and fulfillment checkpoints should trigger mobile-first alerts.

### Cover Section (Home Hero)

- Three hero banners:
  1. Young man (18+) in trend-forward winter apparel.
  2. Young woman (18+) in modern seasonal looks.
  3. Kids (4–12) in stylish, cozy outfits.
- Imagery emphasizes contemporary winter fashion for youth and kids demographics.

### Payment System

Enable international + local channels. Funds route directly to AhmedHub accounts:

1. PayPal
2. Payoneer
3. Wise (TransferWise)
4. Western Union
5. SSLCOMMERZ (local gateway requirement)

### Product Collections (7–8+ featured items each, goal 15+)

**Young Boy (18+)**

Hoodies, graphic tees, denim & bomber jackets, oversized tees, long-sleeve/casual/polo shirts, joggers, cargo pants, jeans, shorts, sweatshirts, windbreakers, track suits, caps/beanies, optional sneakers.

**Young Girl (18+)**

Hoodies, denim jackets, unisex graphic tees, crop tops, long sleeves, oversized tees, sweatshirts, skirts, jeans, leggings, casual dresses, shorts, blouses, pullovers, joggers, optional handbags.

**Kids (4–12)**

T-shirt sets, hoodies, jackets, long/short pants, full-sleeve tees, sweatshirts, pajama sets, cartoon shirts, tracksuits, frocks/dresses, baby rompers, sportswear, denim shorts, pullovers, caps/hats.

### Technical Setup Summary

| Feature            | Description                                                     |
|--------------------|-----------------------------------------------------------------|
| Platform           | WordPress + WooCommerce (production) / Next.js prototype        |
| Theme              | Astra / Hello Elementor / Shoptimizer (client-provided choice)  |
| Product Source     | AliExpress via Ali2Woo importer or manual listings              |
| Fulfillment        | Manual AliExpress ordering post-sale                            |
| Payments           | PayPal, Payoneer, Wise, Western Union, SSLCOMMERZ               |
| Mobile Management  | Full admin control via mobile dashboard                         |
| Hosting            | Fast, secure stack with free SSL + CDN                          |
| Design Language    | Modern, responsive, youth-focused aesthetic                     |

### Required Pages

1. Home
2. Shop
3. About Us
4. Contact
5. FAQ
6. Shipping Policy
7. Terms & Conditions
8. Privacy Policy

### Seasonal Focus (Winter 2025)

- Highlight heat-retaining layers: insulated hoodies, puffer/bomber jackets, windbreakers, and fleece-lined joggers.
- Promote accessories such as caps, beanies, gloves, and thermal socks for upsell bundles.
- Kids collection should emphasize cozy sets (tracksuits, pajama sets, fleece hoodies) with playful prints to appeal to parents shopping for cold weather.

### Requirements
- Node.js 18+
- npm (ships with Node)

### Setup
```bash
npm install
cp .env.local.example .env.local # or edit the provided file
npm run dev
```

### Scripts
- `npm run dev` – start the local dev server on http://localhost:3000
- `npm run build` – create an optimized production build
- `npm start` – run the production build locally
- `npm run lint` – lint the codebase with ESLint

### Environment variables
`NEXT_PUBLIC_API_BASE_URL` controls the axios client base URL. Update `.env.local` with your API host (defaults to `https://api.example.com`).

### Project structure
- `src/app` – App Router entries, layouts, and pages
- `src/components` – Layout shell plus product UI components
- `src/lib/http.ts` – axios client configured with environment variables

### Tooling
- Tailwind CSS for utility-first styling
- TypeScript for strict typing
- ESLint + Next.js config for linting
