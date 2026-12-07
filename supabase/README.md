# Online ordering backend (Supabase + Stripe)

The website stays on GitHub Pages. Card payments for premades run through two Supabase Edge Functions:

| Piece | What it does |
|---|---|
| `migrations/20261207000000_orders.sql` | `orders` table (locked to the backend) + private `order-files` storage bucket for logos/QRs |
| `functions/create-checkout` | Called by the order sheet. Checks the order, saves logo/QR + the order row, returns a Stripe Checkout link. Prices come from `_shared/catalog.json` (written from `src/data/collections.ts` on every `npm run build`), never from the browser. |
| `functions/stripe-webhook` | Stripe calls it after payment. Marks the order `paid` and saves the shipping address, or `expired` if checkout was abandoned. |

## Customer flow
Pick flavor → upload logo + QR → details → **PAY $…** → Stripe Checkout (card, email, phone, US shipping address) → `/order?id=MM…` "Order locked in" page. Stripe emails the receipt.

## Where the owner sees orders
- Stripe dashboard / app: every payment, with `order_id` and flavor in the metadata.
- Supabase → Table editor → `orders`: full details (`status = paid`).
- Supabase → Storage → `order-files/<order id>/`: the logo and QR files.

## Setup (test mode first)
1. Apply the migration (Supabase SQL editor, or `supabase db push`).
2. Deploy the functions: `supabase functions deploy create-checkout` and `supabase functions deploy stripe-webhook` (config.toml turns off JWT checks for both).
3. Supabase → Edge Functions → Secrets: add `STRIPE_SECRET_KEY` (`sk_test_…`). Optional `SITE_URL` (defaults to `https://tishara.github.io/Mylar-Monkey`).
4. Stripe (test mode) → Developers → Webhooks → add endpoint `https://<project-ref>.supabase.co/functions/v1/stripe-webhook`, events `checkout.session.completed` and `checkout.session.expired`. Copy its signing secret into the Supabase secret `STRIPE_WEBHOOK_SECRET`.
5. In `src/data/site.ts` set `ORDER_API` to `https://<project-ref>.supabase.co/functions/v1/create-checkout`, build, push.
6. Test with card `4242 4242 4242 4242`, any future date, any CVC.
7. Going live: swap both secrets for live-mode values (`sk_live_…` and the live webhook's `whsec_…`).

Never put secret keys in the code or in chat.

If `ORDER_API` is empty, the site falls back to the old order-ticket + DM flow.
