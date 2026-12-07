import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Service } from "../data/services";
import { SITE } from "../data/site";
import { Ph } from "../components/Ph";
import { Title } from "../components/Title";
import { useMeta } from "../lib/useMeta";
import "../styles/service.css";

const quote = (svc: string, item?: string) => `/quote?service=${svc}${item ? `&item=${item}` : ""}`;

export function ServicePage({ cfg: g }: { cfg: Service }) {
  useMeta(`${g.title} · Mylar Monkey`, g.desc);
  const vars = { "--ratio": g.heroRatio, "--art-max": g.artMax, "--gal-ratio": g.galRatio } as CSSProperties;
  const ext = (href: string) => href.startsWith("http");
  return (
    <div className="svc-page" style={vars}>
      {/* HERO */}
      <section className="phero">
        <div className="wrap in">
          <div className="rv">
            <div className="crumbs"><Link to="/">Home</Link> / {g.crumb}</div>
            <span className="eyebrow">{g.eyebrow}</span>
            <h1 className="h1" style={{ marginTop: 14 }}><Title t={g.h1} /></h1>
            <p className="lead">{g.lead}</p>
            <div className="btns">
              <Link className="btn" to={quote(g.svc)}>{g.cta} <span className="arr">→</span></Link>
              {ext(g.cta2.href)
                ? <a className="btn ghost" href={g.cta2.href} target="_blank" rel="noopener">{g.cta2.label}</a>
                : <Link className="btn ghost" to={g.cta2.href}>{g.cta2.label}</Link>}
            </div>
          </div>
          <div className="art rv">
            <Ph label={g.heroPh} video={g.video} />
            <div className="sticker"><small>{g.sticker.small}</small>{g.sticker.big}</div>
          </div>
        </div>
      </section>

      {/* OFFERINGS */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">{g.offerEyebrow}</span><h2 className="h2" style={{ marginTop: 12 }}><Title t={g.offerH2} /></h2></div>
          <div className={`grid ${g.offerCols}`}>
            {g.offers.map(o => (
              <div className="card offer rv" id={o.id} key={o.id}>
                <Ph label={o.ph} />
                {o.pill && <span className={`pill ${o.pillClass ?? ""}`}>{o.pill}</span>}
                <h3 style={{ marginTop: o.pill ? 10 : 0 }}>{o.t}</h3>
                <p>{o.d}</p>
                <Link className="more" to={quote(o.svc ?? g.svc, o.id)}>Quote this →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILS */}
      <section className="sec tight">
        <div className="wrap grid g2" style={{ alignItems: "start", gap: 30 }}>
          <div className="rv">
            <span className="eyebrow">{g.specEyebrow}</span>
            <h2 className="h2" style={{ marginTop: 12 }}><Title t={g.specH2} /></h2>
            <p className="lead" style={{ marginTop: 14 }}>{g.specLead}</p>
          </div>
          <div className="card rv" style={{ padding: 6 }}>
            <table className="specs"><tbody>
              {g.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
            </tbody></table>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head center rv"><h2 className="h2">The <span className="lime">process</span></h2></div>
          <div className="grid g4 steps">
            {g.steps.map(s => <div className="card step rv" key={s.t}><div className="n" /><h3>{s.t}</h3><p>{s.d}</p></div>)}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="sec tight">
        <div className="wrap">
          <div className="sec-head rv" style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-end", justifyContent: "space-between" }}>
            <div><span className="eyebrow">Recent work</span><h2 className="h2" style={{ marginTop: 12 }}><Title t={g.galH2} /></h2></div>
            <a className="btn ghost sm" href={SITE.INSTAGRAM} target="_blank" rel="noopener">More on Instagram →</a>
          </div>
          <div className="gal rv">
            {g.gallery.map(x => <Ph key={x.label} label={x.label} video={g.video} className={x.wide ? "wide" : ""} />)}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head center rv"><span className="eyebrow">Pricing</span><h2 className="h2" style={{ marginTop: 12 }}><Title t={g.priceH2} /></h2></div>
          <div className="grid g3">
            {g.prices.map(p => (
              <div className={`card price-card rv ${p.hot ? "hot" : ""}`} key={p.t}>
                <span className={`pill ${p.hot ? "" : "g"}`}>{p.tag}</span>
                <h3 style={{ marginTop: 12 }}>{p.t}</h3>
                <div className="amt">{p.amt} {p.per && <small>{p.per}</small>}</div>
                <ul>{p.list.map(l => <li key={l}>{l}</li>)}</ul>
                <Link className={`btn ${p.hot ? "" : "ghost"}`} to={p.href ?? quote(g.svc)}>{p.cta ?? "Get a quote"} <span className="arr">→</span></Link>
              </div>
            ))}
          </div>
          {g.priceNote && <p className="note center">{g.priceNote}</p>}
        </div>
      </section>

      {/* FAQ */}
      <section className="sec tight">
        <div className="wrap grid g2" style={{ gap: 30, alignItems: "start" }}>
          <div className="rv"><span className="eyebrow">FAQ</span><h2 className="h2" style={{ marginTop: 12 }}>Good<br /><span className="lime">questions</span></h2>
            <p className="lead" style={{ marginTop: 14 }}>Can't see yours? DM us on Instagram or send a quote request and we'll get back to you.</p></div>
          <div className="faq rv">
            {g.faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec tight">
        <div className="wrap">
          <div className="band rv">
            <div><h2 className="h2" style={{ fontSize: "clamp(26px,5vw,40px)" }}><Title t={g.bandH2} /></h2><p className="lead" style={{ marginTop: 10 }}>{g.bandLead}</p></div>
            <div className="btns"><Link className="btn" to={quote(g.svc)}>Get a quote <span className="arr">→</span></Link>
              <a className="btn ghost" href={SITE.DM_URL} target="_blank" rel="noopener">DM us</a></div>
          </div>
        </div>
      </section>
    </div>
  );
}
