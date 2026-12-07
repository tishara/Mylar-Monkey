import { SITE } from "../data/site";
import type { Collection } from "../data/collections";

/** URL of a premade design image in public/premades/designs */
export const designImg = (file: string) => `${import.meta.env.BASE_URL}premades/designs/${file}`;
export const money = (n: number) => "$" + n.toLocaleString("en-US");
export const priceOf = (c?: Collection | null) => (c && c.price) || SITE.DEFAULT_PRICE;
export const code = (c: Collection, i: number) => `MM-${c.prefix}-${String(i + 1).padStart(2, "0")}`;
export const norm = (s: string) =>
  String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const linkOk = (v: string) => /^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(v.trim());
export const refId = (p: string) => p + Date.now().toString(36).slice(-4).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();
