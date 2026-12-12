import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, type Collection } from "../data/collections";
import { SITE } from "../data/site";
import { code, designImg, linkOk, money, priceOf, refId } from "../lib/format";
import { makeTicket, orderMessage, type Order } from "../lib/ticket";
import { ShareIcon } from "./Icons";
import { useToast } from "./Toast";

const MAX_FLAVORS = 1; // 2, 4… lets people mix flavors in one order
const MAX_PACKS = 20;
const MAX_MB = 15;
const catName = (id: string) => { const k = CATEGORIES.find(x => x.id === id); return k ? `${k.emoji} ${k.name}` : id; };

type Props = { c: Collection; startFlavor: number | null; onClose: () => void };

function Upload({ label, kind, file, onFile }: { label: string; kind: "logo" | "qr"; file: File | null; onFile: (f: File | null) => void }) {
  const toast = useToast();
  const url = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  const name = file ? (file.name.length > 26 ? file.name.slice(0, 24) + "…" : file.name) : `Tap to upload ${label}`;
  return (
    <label className={`drop ${kind === "qr" ? "qr" : ""} ${file ? "has" : ""}`}>
      <input type="file" accept="image/*" onChange={e => {
        const f = e.target.files?.[0]; if (!f) return;
        if (f.size > MAX_MB * 1024 * 1024) { toast(`File too big. Max ${MAX_MB}MB`); e.target.value = ""; return; }
        onFile(f);
      }} />
      <div className="thumb" style={url ? { backgroundImage: `url("${url}")` } : undefined}>{!url && <>YOUR<br />{kind === "qr" ? "QR" : "LOGO"}</>}</div>
      <div><b>{name}</b><small>{file ? `Tap to change ${label}` : kind === "qr" ? "PNG · JPG · max 15MB" : "PNG · JPG · SVG · max 15MB"}</small></div>
    </label>
  );
}

