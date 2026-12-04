# MF India Store — Next.js + Supabase + Cloudflare Workers

A starter e-commerce and product-catalogue project for MF India. It includes a responsive storefront, ten locale routes, product catalogue/search, product detail pages, a browser cart that sends a quotation request to WhatsApp, a Supabase-backed product manager, SEO metadata, sitemap/robots, and Cloudflare OpenNext configuration.

## Important before launch

This is a deployable starter, not a finished production commerce operation. Before taking real orders/payments:
- Replace demo product records and stock images with verified MF India product data and licensed product photographs.
- Add real translations and technical review for each product. The ten locale routes and translated common UI labels are included; product descriptions currently fall back to English.
- The cart sends a quotation request to WhatsApp. It does **not** charge cards/UPI or create a confirmed paid order. Razorpay payment capture, server-side order creation, tax/shipping calculation, refunds and order emails are not implemented yet.
- Add CAPTCHA/rate limiting and a secure server-side order/enquiry endpoint before accepting public submissions into the database.
- Review product claims, pricing, warranty, regulatory statements, privacy policy, terms, shipping and returns with MF India before publishing.
- Cloudflare Workers free-plan limits apply. Confirm current limits and runtime compatibility before launch.

## 1. Local setup

Requirements: Node.js 20. Use a terminal in this folder:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000/en. Without Supabase credentials the site uses a small demo catalogue.

## 2. Supabase setup

1. Create a Supabase project.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. In **Project Settings → API**, copy the Project URL and anon/publishable key into `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_OR_PUBLISHABLE_KEY
NEXT_PUBLIC_WHATSAPP_NUMBER=918750461662
NEXT_PUBLIC_SITE_URL=https://www.mfindiagroup.in
```

4. In Supabase **Authentication → Users**, create an admin user. The Admin page signs in using that account. Keep the service-role key secret; never put it in a `NEXT_PUBLIC_` variable or browser code.
5. Add products in `/{locale}/admin`. Product images can be hosted in a public Supabase Storage bucket or another image CDN; paste the public image URL into the product form.

The SQL grants public read access only to active products. Product writes require an authenticated Supabase user. Orders/enquiries tables are created but public submission endpoints are intentionally not exposed in this starter.

## 3. Cloudflare Workers deployment

This project uses `@opennextjs/cloudflare` (not static upload). Use the current Cloudflare OpenNext guide because versions and commands can change:
https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/

Typical first deployment:

```bash
npm install
npx wrangler login
npm run build
npm run preview
npm run deploy
```

Set these Worker variables/secrets in Cloudflare dashboard → Workers & Pages → `mf-india-store` → Settings → Variables and Secrets:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_SITE_URL`

For production, set `NEXT_PUBLIC_SITE_URL` to the canonical domain. Bind the custom domain in the Worker settings and ensure DNS is managed/configured in Cloudflare. Do not publish until a deployment preview has been tested.

## 4. GitHub upload

1. Create a new **private** GitHub repository named `mf-india-store`.
2. Extract this ZIP on your computer.
3. Upload the contents of the `mfindia-store` folder (not the ZIP itself) to the repository. Do not upload `.env.local`, passwords, API secrets, or service-role keys.
4. Commit to the `main` branch.
5. Deploy using the Cloudflare OpenNext instructions above. A GitHub connection can be configured after the first repository commit.

## 5. Languages and SEO

Locale routes: `/en`, `/hi`, `/de`, `/fr`, `/es`, `/it`, `/ar`, `/zh`, `/ja`, `/ru`. Each route has localized common UI labels, language selection, metadata, canonical URL and sitemap entries. Product-level translated names/descriptions and reviewed hreflang alternates should be completed before marketing internationally. Google ranking cannot be guaranteed; ranking depends on content quality, authority, competition, performance and ongoing SEO work.

## 6. Contact details included

MF India · Cure with Care  
https://www.mfindiagroup.in  
info@mfindiagroup.in  
+91 8750461662 · +91 9310684691
