import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CATEGORIES, COLLECTIONS, type Collection } from "../data/collections";
import { SITE } from "../data/site";
import { OrderSheet } from "../components/OrderSheet";
import { SearchIcon } from "../components/Icons";
import { useToast } from "../components/Toast";
import { code, designImg, money, norm, priceOf } from "../lib/format";
import { useMeta } from "../lib/useMeta";
import "../styles/premades.css";

const PAGE = 24;
const CAT = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
const catLabel = (id: string) => (CAT[id] ? `${CAT[id].emoji} ${CAT[id].name}` : id);
type Sort = "featured" | "new" | "az" | "most";

// search index, built once
const INDEX = COLLECTIONS.map((c, i) => ({
  c, i, xmas: c.cat === "christmas",
  all: norm([c.name, c.prefix, CAT[c.cat]?.name ?? c.cat, ...c.items.map((it, k) => `${it.name} ${code(c, k)}`)].join(" ")),
}));
const FLAVORS = COLLECTIONS.flatMap(c => c.items.map((it, k) => ({ c, k, it, code: code(c, k), s: norm(`${it.name} ${code(c, k)} ${c.name}`) })));
const TOTAL = COLLECTIONS.reduce((n, c) => n + c.items.length, 0);

/** Highlights search words inside text */
function Hl({ text, terms }: { text: string; terms: string[] }) {
  const t = terms.filter(x => x.length > 1);
  if (!t.length) return <>{text}</>;
  const re = new RegExp("(" + t.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "ig");
  return <>{text.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>))}</>;
}

function Snow() {
  const flakes = useMemo(() => Array.from({ length: 22 }, () => ({
    ch: Math.random() > 0.5 ? "❄" : "•", left: Math.random() * 100, size: 6 + Math.random() * 11, dur: 6 + Math.random() * 8, delay: -Math.random() * 12,
  })), []);
  return <div className="snow">{flakes.map((f, i) => <i key={i} style={{ left: f.left + "%", fontSize: f.size, animationDuration: f.dur + "s", animationDelay: f.delay + "s" }}>{f.ch}</i>)}</div>;
}

