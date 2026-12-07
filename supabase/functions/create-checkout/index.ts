// POST multipart form from the premade order sheet → saves the order + files,
// then returns a Stripe Checkout URL for the customer to pay.
//
// Secrets (set in Supabase → Edge Functions → Secrets, never in code):
//   STRIPE_SECRET_KEY   sk_test_… first, sk_live_… when going live
//   SITE_URL            optional, defaults to the GitHub Pages address
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.
import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";
import catalog from "../_shared/catalog.json" with { type: "json" };
import { cors, json } from "../_shared/http.ts";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, { httpClient: Stripe.createFetchHttpClient() });
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const SITE_URL = (Deno.env.get("SITE_URL") || "https://tishara.github.io/Mylar-Monkey").replace(/\/$/, "");

const MAX_PACKS = 20;
const MAX_BYTES = 15 * 1024 * 1024;
const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif", "image/svg+xml": "svg",
};

type Catalog = { bagsPerPack: number; collections: Record<string, { name: string; prefix: string; price: number; flavors: string[] }> };
const CAT = catalog as Catalog;

const str = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? "").trim().slice(0, max);
const orderId = () => "MM" + Date.now().toString(36).slice(-4).toUpperCase() + crypto.randomUUID().slice(0, 4).toUpperCase();

async function upload(id: string, kind: "logo" | "qr", f: File) {
  const ext = IMAGE_TYPES[f.type];
  const path = `${id}/${kind}.${ext}`;
  const { error } = await db.storage.from("order-files").upload(path, f, { contentType: f.type, upsert: true });
  if (error) throw new Error(`upload ${kind}: ${error.message}`);
  return path;
}

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);

  let fd: FormData;
  try { fd = await req.formData(); } catch { return json({ error: "Bad form" }, 400); }

  // ---- validate (prices come from the catalog, never from the browser) ----
  const collectionId = str(fd, "collection_id", 80);
  const c = Object.hasOwn(CAT.collections, collectionId) ? CAT.collections[collectionId] : undefined;
  const flavorIdx = Number(str(fd, "flavor", 4));
  const packs = Number(str(fd, "packs", 3));
  const name = str(fd, "name", 120), contact = str(fd, "contact", 120);
  const email = str(fd, "email", 200), notes = str(fd, "notes", 2000), qrLink = str(fd, "qr_link", 500);
  const logo = fd.get("logo"), qr = fd.get("qr");
  const fileOk = (f: unknown): f is File => f instanceof File && f.size > 0 && f.size <= MAX_BYTES && f.type in IMAGE_TYPES;

  const errs: string[] = [];
  if (!c) errs.push("Unknown collection");
  if (!c || !Number.isInteger(flavorIdx) || flavorIdx < 0 || flavorIdx >= c.flavors.length) errs.push("Pick a flavor");
  if (!Number.isInteger(packs) || packs < 1 || packs > MAX_PACKS) errs.push(`Packs must be 1–${MAX_PACKS}`);
  if (!fileOk(logo)) errs.push("Logo must be an image up to 15MB");
  if (qr && !(qr instanceof File && qr.size === 0) && !fileOk(qr)) errs.push("QR must be an image up to 15MB");
  if (!fileOk(qr) && !qrLink) errs.push("Add your QR image or link");
  if (!name) errs.push("Add your name / brand");
  if (!contact) errs.push("Add your Instagram or phone");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push("Check your email");
  if (errs.length) return json({ error: errs.join(" · ") }, 400);

  const id = orderId();
  const flavor = `${c.flavors[flavorIdx]} (MM-${c.prefix}-${String(flavorIdx + 1).padStart(2, "0")})`;
  const bags = packs * CAT.bagsPerPack;

  try {
    const logo_path = await upload(id, "logo", logo as File);
    const qr_path = fileOk(qr) ? await upload(id, "qr", qr) : null;

    const { error: insErr } = await db.from("orders").insert({
      id, collection_id: collectionId, collection_name: c.name,
      flavor, packs, bags, total_usd: packs * c.price, name, contact, email: email || null, notes: notes || null,
      qr_link: qrLink || null, logo_path, qr_path,
    });
    if (insErr) throw new Error("save order: " + insErr.message);

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      client_reference_id: id,
      customer_email: email || undefined,
      line_items: [{
        quantity: packs,
        price_data: {
          currency: "usd",
          unit_amount: c.price * 100,
          product_data: { name: `${c.name} · ${CAT.bagsPerPack} custom bags`, description: `Flavor: ${flavor}. Double-sided, shipped.` },
        },
      }],
      shipping_address_collection: { allowed_countries: ["US"] },
      phone_number_collection: { enabled: true },
      metadata: { order_id: id, flavor, contact },
      payment_intent_data: { description: `Mylar Monkey order ${id}`, metadata: { order_id: id } },
      success_url: `${SITE_URL}/order?id=${id}`,
      cancel_url: `${SITE_URL}/premades#c=${encodeURIComponent(collectionId)}`,
    });

    await db.from("orders").update({ stripe_session_id: session.id }).eq("id", id);
    return json({ id, url: session.url });
  } catch (e) {
    console.error(id, e);
    return json({ error: "Couldn't start checkout. Please try again or DM us." }, 500);
  }
});
