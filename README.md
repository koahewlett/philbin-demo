# Paw & Pantry

A production-ready ecommerce storefront for pet food, treats, toys, and accessories. It uses the Next.js App Router, TypeScript, Tailwind CSS, Supabase, Stripe Checkout, Zod validation, persisted cart state, and Vercel-friendly deployment settings.

## Tech stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase PostgreSQL with Row Level Security
- Stripe Checkout + webhook fulfillment
- Zustand cart store with localStorage persistence
- Zod request validation
- Vercel deployment

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Supabase setup

1. Create a new Supabase project.
2. Open SQL Editor.
3. Run `sql/schema.sql`.
4. Run `sql/seed.sql`.
5. Copy your project URL and anon key into `.env.local`.
6. Copy your service role key into `.env.local` as `SUPABASE_SERVICE_ROLE_KEY`.

Public RLS policies allow visitors to read active products, submit contact messages, and join the newsletter. Orders and order items have no public policies and are created by server-side API routes using the service role key.

## Stripe setup

1. Create a Stripe account or use test mode.
2. Copy your secret key into `STRIPE_SECRET_KEY`.
3. Copy your publishable key into `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
4. Add a webhook endpoint:

```text
https://your-domain.com/api/webhooks/stripe
```

5. Select events:
   - `checkout.session.completed`
   - `checkout.session.expired`
   - `payment_intent.payment_failed`
6. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

## Environment variables

See `.env.example` for all variables and comments.

Important: never expose `SUPABASE_SERVICE_ROLE_KEY` or `STRIPE_SECRET_KEY` in client components. This project only uses those keys in server-side API routes or server components.

## Vercel deployment

1. Push this project to GitHub.
2. In Vercel, import the GitHub repo.
3. Add environment variables from `.env.example`.
4. Set `NEXT_PUBLIC_SITE_URL` to your deployed URL.
5. Deploy.
6. Add the deployed webhook URL in Stripe:

```text
https://your-domain.com/api/webhooks/stripe
```

7. Run a test checkout.

## Testing checklist

- Product browsing loads after Supabase schema + seed are run.
- Filters work on `/shop`.
- Search works by pressing Enter in the search field.
- Product detail pages load from `/product/[slug]`.
- Cart add/update/remove works.
- Cart persists after refresh.
- Checkout validates customer and address fields.
- Checkout redirects to Stripe.
- Stripe test payment succeeds.
- Webhook updates order status to `paid`.
- Product stock decreases after webhook success.
- Contact form inserts into `contact_messages`.
- Newsletter signup inserts into `newsletter_signups` and duplicate emails are handled.
- Mobile header, cart, shop grid, and checkout layout are responsive.

Use Stripe test card:

```text
4242 4242 4242 4242
Any future expiration date
Any CVC
Any ZIP
```

## Project structure

```text
/app
  /about
  /admin
  /api
    /checkout
    /contact
    /newsletter
    /products
    /webhooks/stripe
  /cart
  /checkout
  /contact
  /product/[slug]
  /shop
/components
  /cart
  /forms
  /layout
  /products
  /ui
/lib
/sql
/public/products
/types
```

## Future improvements

- Supabase Auth-protected admin login
- Product create/edit/delete forms
- Order detail pages
- Inventory threshold alerts
- Coupon codes
- Shipping provider integration
- Customer accounts and saved addresses
- Post-payment order confirmation emails
