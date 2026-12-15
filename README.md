# Yaswa Cosmetics: Unveil Your Beauty

Light-themed storefront for Yaswa Cosmetics (Khayaban-e-Bahria, DHA Karachi). Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, GSAP and Zustand. It deploys to Vercel with zero configuration.

## Features

- **Pages:** home, shop, category pages, product pages, cart, cash-on-delivery checkout, blog (MDX), courses, about, contact and store locator. Every page is statically generated.
- **Shop:**
  - mini-cart drawer, quick view and search
  - filters (category, price, finish, skin type, on sale), sorting and pagination
  - a persistent cart (saved in the browser)
  - 10% discount plus free shipping on orders of Rs. 5,000 or more
- **Checkout:** collects name, phone, city and address. Orders are emailed through Resend, and a WhatsApp confirmation link is offered. The server recalculates prices and stock from the catalogue, so totals cannot be tampered with.
- **Motion (subtle):** hero crossfade, short scroll fade-ins, product image swap on hover, fly-to-cart and counting stats. Everything respects `prefers-reduced-motion` (the hero does not autoplay for those visitors).
- **SEO:**
  - metadata and Open Graph on every page
  - JSON-LD: Organization, LocalBusiness, Product (with reviews), Course, BlogPosting, Breadcrumb and FAQ
  - `sitemap.xml` and `robots.txt`

## Local setup

Requirements: Node.js 20.9 or newer. The `photos` and `icons` scripts need Node 22.6 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script                 | What it does                                                        |
| ---------------------- | ------------------------------------------------------------------- |
| `npm run build`        | Production build                                                    |
| `npm start`            | Serve the production build                                          |
| `npm run typecheck`    | TypeScript check                                                    |
| `npm run photos`       | Rebuild the placeholder photos in `public/images` from `scripts/photo-manifest.json` (add `-- --force` to overwrite) |
| `npm run icons`        | Rebuild the favicon and touch icon from `public/logo.png` |

## Environment variables

| Name                   | Required  | Purpose |
| ---------------------- | --------- | ------- |
| `RESEND_API_KEY`       | For email | Sends order, contact and newsletter emails via [Resend](https://resend.com). Without it the site still works, but orders are only written to the server log. |
| `ORDER_EMAIL_TO`       | No        | Inbox that receives orders (default `orders@yaswacosmetics.com`). |
| `ORDER_EMAIL_FROM`     | No        | Sender on a domain verified in Resend, e.g. `Yaswa Cosmetics <orders@yourdomain.com>`. |
| `WHATSAPP_NUMBER`      | No        | WhatsApp number: digits only, in international format (e.g. `923001234567`). Overrides the number in `config/site.ts`. Pages are pre-built, so redeploy after changing it. |
| `NEXT_PUBLIC_SITE_URL` | No        | Public URL (e.g. `https://yaswacosmetics.com`), used for canonical links, the sitemap and JSON-LD. |

## Before going live: replace the placeholders

| What | Where |
| ---- | ----- |
| Logo | `public/logo.png`: a transparent PNG, at least 512×512. Then run `npm run icons` to rebuild the favicons from the new logo. |
| Phone, email, WhatsApp, opening hours, map, social links | `config/site.ts`. The phone and WhatsApp numbers are currently `+92 300 0000000` placeholders. |
| Product photos | `public/images/products/<slug>-1.webp` to `-4.webp`: square (1:1), product on a white or light background. `-1` is the main image and `-2` shows on hover. Keep the file names, or change the paths in `data/products.ts`. |
| Hero and banner images | `public/images/hero` and `public/images/banners`. Each has a 16:9 desktop file (`name.webp`, 2400×1350) and a 4:5 mobile file (`name-m.webp`, 1080×1350). |
| Category, blog and testimonial images | `public/images/categories` (1:1), `blog` (3:2) and `testimonials` (1:1 portraits). |
| Products, prices, stock, courses | `data/products.ts` (30 demo products) |
| Categories | `data/categories.ts` |
| Brand story timeline (years and milestones) | `components/home/StoryTimeline.tsx`. These are demo milestones; replace them with the real history. |
| Testimonials and product reviews | `data/testimonials.ts` and `data/reviews.ts` (demo content) |
| Blog posts | Add `.mdx` files to `content/blog/`, using the front matter of the existing posts as a template. |

The current photos are neutral stock placeholders: high-resolution Pexels photos (Pexels license, free for commercial use) for the hero, banners, categories and main product shots, and CC0 photos (StockSnap and rawpixel, via Openverse) for the rest. Their sources are listed in `scripts/photo-manifest.json`. Replace them with Yaswa's own photography before launch.

All pages read the catalogue through `lib/catalog.ts`. To move to Shopify, a CMS or a database later, re-implement the functions in that file; the rest of the site does not need to change.

## Deploy to Vercel

**From GitHub (recommended):**

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. Next.js is detected automatically; no build settings are needed.
3. Add the environment variables above under **Settings → Environment Variables**.
4. Deploy. Every later push to `main` redeploys automatically.

**From the command line:**

```bash
npm i -g vercel
vercel          # first time: log in and link the project (preview deploy)
vercel --prod   # production deploy
```

After the first deploy, set `NEXT_PUBLIC_SITE_URL` to the real domain and redeploy, so the sitemap and canonical links use it.
