import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, COLLECTIONS } from "../data/collections";
import { SITE } from "../data/site";
import { Ph } from "../components/Ph";
import { useToast } from "../components/Toast";
import { code, designImg, money, priceOf } from "../lib/format";
import { useMeta } from "../lib/useMeta";
import "../styles/home.css";

const sets = COLLECTIONS.filter(c => c.items.length);
// Christmas first, like the vault
const ordered = [...sets].sort((a, b) => Number(b.cat === "christmas") - Number(a.cat === "christmas"));
const totalDesigns = sets.reduce((n, c) => n + c.items.length, 0);

const FENCE = "M40 150V40l18-22 18 22v110zM150 150V30l18-22 18 22v120zM260 150V48l18-22 18 22v102zM370 150V36l18-22 18 22v114zM480 150V44l18-22 18 22v106zM590 150V32l18-22 18 22v118zM700 150V46l18-22 18 22v104zM810 150V30l18-22 18 22v120zM920 150V42l18-22 18 22v108zM1030 150V34l18-22 18 22v116zM1140 150V46l18-22 18 22v104zM1250 150V30l18-22 18 22v120zM1360 150V40l18-22 18 22v110z";

export function Home() {
  useMeta("Mylar Monkey · Custom Packaging, Printing, Apparel & Animation");
  const toast = useToast();
  const cats = CATEGORIES.filter(k => sets.some(c => c.cat === k.id));
  const [cat, setCat] = useState(cats[0]?.id ?? "");
  const [email, setEmail] = useState("");

  const lead = ordered.slice(0, 3);
  const first = lead[0];
  const tilt = [[ordered[1] ?? ordered[0], 1], [ordered[0], 7]] as const;
  const pop = useMemo(() => {
    const pool = sets.filter(c => c.cat === cat).flatMap(c => c.items.map((it, i) => ({ c, it, i })));
    const five = pool.slice(0, 5);
    while (five.length < 5 && pool.length) five.push(pool[five.length % pool.length]);
    return five;
  }, [cat]);

  async function subscribe(e: FormEvent) {
    e.preventDefault();
    if (SITE.FORM_ENDPOINT) {
      try {
        const fd = new FormData(); fd.append("type", "newsletter"); fd.append("email", email);
        const r = await fetch(SITE.FORM_ENDPOINT, { method: "POST", body: fd, headers: { Accept: "application/json" } });
        if (r.ok) { toast("You're on the list ✓"); setEmail(""); return; }
      } catch { /* fall through to Instagram */ }
    }
    toast("Follow @mylar.monkey for drops: opening Instagram…");
    setTimeout(() => window.open(SITE.INSTAGRAM, "_blank"), 700);
  }

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="stars" /><div className="orbit" /><div className="planet" />
        <svg className="fence" viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <g fill="#0b1f1d"><rect x="0" y="62" width="1440" height="16" /><rect x="0" y="104" width="1440" height="16" /><path d={FENCE} /></g>
        </svg>
        <div className="ground" />
        <div className="in">
          <div>
            <span className="eyebrow">Packaging · Print · Apparel · Animation</span>
            <h1 className="h1" style={{ marginTop: 14 }}>Bag the future<br />of your <span className="lime">brand</span></h1>
            <p className="lead">Premade and custom mylar bag designs, printed and shipped fast, plus tees, merch and 3D animated reels that make your brand move.</p>
            <div className="minis">
              {lead.map(c => (
                <Link className="mini" key={c.id} to={`/premades#c=${c.id}`}>
                  <img src={designImg(c.items[0].img)} alt={c.items[0].name} />
                  <div className="lbl">{money(priceOf(c))} <i>→</i></div>
                </Link>
              ))}
            </div>
            {first && <div className="caption"><b>{first.items[0].name.toUpperCase()} #{code(first, 0)}</b>
              <p>{first.name}: {first.items.length} designs, 128 bags {money(priceOf(first))} shipped.</p></div>}
            <div className="btns" style={{ marginTop: 22 }}>
              <Link className="btn" to="/premades">Shop Premades <span className="arr">→</span></Link>
              <Link className="btn ghost" to="/quote">Get a Quote</Link>
            </div>
          </div>
          <div className="stage">
            <Ph className="mascot" label="MASCOT HERO · transparent PNG · 1000×1250" />
            <div className="sidestats">
              <div><b>128 BAGS</b><span>double-sided custom print per pack</span></div>
              <div><b>3–5 DAYS</b><span>delivery, shipping included</span></div>
              <div><b>$20</b><span>custom design, mockups + menu free</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="wrap">
        <div className="stats rv">
          <div className="stat"><b>128</b><span>custom bags<br />per pack</span></div>
          <div className="stat"><b>$199</b><span>printed &amp;<br />shipped</span></div>
          <div className="stat"><b>3–5</b><span>business days<br />delivery</span></div>
          <div className="stat"><b>{totalDesigns}</b><span>premade designs<br />ready to print</span></div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow">What we do</span>
            <h2 className="h2" style={{ marginTop: 12 }}>Everything your brand<br /><span className="lime">needs to pop</span></h2>
          </div>
          <div className="grid g5">
            <Link className="card svc rv" to="/premades"><div className="im"><img src={designImg("xmas-02.jpg")} alt="Premade design example" loading="lazy" /></div>
              <div className="tx"><span className="pill">$199 shipped</span><h3 style={{ marginTop: 10 }}>Premade Designs</h3><p>Pick a ready design, add your logo + QR, we print it.</p><span className="more">Browse vault →</span></div></Link>
            <Link className="card svc rv" to="/custom-designs"><Ph className="im" label="Custom design · 1200×900" />
              <div className="tx"><span className="pill">From $20</span><h3 style={{ marginTop: 10 }}>Custom Designs</h3><p>Bags, jars, cans, mascots. Free mockups + menu.</p><span className="more">See design →</span></div></Link>
            <Link className="card svc rv" to="/custom-printing"><Ph className="im" label="Printing photo · 1200×900" />
              <div className="tx"><span className="pill">$199 / 128</span><h3 style={{ marginTop: 10 }}>Custom Printing</h3><p>Double-sided bags, holo, stickers and labels.</p><span className="more">See printing →</span></div></Link>
            <Link className="card svc rv" to="/t-shirts"><Ph className="im" label="T-shirt mockup · 1200×900" />
              <div className="tx"><span className="pill g">Quote</span><h3 style={{ marginTop: 10 }}>T-Shirt Printing</h3><p>Tees, hoodies and merch with your brand on it.</p><span className="more">See apparel →</span></div></Link>
            <Link className="card svc rv" to="/animation"><Ph className="im" video label="Reel still · 1200×900" />
              <div className="tx"><span className="pill o">New</span><h3 style={{ marginTop: 10 }}>Animation Videos</h3><p>3D mascot reels and promo videos for social.</p><span className="more">See animation →</span></div></Link>
          </div>
        </div>
      </section>

      {/* FEATURE */}
      <section className="sec">
        <div className="glow" style={{ width: 420, height: 420, right: "4%", top: "20%", background: "#19c8be", opacity: 0.18 }} />
        <div className="wrap feature">
          <div className="rv">
            <h2 className="h2"><span className="lime">High quality</span><br />premade collections</h2>
            <p className="lead" style={{ marginTop: 18 }}>Pick a flavor from our vault of loud, eye-catching premade designs. Drop in your logo and QR code, and we print 128 double-sided bags and ship them to your door in 3–5 business days.</p>
            <p className="lead mute" style={{ marginTop: 14, fontSize: 14.5 }}>New collections land every week, from cereal and candy to ice cream, donuts and seasonal holiday drops. Every design is ready to print, so there's nothing to wait on.</p>
            <div className="big"><b>{sets.length}</b><span className="mute">/</span><Link to="/premades">collections in the vault →</Link></div>
          </div>
          <div className="tilt rv">
            {tilt.map(([c, idx], k) => {
              const i = Math.min(idx, c.items.length - 1);
              return (
                <Link key={k} className={`tcard ${k ? "b" : "a"}`} to={`/premades#c=${c.id}`}>
                  <img src={designImg(c.items[i].img)} alt={c.items[i].name} loading="lazy" />
                  <div className="t"><b>{c.items[i].name}<small>{code(c, i)} · {c.name}</small></b><span>128 bags<br />{money(priceOf(c))}</span></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* POPULAR */}
      <section className="sec">
        <div className="wrap center">
          <h2 className="h2 lime rv">Our popular premade collection</h2>
          <p className="lead rv" style={{ marginTop: 14 }}>Tap a category to flip through the vault. Every card is a real design you can order today.</p>
          <div className="pop">
            {pop.map((p, n) => (
              <Link className="pcard" key={p.c.id + p.i + "-" + n} to={`/premades#c=${p.c.id}`}>
                <img src={designImg(p.it.img)} alt={p.it.name} loading="lazy" />
                <div className="t"><b>{p.it.name}<small>{code(p.c, p.i)}</small></b><i>{money(priceOf(p.c))}<br />128</i></div>
              </Link>
            ))}
          </div>
          <div className="tabs" role="tablist">
            {cats.map(k => <button key={k.id} role="tab" aria-selected={cat === k.id} className={cat === k.id ? "on" : ""} onClick={() => setCat(k.id)}>{k.name}</button>)}
          </div>
          <Link className="btn ghost" style={{ marginTop: 22 }} to="/premades">Open the full vault <span className="arr">→</span></Link>
        </div>
      </section>

      {/* ANIMATION TEASER */}
      <section className="sec">
        <div className="wrap feature">
          <div className="reels rv">
            <Ph video label="Reel 1 · 9:16" /><Ph video label="Reel 2 · 9:16" /><Ph video label="Reel 3 · 9:16" />
          </div>
          <div className="rv">
            <span className="eyebrow">Animation</span>
            <h2 className="h2" style={{ marginTop: 12 }}>Your mascot,<br /><span className="lime">alive in 3D</span></h2>
            <p className="lead" style={{ marginTop: 16 }}>We turn your characters and packs into scroll-stopping 3D reels for Instagram and TikTok, with voiceover, music and text that sells.</p>
            <div className="btns" style={{ marginTop: 22 }}>
              <Link className="btn" to="/animation">See animation <span className="arr">→</span></Link>
              <Link className="btn ghost" to="/quote?service=animation">Quote a reel</Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="sec tight">
        <div className="wrap">
          <div className="sec-head center rv"><h2 className="h2">How it <span className="lime">works</span></h2></div>
          <div className="grid g3 steps">
            <div className="card step rv"><div className="n" /><h3>Pick or brief</h3><p>Choose a premade, or tell us what you want designed, printed or animated.</p></div>
            <div className="card step rv"><div className="n" /><h3>Approve the proof</h3><p>Send your logo + QR. We send a mockup proof before anything prints.</p></div>
            <div className="card step rv"><div className="n" /><h3>We print &amp; ship</h3><p>Printed in-house and delivered in 3–5 business days, shipping included.</p></div>
          </div>
        </div>
      </section>

      {/* SUBSCRIBE */}
      <section className="sec">
        <div className="wrap">
          <div className="sub rv">
            <h2 className="h2 lime" style={{ fontSize: "clamp(24px,5vw,38px)" }}>Get new drops first</h2>
            <p>New premade collections, holiday drops and print deals, straight to your inbox. No spam, just bags.</p>
            <form className="subf" onSubmit={subscribe}>
              <label className="sr" htmlFor="subEmail">Email</label>
              <input id="subEmail" type="email" required placeholder="Enter your email for drops" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
              <button className="btn sm" type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
