// Stripe calls this after checkout. It marks the order paid (or expired) in Supabase.
//
// Secrets (Supabase → Edge Functions → Secrets):
//   STRIPE_SECRET_KEY       same key as create-checkout
//   STRIPE_WEBHOOK_SECRET   whsec_… from Stripe → Developers → Webhooks → this endpoint
// Stripe events to send: checkout.session.completed, checkout.session.expired
import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, { httpClient: Stripe.createFetchHttpClient() });
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const crypto = Stripe.createSubtleCryptoProvider();

Deno.serve(async req => {
  const sig = req.headers.get("stripe-signature");
  if (req.method !== "POST" || !sig) return new Response("Bad request", { status: 400 });

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(await req.text(), sig, Deno.env.get("STRIPE_WEBHOOK_SECRET")!, undefined, crypto);
  } catch (e) {
    console.error("bad signature", e);
    return new Response("Bad signature", { status: 400 });
  }

  const s = event.data.object as Stripe.Checkout.Session;
  const id = s.client_reference_id || s.metadata?.order_id;
  if (!id) return new Response("ok");

  if (event.type === "checkout.session.completed" && s.payment_status === "paid") {
    const ship = s.collected_information?.shipping_details ?? (s as unknown as { shipping_details?: unknown }).shipping_details ?? null;
    const { error } = await db.from("orders").update({
      status: "paid",
      paid_at: new Date(event.created * 1000).toISOString(),
      amount_paid_cents: s.amount_total,
      stripe_session_id: s.id,
      stripe_payment_intent: typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id ?? null,
      customer_email: s.customer_details?.email ?? null,
      customer_phone: s.customer_details?.phone ?? null,
      shipping: ship,
    }).eq("id", id);
    if (error) { console.error(id, error); return new Response("db error", { status: 500 }); } // Stripe retries
  } else if (event.type === "checkout.session.expired") {
    await db.from("orders").update({ status: "expired" }).eq("id", id).eq("status", "pending");
  }
  return new Response("ok");
});