export function OrderSheet({ c, startFlavor, onClose }: Props) {
  const toast = useToast();
  const [sel, setSel] = useState<number[]>(startFlavor !== null ? [startFlavor] : []);
  const [logo, setLogo] = useState<File | null>(null);
  const [qr, setQr] = useState<File | null>(null);
  const [qrLink, setQrLink] = useState("");
  const [packs, setPacks] = useState(1);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [bad, setBad] = useState<Set<string>>(new Set());
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | { o: Order; sent: boolean; ticket: string; blob: Blob | null }>(null);
  const body = useRef<HTMLDivElement>(null);

  // new collection or flavor picked from outside → update selection
  useEffect(() => { setSel(startFlavor !== null ? [startFlavor] : []); }, [c.id, startFlavor]);
  useEffect(() => { document.body.classList.add("lock"); return () => document.body.classList.remove("lock"); }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k);
  }, [onClose]);

  const price = priceOf(c);
  const xmas = c.cat === "christmas";
  const toggle = (i: number) => setSel(s => {
    if (s.includes(i)) return s.filter(x => x !== i);
    if (MAX_FLAVORS === 1) return [i];
    if (s.length < MAX_FLAVORS) return [...s, i];
    toast(`Max ${MAX_FLAVORS} flavors per order`); return s;
  });
  const clearBad = (k: string) => setBad(b => { const n = new Set(b); n.delete(k); return n; });

  async function share() {
    const url = `${location.origin}${import.meta.env.BASE_URL}premades#c=${c.id}`;
    try { if (navigator.share) { await navigator.share({ title: "Mylar Monkey · " + c.name, url }); return; } } catch { return; }
    try { await navigator.clipboard.writeText(url); toast("Link copied ✓"); } catch { toast(url); }
  }

  async function place() {
    const errs: [string, string][] = [];
    if (!sel.length) errs.push(["flavor", "Pick a flavor"]);
    if (!logo) errs.push(["logo", "Upload your logo"]);
    if (!qr && !linkOk(qrLink)) errs.push(["qr", "Add your QR image or link"]);
    if (!name.trim()) errs.push(["name", "Add your name / brand"]);
    if (!contact.trim()) errs.push(["contact", "Add your Instagram or phone"]);
    if (errs.length) {
      setBad(new Set(errs.map(e => e[0])));
      setErr("⚠ " + errs.map(e => e[1]).join(" · "));
      document.getElementById("ob-" + errs[0][0])?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setErr("");
    const o: Order = {
      id: refId("MM"), collection: c.name, flavors: sel.map(i => `${c.items[i].name} (${code(c, i)})`),
      flavorImgs: sel.map(i => designImg(c.items[i].img)), packs, bags: packs * SITE.BAGS_PER_PACK, total: packs * price,
      qrLink: qrLink.trim(), name: name.trim(), contact: contact.trim(), email: email.trim(), notes: notes.trim(),
    };
    setSending(true);
    if (SITE.ORDER_API) {
      // Pay online: the backend saves the order + files and sends us to Stripe Checkout.
      try {
        const fd = new FormData();
        Object.entries({ collection_id: c.id, flavor: String(sel[0]), packs: String(packs), name: o.name, contact: o.contact,
          email: o.email, notes: o.notes, qr_link: o.qrLink }).forEach(([k, v]) => fd.append(k, v));
        fd.append("logo", logo!); if (qr) fd.append("qr", qr);
        const r = await fetch(SITE.ORDER_API, { method: "POST", body: fd });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.url) { location.href = j.url; return; }
        setErr("⚠ " + (j.error || "Couldn't start checkout. Please try again."));
      } catch { setErr("⚠ Couldn't reach checkout. Check your connection and try again."); }
      setSending(false);
      return;
    }
    let sent = false;
    if (SITE.FORM_ENDPOINT) {
      try {
        const fd = new FormData();
        Object.entries({ type: "premade order", order_id: o.id, collection: o.collection, flavors: o.flavors.join(", "), packs: String(o.packs),
          bags: String(o.bags), total: money(o.total), qr_link: o.qrLink || "(uploaded image)", name: o.name, contact: o.contact, email: o.email, notes: o.notes })
          .forEach(([k, v]) => fd.append(k, v));
        if (o.email) fd.append("_replyto", o.email);
        fd.append("logo", logo!); if (qr) fd.append("qr", qr);
        const r = await fetch(SITE.FORM_ENDPOINT, { method: "POST", body: fd, headers: { Accept: "application/json" } });
        sent = r.ok;
      } catch { sent = false; }
    }
    let ticket = "", blob: Blob | null = null;
    try {
      const cv = await makeTicket(o, logo, qr);
      ticket = cv.toDataURL("image/jpeg", 0.9);
      blob = await new Promise<Blob | null>(r => cv.toBlob(r, "image/jpeg", 0.9));
    } catch { /* ticket is optional */ }
    setSending(false);
    setDone({ o, sent, ticket, blob });
    body.current?.scrollTo(0, 0);
  }

  const files = done ? [done.blob && new File([done.blob], `mylar-monkey-order-${done.o.id}.jpg`, { type: "image/jpeg" }), logo, qr].filter(Boolean) as File[] : [];
  const canShare = !!(done && navigator.canShare && navigator.canShare({ files }));
  const copyAndDM = async () => {
    try { await navigator.clipboard.writeText(orderMessage(done!.o)); toast("Order copied. Paste it in the DM ✓"); } catch { toast("Mention order #" + done!.o.id + " in your DM"); }
    setTimeout(() => window.open(SITE.DM_URL, "_blank"), 600);
  };

  const pick = sel.length ? c.items[sel[0]] : null;
  return (
    <div className="sheet open">
      <div className="dim" onClick={onClose} />
      <div className={"panel" + (xmas ? " xmas" : "")} role="dialog" aria-modal="true" aria-labelledby="oTitle">
        <div className="shd"><span className="grab" />
          <div className="ttl"><h3 id="oTitle">{c.name}</h3>
            <p><b>{catName(c.cat)}</b> · {c.items.length} flavors · {SITE.BAGS_PER_PACK} bags {money(price)}</p></div>
          <button className="share" type="button" aria-label="Share this collection" onClick={share}><ShareIcon /></button>
          <button className="x" aria-label="Close" onClick={onClose}>×</button>
        </div>

        <div className="pb" ref={body}>
          {!done ? (
            <div>
              <div className={"blk" + (sel.length ? " done" : "")} id="ob-flavor">
                <h4><i>1</i> PICK YOUR FLAVOR <span className="ok">✓</span></h4>
                <p className="hint">{MAX_FLAVORS > 1 ? `Pick up to ${MAX_FLAVORS} flavors. Your bags get split across them.` : "Tap the flavor you want on your bags."}</p>
                {pick && <div className="preview"><img src={designImg(pick.img)} alt="" /><div><b>{sel.map(i => c.items[i].name).join(" + ")}</b><span>{sel.map(i => code(c, i)).join(" · ")}</span></div></div>}
                <div className={"fgrid" + (MAX_FLAVORS > 1 && sel.length >= MAX_FLAVORS ? " full" : "")}>
                  {c.items.map((it, i) => (
                    <button type="button" key={it.img} className={"fopt" + (sel.includes(i) ? " sel" : "")} aria-pressed={sel.includes(i)} onClick={() => { toggle(i); clearBad("flavor"); }}>
                      <img src={designImg(it.img)} alt="" loading="lazy" /><span>{it.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={"blk" + (logo ? " done" : "")} id="ob-logo">
                <h4><i>2</i> UPLOAD YOUR LOGO <span className="ok">✓</span></h4>
                <p className="hint">PNG with a transparent background works best.</p>
                <Upload label="logo" kind="logo" file={logo} onFile={f => { setLogo(f); clearBad("logo"); }} />
              </div>

              <div className={"blk" + (qr || linkOk(qrLink) ? " done" : "")} id="ob-qr">
                <h4><i>3</i> ADD YOUR QR <span className="ok">✓</span></h4>
                <p className="hint">Upload your QR image, or paste the link and we'll make the QR for you.</p>
                <Upload label="QR" kind="qr" file={qr} onFile={f => { setQr(f); clearBad("qr"); }} />
                <div className="or">or</div>
                <input className="field" type="url" inputMode="url" placeholder="https://your-link.com" value={qrLink} onChange={e => { setQrLink(e.target.value); clearBad("qr"); }} />
              </div>

              <div className="blk done">
                <h4><i>4</i> HOW MANY? <span className="ok">✓</span></h4>
                <div className="qty" style={{ marginTop: 12 }}>
                  <button type="button" aria-label="Fewer" onClick={() => setPacks(p => Math.max(1, p - 1))}>−</button>
                  <output>{packs}</output>
                  <button type="button" aria-label="More" onClick={() => setPacks(p => Math.min(MAX_PACKS, p + 1))}>+</button>
                  <div className="t">{packs * SITE.BAGS_PER_PACK} bags<br />{money(price)} per 128 bags</div>
                </div>
              </div>

              <div className={"blk" + (name.trim() && contact.trim() ? " done" : "")} id="ob-name">
                <h4><i>5</i> YOUR DETAILS <span className="ok">✓</span></h4>
                <p className="hint">So we can confirm your order and send a proof.</p>
                <div className="fields">
                  <div><label className="l" htmlFor="cName">Name / brand *</label>
                    <input className={"field" + (bad.has("name") ? " bad" : "")} id="cName" autoComplete="name" value={name} onChange={e => { setName(e.target.value); clearBad("name"); }} /></div>
                  <div id="ob-contact"><label className="l" htmlFor="cContact">Instagram @ or phone *</label>
                    <input className={"field" + (bad.has("contact") ? " bad" : "")} id="cContact" placeholder="@yourbrand" value={contact} onChange={e => { setContact(e.target.value); clearBad("contact"); }} /></div>
                  <div><label className="l" htmlFor="cEmail">Email</label>
                    <input className="field" id="cEmail" type="email" inputMode="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
                  <div><label className="l" htmlFor="cNotes">Notes</label>
                    <textarea className="field" id="cNotes" rows={2} placeholder="Anything we should know?" value={notes} onChange={e => setNotes(e.target.value)} /></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="done-view" style={{ display: "block" }}>
              <h3>ORDER <span>LOCKED IN</span></h3>
              <p>{done.sent
                ? <>Order <b>#{done.o.id}</b> received with your logo + QR. We'll message <b>{done.o.contact}</b> with a proof shortly.</>
                : <>Last step: send this ticket plus your logo and QR files in our DM so we can start your proof. Order <b>#{done.o.id}</b>.</>}</p>
              {done.ticket && <img className="ticket" src={done.ticket} alt="Your order ticket" />}
              <div className="btns" id="doneBtns">
                {!done.sent && <>
                  {canShare && <button className="btn" onClick={async () => {
                    try { await navigator.clipboard.writeText(orderMessage(done.o)); } catch { /* optional */ }
                    try { await navigator.share({ files, text: orderMessage(done.o) }); } catch { /* cancelled */ }
                  }}>SHARE TICKET + FILES →</button>}
                  <button className={"btn" + (canShare ? " ghost" : "")} onClick={copyAndDM}>COPY ORDER &amp; OPEN DM →</button>
                  {done.blob && <button className="btn ghost" onClick={() => {
                    const a = document.createElement("a"); a.href = URL.createObjectURL(done.blob!); a.download = `mylar-monkey-order-${done.o.id}.jpg`; a.click();
                  }}>SAVE TICKET IMAGE</button>}
                </>}
                <button className="btn ghost" onClick={onClose}>ORDER ANOTHER DESIGN</button>
              </div>
            </div>
          )}
        </div>

        {!done && <>
          {err && <div className="err" style={{ display: "block" }}>{err}</div>}
          <div className="pf">
            <div className="tot"><span>{money(packs * price)}</span><small>{packs * SITE.BAGS_PER_PACK} bags · shipped</small></div>
            <button className="go" disabled={sending} onClick={place}>{SITE.ORDER_API ? (sending ? "OPENING CHECKOUT…" : `PAY ${money(packs * price)} →`) : (sending ? "SENDING…" : "PLACE ORDER →")}</button>
          </div>
        </>}
      </div>
    </div>
  );
}
