-- Mylar Monkey online orders.
-- Only the backend functions (service role) read or write these. The public site never touches the table directly.

create table if not exists public.orders (
  id                 text primary key,                 -- e.g. MMK3F9AB, shown to the customer
  created_at         timestamptz not null default now(),
  status             text not null default 'pending'   -- pending → paid (or expired if checkout was abandoned)
                     check (status in ('pending', 'paid', 'expired', 'cancelled', 'shipped')),
  collection_id      text not null,
  collection_name    text not null,
  flavor             text not null,                    -- e.g. "Christmas Crunch (MM-XMS-01)"
  packs              int  not null check (packs between 1 and 20),
  bags               int  not null,
  total_usd          int  not null,                    -- whole dollars, from the site's price list
  name               text not null,
  contact            text not null,                    -- Instagram @ or phone
  email              text,
  notes              text,
  qr_link            text,
  logo_path          text,                             -- path in the order-files bucket
  qr_path            text,
  stripe_session_id  text unique,
  stripe_payment_intent text,
  paid_at            timestamptz,
  amount_paid_cents  int,
  customer_email     text,                             -- from Stripe checkout
  customer_phone     text,
  shipping           jsonb                             -- name + address from Stripe checkout
);

create index if not exists orders_status_created_idx on public.orders (status, created_at desc);

alter table public.orders enable row level security;
-- No policies on purpose: anon/public users get no access. The service role bypasses RLS.

-- Private bucket for customer logos and QR codes (15 MB max, images only).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('order-files', 'order-files', false, 15728640,
        array['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'])
on conflict (id) do nothing;
