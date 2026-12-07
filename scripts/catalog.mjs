// Copies the premade names + prices from src/data/collections.ts into
// supabase/functions/_shared/catalog.json, so the checkout backend charges
// exactly what the site shows (the browser never sets the price).
// Runs as part of `npm run build`.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Node 22+ strips TypeScript types on import (collections.ts only uses erasable types).
const { COLLECTIONS } = await import("../src/data/collections.ts");
const site = readFileSync("src/data/site.ts", "utf8");
const DEFAULT_PRICE = Number(site.match(/DEFAULT_PRICE:\s*(\d+)/)[1]);
const BAGS_PER_PACK = Number(site.match(/BAGS_PER_PACK:\s*(\d+)/)[1]);

const out = {
  defaultPrice: DEFAULT_PRICE,
  bagsPerPack: BAGS_PER_PACK,
  collections: Object.fromEntries(COLLECTIONS.map(c => [c.id, {
    name: c.name, prefix: c.prefix, price: c.price || DEFAULT_PRICE, flavors: c.items.map(i => i.name),
  }])),
};
mkdirSync("supabase/functions/_shared", { recursive: true });
writeFileSync("supabase/functions/_shared/catalog.json", JSON.stringify(out, null, 2) + "\n");
console.log(`catalog written: ${COLLECTIONS.length} collections`);
