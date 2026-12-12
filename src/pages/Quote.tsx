import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { COLLECTIONS } from "../data/collections";
import { SITE } from "../data/site";
import { useToast } from "../components/Toast";
import { code, emailOk, money, priceOf } from "../lib/format";
import { useMeta } from "../lib/useMeta";
import "../styles/quote.css";

type Svc = "premades" | "design" | "printing" | "tshirts" | "animation";
const SERVICES: { id: Svc; icon: string; label: string; sub: string }[] = [
  { id: "premades", icon: "🛍️", label: "Premade Bags", sub: "$199 shipped" },
  { id: "design", icon: "🎨", label: "Custom Design", sub: "from $20" },
  { id: "printing", icon: "🖨️", label: "Custom Printing", sub: "$199 / 128" },
  { id: "tshirts", icon: "👕", label: "T-Shirts & Merch", sub: "quote" },
  { id: "animation", icon: "🎬", label: "Animation", sub: "quote" },
];
const LABEL = Object.fromEntries(SERVICES.map(s => [s.id, s.label])) as Record<Svc, string>;

// small chip groups (multi-select unless single)
const GROUPS = {
  design_items: ["Mylar bag", "Jar / label", "Soda can", "Mascot", "Logo / brand kit", "Menu / mockups"],
  print_items: ["Mylar bags", "Holographic bags", "Stickers / labels", "Jar labels"],
  print_art: ["I have print-ready art", "Use a premade", "Design it for me"],
  garments: ["T-shirts", "Hoodies", "Long sleeves", "Hats", "Totes"],
  print_spots: ["Front", "Back", "Sleeve", "Neck label"],
  video_types: ["3D mascot reel", "Product promo", "Logo animation", "Social ad pack"],
} as const;
type Group = keyof typeof GROUPS;
const SINGLE: Group[] = ["print_art"];

// ?item= from the service pages → which chip to preselect
const ITEM_MAP: Record<string, [Group, string]> = {
  bags: ["print_items", "Mylar bags"], holo: ["print_items", "Holographic bags"], labels: ["print_items", "Stickers / labels"], jars: ["print_items", "Jar labels"],
  dtf: ["garments", "T-shirts"], screen: ["garments", "T-shirts"], merch: ["garments", "Hoodies"], team: ["garments", "T-shirts"],
  mascot: ["video_types", "3D mascot reel"], promo: ["video_types", "Product promo"], logo: ["video_types", "Logo animation"], ads: ["video_types", "Social ad pack"],
  cans: ["design_items", "Soda can"], mascots: ["design_items", "Mascot"], brand: ["design_items", "Logo / brand kit"], mockups: ["design_items", "Menu / mockups"],
};
const DESIGN_ITEM: Record<string, string> = { bags: "Mylar bag", jars: "Jar / label" };

const COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Sri Lanka", "Germany", "France", "Netherlands", "Spain", "Italy", "Ireland", "New Zealand", "Mexico", "Brazil", "Jamaica", "Trinidad and Tobago", "South Africa", "Nigeria", "Ghana", "Kenya", "United Arab Emirates", "India", "Singapore", "Malaysia", "Thailand", "Japan", "South Korea", "Philippines", "Sweden", "Norway", "Denmark", "Finland", "Switzerland", "Austria", "Belgium", "Portugal", "Poland", "Czech Republic", "Israel", "Other"];

const F0 = {
  pmSet: "", pmFlavor: "", pmPacks: "1", dCount: "", dStyle: "", pSize: "", pQty: "", pVar: "",
  tMethod: "Not sure, recommend one", tQty: "", tColor: "", tSizes: "", aLen: "Not sure", aNum: "", aPlat: "", aChar: "",
  desc: "", deadline: "", budget: "", qr: "", name: "", brand: "", email: "", phone: "", ig: "", pref: "Email",
  a1: "", a2: "", city: "", state: "", zip: "", country: "",
};
type Fields = typeof F0;
const NICE: Record<string, string> = { services: "Services", premade: "Premade", design: "Design", printing: "Printing", apparel: "Apparel", animation: "Animation",
  description: "Description", deadline: "Needed by", budget: "Budget", qr_link: "QR link", files: "Files", name: "Name", brand: "Brand", email: "Email",
  phone: "Phone/WhatsApp", instagram: "Instagram", reply_via: "Reply via", address: "Delivery" };