export function Premades() {
  useMeta("Premade Design Vault · Mylar Monkey", "Search premade custom-print mylar bag collections. Pick a flavor, upload your logo + QR. 128 bags, $199 shipped in 3–5 business days.");
  const toast = useToast();
  const { hash } = useLocation();
  const navigate = useNavigate();

  // the link hash is the source of truth: #cat=candy · #q=mango · #c=cereal-box
  const hp = new URLSearchParams(hash.slice(1));
  const cat = CAT[hp.get("cat") ?? ""] ? hp.get("cat")! : "all";
  const q = hp.get("q") ?? "";
  const openId = hp.get("c");
  const open = COLLECTIONS.find(c => c.id === openId) ?? null;
  const [flavorPick, setFlavorPick] = useState<number | null>(null);

  const setHash = useCallback((next: { cat?: string; q?: string; c?: string | null }) => {
    const p = new URLSearchParams();
    const c = next.c === undefined ? openId : next.c;
    if (c) p.set("c", c);
    else {
      const k = next.cat ?? cat, s = next.q ?? q;
      if (k !== "all") p.set("cat", k);
      if (s) p.set("q", s);
    }
    const h = p.toString();
    navigate({ hash: h ? "#" + h : "" }, { replace: true });
  }, [cat, q, openId, navigate]);

  // search box (debounced into the hash)
  const [qInput, setQInput] = useState(q);
  useEffect(() => { setQInput(q); }, [q]);
  useEffect(() => {
    if (qInput.trim() === q) return;
    const t = window.setTimeout(() => setHash({ q: qInput.trim() }), 140);
    return () => window.clearTimeout(t);
  }, [qInput, q, setHash]);

  const [sort, setSort] = useState<Sort>("featured");
  const [limit, setLimit] = useState(PAGE);
  const [flavorLimit, setFlavorLimit] = useState(21);
  const terms = useMemo(() => norm(q).split(" ").filter(Boolean), [q]);
  useEffect(() => { setLimit(PAGE); setFlavorLimit(21); }, [cat, q, sort]);

  const matches = (all: string) => terms.every(t => all.includes(t));
  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    INDEX.forEach(x => { if (!terms.length || matches(x.all)) m[x.c.cat] = (m[x.c.cat] || 0) + 1; });
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [terms]);
  const list = useMemo(() => {
    const arr = INDEX.filter(x => (cat === "all" || x.c.cat === cat) && (!terms.length || matches(x.all)));
    const by: Record<Sort, (a: typeof arr[0], b: typeof arr[0]) => number> = {
      featured: (a, b) => +b.xmas - +a.xmas || +!!b.c.isNew - +!!a.c.isNew || a.i - b.i,
      new: (a, b) => +b.xmas - +a.xmas || +!!b.c.isNew - +!!a.c.isNew || b.i - a.i,
      az: (a, b) => +b.xmas - +a.xmas || a.c.name.localeCompare(b.c.name),
      most: (a, b) => +b.xmas - +a.xmas || b.c.items.length - a.c.items.length,
    };
    return arr.sort(by[sort]).map(x => x.c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, terms, sort]);
  const hits = useMemo(() => (terms.length ? FLAVORS.filter(f => (cat === "all" || f.c.cat === cat) && terms.every(t => f.s.includes(t))) : []), [terms, cat]);

  // infinite scroll
  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinel.current; if (!el) return;
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) setLimit(l => (l < list.length ? l + PAGE : l)); }, { rootMargin: "800px 0px" });
    io.observe(el); return () => io.disconnect();
  }, [list.length]);

  // keep the selected category chip in view
  const chipsRef = useRef<HTMLDivElement>(null);
  useEffect(() => { chipsRef.current?.querySelector(".chip.on")?.scrollIntoView({ inline: "center", block: "nearest" }); }, [cat]);

  // back to top
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const f = () => setShowTop(window.scrollY > 900);
    window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, []);

  const finder = useRef<HTMLDivElement>(null);
  const xfeat = useRef<HTMLDivElement>(null);
  const scrollUp = () => {
    const anchor = xfeat.current ?? finder.current; if (!anchor) return;
    const y = anchor.getBoundingClientRect().top + window.scrollY - (finder.current?.offsetHeight ?? 0) - 70;
    if (window.scrollY > y) window.scrollTo({ top: y });
  };
  const pickCat = (k: string) => { setHash({ cat: k }); scrollUp(); };
  const reset = () => { setQInput(""); navigate({ hash: "" }, { replace: true }); scrollUp(); };
  const openSet = (c: Collection, k: number | null) => {
    if (!c.items.length) { toast("This set is dropping soon"); return; }
    setFlavorPick(k); setHash({ c: c.id });
  };
  const closeSet = useCallback(() => { setFlavorPick(null); setHash({ c: null }); }, [setHash]);

  const xmasSets = COLLECTIONS.filter(c => c.cat === "christmas");
  const xmasPrices = new Set(xmasSets.map(priceOf));
  const xmasItems = xmasSets.flatMap(c => c.items.map((it, k) => ({ c, k, it })));
  const showX = !terms.length && (cat === "all" || cat === "christmas");
  const catName = cat === "all" ? "All collections" : catLabel(cat);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="vault-page">
      <div className="hazard" />
      <div className="ticker"><span>128 BAGS <b>✦</b> $199 SHIPPED <b>✦</b> 🎄 CHRISTMAS SETS ONLY $179 <b>✦</b> UPLOAD YOUR LOGO + QR <b>✦</b> DELIVERED IN 3-5 BUSINESS DAYS <b>✦</b> CHRISTMAS PREMADES PINNED AT THE TOP <b>✦</b> NEW SETS EVERY WEEK <b>✦</b></span></div>

      <section className="hero">
        <div className="crumbs"><Link to="/">Home</Link> / Premades</div>
        <h1>Premade <span>Vault</span></h1>
        <div className="vsub">Pick · Add logo + QR · We print</div>
        <div className="deal">{money(SITE.DEFAULT_PRICE)} SHIPPED <small>128 BAGS<br />+ LOGO &amp; QR</small></div>
        <div className="vault"><b>{COLLECTIONS.length}</b> collections · <b>{TOTAL}</b> designs · delivered in 3–5 days</div>
      </section>

      <div className="finder" ref={finder}>
        <div className="srow">
          <label className={"sbox" + (qInput ? " has" : "")}>
            <SearchIcon />
            <input type="search" enterKeyHint="search" autoComplete="off" placeholder="Search flavors & sets" aria-label="Search designs"
              value={qInput} onChange={e => setQInput(e.target.value)} onKeyDown={e => e.key === "Enter" && (e.target as HTMLInputElement).blur()} />
            <button className="clr" type="button" aria-label="Clear search" onClick={() => { setQInput(""); setHash({ q: "" }); }}>×</button>
          </label>
          <select className="sort" aria-label="Sort" value={sort} onChange={e => { setSort(e.target.value as Sort); scrollUp(); }}>
            <option value="featured">Featured</option><option value="new">Newest</option><option value="az">A–Z</option><option value="most">Most flavors</option>
          </select>
        </div>
        <div className="chips" role="tablist" aria-label="Categories" ref={chipsRef}>
          <button className={"chip" + (cat === "all" ? " on" : "")} role="tab" aria-selected={cat === "all"} onClick={() => pickCat("all")}>🐒 All <em>{total}</em></button>
          {CATEGORIES.map(k => {
            const n = counts[k.id] || 0;
            const soon = k.id === "christmas" && !xmasSets.length;
            return (
              <button key={k.id} role="tab" aria-selected={cat === k.id} disabled={!n && !soon}
                className={"chip" + (k.id === "christmas" ? " xmas" : "") + (cat === k.id ? " on" : "")} onClick={() => pickCat(k.id)}>
                {k.emoji} {k.name} <em>{soon ? "soon" : n}</em></button>
            );
          })}
        </div>
      </div>

      <div className="wrapv">
        {showX && (
          <section className="xfeat" ref={xfeat}>
            <Snow />
            <div className="hd">
              <div><h2>CHRISTMAS <span>PREMADES</span></h2>
                <p>{xmasItems.length ? `${xmasItems.length} holiday designs · 128 bags ${xmasPrices.size > 1 ? "from " : ""}${money(Math.min(...xmasPrices))} shipped. Lock yours in before the rush.` : "Holiday sets dropping soon."}</p></div>
              {xmasItems.length > 0 && cat !== "christmas" && <button className="all" onClick={() => pickCat("christmas")}>See all →</button>}
            </div>
            <div className="rail">
              {xmasItems.length ? xmasItems.slice(0, 16).map(f => (
                <button key={f.c.id + f.k} className="fl" onClick={() => openSet(f.c, f.k)}>
                  <img src={designImg(f.it.img)} alt="" loading="lazy" /><div>{f.it.name}<small>{code(f.c, f.k)}</small></div></button>
              )) : ["🎁 Candy Cane", "🍪 Gingerbread", "☕ Hot Cocoa", "⛄ Sugar Cookie", "🍬 Peppermint"].map(t => {
                const [e, ...n] = t.split(" ");
                return <div className="soon" key={t}><div><div className="gift">{e}</div><b>{n.join(" ")}</b><span>dropping soon</span></div></div>;
              })}
            </div>
          </section>
        )}

        <div className="status">
          {terms.length || cat !== "all"
            ? <><span><b>{list.length}</b> collection{list.length !== 1 ? "s" : ""}{q && <> for “<b>{q}</b>”</>} · {catName}</span><button onClick={reset}>Clear</button></>
            : <span><b>{list.length}</b> collections · {TOTAL} designs</span>}
        </div>

        {hits.length > 0 && <>
          <h2 className="sec">FLAVORS <span>{hits.length} match{hits.length > 1 ? "es" : ""}</span></h2>
          <div className="fgrid2">
            {hits.slice(0, flavorLimit).map(f => (
              <button className="fl" key={f.code} onClick={() => openSet(f.c, f.k)}>
                <img src={designImg(f.it.img)} alt="" loading="lazy" decoding="async" />
                <div><Hl text={f.it.name} terms={terms} /><small>{f.c.name} · {f.code}</small></div></button>
            ))}
          </div>
          {hits.length > flavorLimit && <button className="more" onClick={() => setFlavorLimit(l => l + 21)}>Show {Math.min(21, hits.length - flavorLimit)} more flavors</button>}
        </>}

        {terms.length > 0 && list.length > 0 && <h2 className="sec">COLLECTIONS <span>{list.length}</span></h2>}
        <div className="cgrid">
          {list.slice(0, limit).map(c => {
            const pics = c.items.slice(0, 3);
            const fan = [pics[1], pics[2], pics[0]].filter(Boolean);
            return (
              <button key={c.id} className={"cc" + (c.cat === "christmas" ? " xmas" : "")} onClick={() => openSet(c, null)}>
                {c.isNew && <span className="new">NEW</span>}
                <div className="fan">{fan.length ? fan.map(p => <img key={p.img} src={designImg(p.img)} alt="" loading="lazy" decoding="async" />) : <div className="fph">{CAT[c.cat]?.emoji ?? "🐒"}</div>}</div>
                <div className="ct"><div className="cat">{catLabel(c.cat)}</div>
                  <h3><Hl text={c.name} terms={terms} /></h3>
                  <div className="n">{c.items.length ? `${c.items.length} flavors · ${money(priceOf(c))}` : "Dropping soon"}</div></div>
              </button>
            );
          })}
        </div>
        <div className="sentinel" ref={sentinel} />
        {!list.length && !hits.length && !(cat === "christmas" && !terms.length) && (
          <div className="empty" style={{ display: "block" }}><b>NO MATCHES</b>Try another flavor, or{" "}
            <button onClick={reset} style={{ color: "var(--lime)", textDecoration: "underline", fontWeight: 700 }}>see everything</button></div>
        )}

        <section className="how" aria-label="How it works">
          <div className="step"><b>01</b><h3>FIND YOUR SET</h3><p>Search a flavor or tap a category, then open any collection.</p></div>
          <div className="step"><b>02</b><h3>UPLOAD LOGO + QR</h3><p>Pick your flavor, drop your logo and QR (or paste a link).</p></div>
          <div className="step"><b>03</b><h3>WE PRINT &amp; SHIP</h3><p>128 printed bags, $199 shipped, at your door in 3–5 business days.</p></div>
        </section>
      </div>

      <button className={"totop" + (showTop ? " show" : "")} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
      {open && <OrderSheet c={open} startFlavor={flavorPick} onClose={closeSet} />}
    </div>
  );
}