const sets = COLLECTIONS.filter(c => c.items.length);

export function Quote() {
  useMeta("Get a Quote · Mylar Monkey", "Request a quote for premade bags, custom design, custom printing, t-shirt printing or 3D animation videos.");
  const toast = useToast();
  const [params] = useSearchParams();
  const [svcs, setSvcs] = useState<Set<Svc>>(new Set());
  const [chips, setChips] = useState<Record<Group, string[]>>({ design_items: [], print_items: [], print_art: [], garments: [], print_spots: [], video_types: [] });
  const [f, setF] = useState<Fields>(F0);
  const [files, setFiles] = useState<File[]>([]);
  const [bad, setBad] = useState<Set<string>>(new Set());
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | { ref: string; text: string; sent: boolean; name: string; reply: string }>(null);
  const [drag, setDrag] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // prefill from ?service=design,printing&item=bags
  useEffect(() => {
    const want = (params.get("service") || "").split(",").map(s => s.trim()).filter((s): s is Svc => s in LABEL);
    setSvcs(new Set(want));
    const item = params.get("item");
    if (item) {
      const [g, v] = want.includes("design") && DESIGN_ITEM[item] ? ["design_items" as Group, DESIGN_ITEM[item]] : ITEM_MAP[item] ?? [];
      if (g && v) setChips(c => ({ ...c, [g]: [v] }));
      if (item === "dtf") setF(x => ({ ...x, tMethod: "DTF" }));
      if (item === "screen") setF(x => ({ ...x, tMethod: "Screen printing" }));
    }
  }, [params]);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF(x => ({ ...x, [k]: e.target.value }));
    if (bad.has(k)) setBad(b => { const n = new Set(b); n.delete(k); return n; });
  };
  const toggleSvc = (id: Svc) => { setSvcs(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; }); setBad(b => { const n = new Set(b); n.delete("svc"); return n; }); };
  const toggleChip = (g: Group, v: string) => setChips(c => {
    const on = c[g].includes(v);
    return { ...c, [g]: SINGLE.includes(g) ? (on ? [] : [v]) : on ? c[g].filter(x => x !== v) : [...c[g], v] };
  });

  // files
  const previews = useMemo(() => files.map(fl => (fl.type.startsWith("image/") ? URL.createObjectURL(fl) : "")), [files]);
  useEffect(() => () => previews.forEach(u => u && URL.revokeObjectURL(u)), [previews]);
  function addFiles(list: FileList | null) {
    if (!list) return;
    const next = [...files];
    for (const fl of Array.from(list)) {
      if (next.length >= 10) { toast("Max 10 files"); break; }
      if (fl.size > 15 * 1024 * 1024) { toast(`${fl.name} is over 15MB`); continue; }
      next.push(fl);
    }
    setFiles(next);
  }

  // progress
  const s1 = svcs.size > 0 && !!f.desc.trim();
  const s2 = files.length > 0 || !!f.qr.trim();
  const s3 = !!f.name.trim() && emailOk(f.email.trim());
  const s4 = !!(f.a1.trim() && f.city.trim() && f.country);
  const pct = (svcs.size ? 25 : 0) + (f.desc.trim() ? 25 : 0) + (s3 ? 30 : 0) + (s2 ? 10 : 0) + (s4 ? 10 : 0);

  const pmSet = sets.find(c => c.id === f.pmSet);

  function collect() {
    const j = (a: (string | false | undefined)[]) => a.filter(Boolean).join(" · ");
    const d: Record<string, string> = { services: [...svcs].map(s => LABEL[s]).join(", ") };
    if (svcs.has("premades")) d.premade = j([pmSet?.name, f.pmFlavor, `${f.pmPacks || 1} pack(s) of 128`]);
    if (svcs.has("design")) d.design = j([chips.design_items.join(", "), f.dCount, f.dStyle]);
    if (svcs.has("printing")) d.printing = j([chips.print_items.join(", "), f.pSize && "sizes: " + f.pSize, f.pQty && "qty: " + f.pQty, f.pVar && "variants: " + f.pVar, chips.print_art.join("")]);
    if (svcs.has("tshirts")) d.apparel = j([chips.garments.join(", "), chips.print_spots.length > 0 && "spots: " + chips.print_spots.join(", "), f.tMethod, f.tQty && "qty: " + f.tQty, f.tColor && "colors: " + f.tColor, f.tSizes && "sizes: " + f.tSizes]);
    if (svcs.has("animation")) d.animation = j([chips.video_types.join(", "), f.aLen, f.aNum && f.aNum + " video(s)", f.aPlat, f.aChar]);
    Object.assign(d, {
      description: f.desc.trim(), deadline: f.deadline, budget: f.budget, qr_link: f.qr.trim(), files: files.map(x => x.name).join(", "),
      name: f.name.trim(), brand: f.brand.trim(), email: f.email.trim(), phone: f.phone.trim(), instagram: f.ig.trim(), reply_via: f.pref,
      address: [f.a1, f.a2, f.city, f.state, f.zip, f.country].map(x => x.trim()).filter(Boolean).join(", "),
    });
    return d;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const b = new Set<string>(); const msgs: string[] = [];
    if (!svcs.size) { b.add("svc"); msgs.push("pick at least one service"); }
    if (!f.desc.trim()) { b.add("desc"); msgs.push("describe your project"); }
    if (!f.name.trim()) { b.add("name"); msgs.push("add your name"); }
    if (!emailOk(f.email.trim())) { b.add("email"); msgs.push("add a valid email"); }
    setBad(b);
    if (msgs.length) {
      setErr("⚠ Please " + msgs.join(", ") + ".");
      setTimeout(() => formRef.current?.querySelector(".bad")?.scrollIntoView({ behavior: "smooth", block: "center" }), 30);
      return;
    }
    setErr("");
    const ref = "Q-" + Date.now().toString(36).slice(-5).toUpperCase();
    const d = collect();
    setSending(true);
    let sent = false;
    if (SITE.FORM_ENDPOINT) {
      try {
        const fd = new FormData();
        fd.append("type", "quote"); fd.append("reference", ref);
        Object.entries(d).forEach(([k, v]) => fd.append(k, v));
        fd.append("_replyto", d.email); fd.append("_subject", `Quote request ${ref}: ${d.services}`);
        files.forEach((fl, i) => fd.append("file" + (i + 1), fl));
        const r = await fetch(SITE.FORM_ENDPOINT, { method: "POST", body: fd, headers: { Accept: "application/json" } });
        sent = r.ok;
      } catch { sent = false; }
    }
    setSending(false);
    const text = `MYLAR MONKEY QUOTE REQUEST ${ref}\n` + Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${NICE[k] || k}: ${v}`).join("\n");
    setDone({ ref, text, sent, name: d.name.split(" ")[0], reply: d.reply_via });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const Chips = ({ g }: { g: Group }) => (
    <div className="chips sm">
      {GROUPS[g].map(v => <button type="button" key={v} className={"chip" + (chips[g].includes(v) ? " on" : "")} aria-pressed={chips[g].includes(v)} onClick={() => toggleChip(g, v)}>{v}</button>)}
    </div>
  );
  const fld = (k: keyof Fields) => ({ value: f[k], onChange: set(k), className: "f" + (bad.has(k) ? " bad" : "") });

  return (
    <div className="quote-page">
      <section className="qhero">
        <div className="wrap">
          <div className="crumbs"><Link to="/">Home</Link> / Get a Quote</div>
          <span className="eyebrow">Mylar Monkey // quote request · spec sheet</span>
          <h1 className="h1" style={{ marginTop: 14 }}>Get a <span className="lime">quote</span></h1>
          <p className="lead">Tell us exactly what you're building: premade bags, custom design, printing, apparel or animation. The more spec you give us, the sharper the number.</p>
          <div className="status"><i /> Send your brief any time. We reply by Instagram, email or WhatsApp.</div>
          {!done && <p className="mute" style={{ fontSize: 13, marginTop: 22 }}>Start with what you need, your name and email. Add sizes, quantities and delivery details if you know them; we can confirm the rest with you.</p>}
        </div>
      </section>

      <div className="wrap layout">
        {done ? (
          <div className="blk doneview show">
            <h2>[ ✓ ] Request ready</h2>
            <h3 className="h2" style={{ fontSize: "clamp(26px,5vw,38px)" }}>Thanks, <span className="lime">{done.name || "friend"}</span>!</h3>
            <p className="lead" style={{ marginTop: 10 }}>{done.sent
              ? `Your request${files.length ? " and files are" : " is"} with the team. We'll reply by ${done.reply.toLowerCase()} soon.`
              : `Last step: send this to us so we can price it up. Email it, or paste it in our Instagram DM${files.length ? ", and attach your files there too." : "."}`}</p>
            <p className="ref">Reference {done.ref}</p>
            <pre>{done.text}</pre>
            <div className="btns">
              {!done.sent && <>
                <a className="btn" href={`mailto:${SITE.EMAIL}?subject=${encodeURIComponent("Quote request " + done.ref)}&body=${encodeURIComponent(done.text)}`}>Email it to us →</a>
                <button className="btn ghost" onClick={async () => {
                  try { await navigator.clipboard.writeText(done.text); toast("Copied. Paste it in the DM ✓"); } catch { toast("Copy the text above into the DM"); }
                  setTimeout(() => window.open(SITE.DM_URL, "_blank"), 600);
                }}>Copy &amp; DM on Instagram</button>
              </>}
              <Link className="btn ghost" to="/">Back to home</Link>
            </div>
          </div>
        ) : (
          <form ref={formRef} id="qf" noValidate onSubmit={submit}>
            {/* 01 PROJECT */}
            <div className={"blk" + (s1 ? " done" : "")} id="b1">
              <h2>[ 01 ] The project <span className="ok">✓ done</span></h2>
              <span className="lab">Service required <em>*</em> <small>· select all that apply</small></span>
              <div className={"chips svc" + (bad.has("svc") ? " bad" : "")}>
                {SERVICES.map(s => (
                  <button type="button" key={s.id} className={"chip" + (svcs.has(s.id) ? " on" : "")} aria-pressed={svcs.has(s.id)} onClick={() => toggleSvc(s.id)}>
                    <span>{s.icon}</span>{s.label}<small>{s.sub}</small></button>
                ))}
              </div>

              {svcs.has("premades") && <div className="svc-panel show">
                <b>🛍️ Premade bags</b><p className="hint">Pick a collection and flavor. You can also order straight from the <Link className="lime" to="/premades">premade vault</Link>.</p>
                <div className="row c3">
                  <div><label className="lab" htmlFor="pmSet">Collection</label>
                    <select id="pmSet" {...fld("pmSet")} onChange={e => setF(x => ({ ...x, pmSet: e.target.value, pmFlavor: "" }))}>
                      <option value="">Choose…</option>
                      {sets.map(c => <option key={c.id} value={c.id}>{c.name} ({money(priceOf(c))})</option>)}
                    </select></div>
                  <div><label className="lab" htmlFor="pmFlavor">Flavor / design</label>
                    <select id="pmFlavor" {...fld("pmFlavor")}>
                      <option value="">{pmSet ? "Choose a flavor…" : "Choose a collection first"}</option>
                      {pmSet?.items.map((it, i) => <option key={it.img}>{it.name} ({code(pmSet, i)})</option>)}
                    </select></div>
                  <div><label className="lab" htmlFor="pmPacks">Packs of 128</label><input id="pmPacks" type="number" min={1} inputMode="numeric" {...fld("pmPacks")} /></div>
                </div>
              </div>}

              {svcs.has("design") && <div className="svc-panel show">
                <b>🎨 Custom design</b><p className="hint">From $20 per bag design, with free mockups and a free all-in-one menu.</p>
                <span className="lab">What should we design?</span><Chips g="design_items" />
                <div className="row c2">
                  <div><label className="lab" htmlFor="dCount">Number of designs / flavors</label><input id="dCount" placeholder="e.g. 4 flavors" {...fld("dCount")} /></div>
                  <div><label className="lab" htmlFor="dStyle">Style references</label><input id="dStyle" placeholder="e.g. cartoon, retro, cereal-box vibe" {...fld("dStyle")} /></div>
                </div>
              </div>}

              {svcs.has("printing") && <div className="svc-panel show">
                <b>🖨️ Custom printing</b><p className="hint">128 double-sided bags, $199 shipped in 3–5 business days. Holo finish is available on bags only.</p>
                <span className="lab">What should we print?</span><Chips g="print_items" />
                <div className="row c3">
                  <div><label className="lab" htmlFor="pSize">Sizes</label><input id="pSize" placeholder="e.g. 3.5g / 7g / 28g" {...fld("pSize")} /></div>
                  <div><label className="lab" htmlFor="pQty">Quantities</label><input id="pQty" placeholder="e.g. 2 packs (256 bags)" {...fld("pQty")} /></div>
                  <div><label className="lab" htmlFor="pVar">Number of variants</label><input id="pVar" placeholder="e.g. 4 designs" {...fld("pVar")} /></div>
                </div>
                <span className="lab">Artwork</span><Chips g="print_art" />
              </div>}

              {svcs.has("tshirts") && <div className="svc-panel show">
                <b>👕 T-shirts &amp; merch</b><p className="hint">Tell us the garments, print spots and size breakdown.</p>
                <span className="lab">Garments</span><Chips g="garments" />
                <span className="lab">Print spots</span><Chips g="print_spots" />
                <div className="row c3">
                  <div><label className="lab" htmlFor="tMethod">Print method</label><select id="tMethod" {...fld("tMethod")}><option>Not sure, recommend one</option><option>DTF</option><option>Screen printing</option></select></div>
                  <div><label className="lab" htmlFor="tQty">Total quantity</label><input id="tQty" placeholder="e.g. 50" inputMode="numeric" {...fld("tQty")} /></div>
                  <div><label className="lab" htmlFor="tColor">Garment colors</label><input id="tColor" placeholder="e.g. black, white" {...fld("tColor")} /></div>
                </div>
                <label className="lab" htmlFor="tSizes">Size breakdown</label><input id="tSizes" placeholder="e.g. S 5 · M 15 · L 15 · XL 10 · 2XL 5" {...fld("tSizes")} />
              </div>}

              {svcs.has("animation") && <div className="svc-panel show">
                <b>🎬 Animation</b><p className="hint">3D mascot reels, product promos, logo animations and ad packs.</p>
                <span className="lab">Video type</span><Chips g="video_types" />
                <div className="row c3">
                  <div><label className="lab" htmlFor="aLen">Length</label><select id="aLen" {...fld("aLen")}><option>Not sure</option><option>Up to 15s</option><option>15–30s</option><option>30–60s</option><option>60s+</option></select></div>
                  <div><label className="lab" htmlFor="aNum">Number of videos</label><input id="aNum" placeholder="e.g. 3" inputMode="numeric" {...fld("aNum")} /></div>
                  <div><label className="lab" htmlFor="aPlat">Platforms</label><input id="aPlat" placeholder="Instagram, TikTok…" {...fld("aPlat")} /></div>
                </div>
                <label className="lab" htmlFor="aChar">Characters / mascot</label><input id="aChar" placeholder="Do you have a mascot? Describe it or upload it below" {...fld("aChar")} />
              </div>}

              <label className="lab" htmlFor="desc" style={{ marginTop: 20 }}>Detailed project description <em>*</em></label>
              <textarea id="desc" maxLength={4000} placeholder="What are we making? Product type, flavors, style references, finishes (gloss / matte / holographic), compliance symbols, deadlines to be aware of…" {...fld("desc")} />
              <div className="count">{f.desc.length} / 4000</div>
              <div className="row c2">
                <div><label className="lab" htmlFor="deadline">Needed by <small>(optional)</small></label><input id="deadline" type="date" {...fld("deadline")} /></div>
                <div><label className="lab" htmlFor="budget">Budget <small>(optional)</small></label>
                  <select id="budget" {...fld("budget")}><option value="">Choose a range…</option><option>Under $200</option><option>$200 – $500</option><option>$500 – $1,000</option><option>$1,000 – $2,500</option><option>$2,500+</option><option>Not sure yet</option></select></div>
              </div>
            </div>

            {/* 02 FILES */}
            <div className={"blk" + (s2 ? " done" : "")} id="b2">
              <h2>[ 02 ] Files &amp; artwork <span className="ok">✓ added</span></h2>
              <label className={"drop" + (drag ? " drag" : "")}
                onDragEnter={e => { e.preventDefault(); setDrag(true); }} onDragOver={e => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}>
                <input type="file" multiple accept="image/*,.pdf,.ai,.eps,.svg,.psd,.zip" onChange={e => { addFiles(e.target.files); e.target.value = ""; }} />
                <div className="ico">⬆</div>
                <div><b>Upload logo, QR, artwork or references</b><small>PNG, JPG, SVG, PDF, AI, PSD, ZIP · up to 10 files, 15MB each</small></div>
              </label>
              <div className="files">
                {files.map((fl, i) => (
                  <div className="file" key={fl.name + i}>
                    <div className="th" style={previews[i] ? { backgroundImage: `url('${previews[i]}')` } : undefined}>{previews[i] ? "" : (fl.name.split(".").pop() || "").toUpperCase()}</div>
                    <span className="nm">{fl.name}</span><small>{(fl.size / 1048576).toFixed(1)}MB</small>
                    <button type="button" aria-label={`Remove ${fl.name}`} onClick={() => setFiles(files.filter((_, k) => k !== i))}>×</button>
                  </div>
                ))}
              </div>
              <label className="lab" htmlFor="qr">QR code link <small>(optional, we'll make the QR)</small></label>
              <input id="qr" type="url" inputMode="url" placeholder="https://your-link.com" {...fld("qr")} />
            </div>

            {/* 03 DETAILS */}
            <div className={"blk" + (s3 ? " done" : "")} id="b3">
              <h2>[ 03 ] Your details <span className="ok">✓ done</span></h2>
              <div className="row c2">
                <div><label className="lab" htmlFor="name">Name / nickname <em>*</em></label><input id="name" autoComplete="name" {...fld("name")} /></div>
                <div><label className="lab" htmlFor="brand">Brand name <small>(optional)</small></label><input id="brand" autoComplete="organization" {...fld("brand")} /></div>
                <div><label className="lab" htmlFor="email">Email <em>*</em></label><input id="email" type="email" inputMode="email" autoComplete="email" {...fld("email")} /></div>
                <div><label className="lab" htmlFor="phone">Phone / WhatsApp <small>(optional)</small></label><input id="phone" type="tel" inputMode="tel" autoComplete="tel" {...fld("phone")} /></div>
                <div><label className="lab" htmlFor="ig">Instagram <small>(optional)</small></label><input id="ig" placeholder="@yourbrand" {...fld("ig")} /></div>
                <div><label className="lab" htmlFor="pref">Best way to reply</label><select id="pref" {...fld("pref")}><option>Email</option><option>Instagram DM</option><option>WhatsApp</option></select></div>
              </div>
            </div>

            {/* 04 DELIVERY */}
            <div className={"blk" + (s4 ? " done" : "")} id="b4">
              <h2>[ 04 ] Delivery <span className="ok">✓ done</span></h2>
              <label className="lab" htmlFor="a1">Street address <small>(optional)</small></label>
              <input id="a1" placeholder="House / unit number and street" autoComplete="address-line1" {...fld("a1")} />
              <label className="lab" htmlFor="a2">Address line 2 <small>(optional)</small></label>
              <input id="a2" placeholder="Building, floor, company…" autoComplete="address-line2" {...fld("a2")} />
              <div className="row c3">
                <div><label className="lab" htmlFor="city">City / town</label><input id="city" autoComplete="address-level2" {...fld("city")} /></div>
                <div><label className="lab" htmlFor="state">State / region</label><input id="state" autoComplete="address-level1" {...fld("state")} /></div>
                <div><label className="lab" htmlFor="zip">Postcode / ZIP</label><input id="zip" autoComplete="postal-code" {...fld("zip")} /></div>
              </div>
              <label className="lab" htmlFor="country">Country</label>
              <select id="country" autoComplete="country-name" {...fld("country")}><option value="">Select country…</option>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</select>
            </div>

            <div className="submit">
              <button className="btn" type="submit" id="send" disabled={sending}>{sending ? "Sending…" : <>Request quote <span className="arr">↗</span></>}</button>
              <span className="mute" style={{ fontSize: 13 }}>Takes about a minute. No payment needed.</span>
            </div>
            {err && <div className="err" style={{ display: "block" }}>{err}</div>}
            <p className="fine">Quotes go straight to the Mylar Monkey team, and we reply using the contact details you give. We only use your details to respond to your request.</p>
          </form>
        )}

        {!done && (
          <aside className="sum">
            <div className="card">
              <h3>Your request</h3>
              <div className="meter"><i style={{ width: pct + "%" }} /></div>
              <div className="pct">{pct}% complete</div>
              <ul>
                <li className={s1 ? "ok" : ""}><i>1</i><a href="#b1"><b>Project</b>
                  <div className="picked">{svcs.size ? [...svcs].map(s => <span key={s}>{LABEL[s]}</span>) : <span style={{ background: "none", color: "var(--mute)", padding: 0 }}>Pick a service</span>}</div></a></li>
                <li className={s2 ? "ok" : ""}><i>2</i><a href="#b2"><b>Files</b> <span className="mute">· optional</span></a></li>
                <li className={s3 ? "ok" : ""}><i>3</i><a href="#b3"><b>Your details</b></a></li>
                <li className={s4 ? "ok" : ""}><i>4</i><a href="#b4"><b>Delivery</b> <span className="mute">· optional</span></a></li>
              </ul>
              <button className="btn" style={{ width: "100%" }} form="qf" type="submit">Request quote <span className="arr">↗</span></button>
              <p className="help">Rather chat? <a href={SITE.DM_URL} target="_blank" rel="noopener">DM @mylar.monkey</a></p>
            </div>
          </aside>
        )}
      </div>

      {!done && <div className="mbar"><div className="meter"><i style={{ width: pct + "%" }} /></div><small>{pct}%</small>
        <button className="btn sm" form="qf" type="submit">Request quote ↗</button></div>}
    </div>
  );
}
