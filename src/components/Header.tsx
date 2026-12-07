import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV, SITE, type NavItem } from "../data/site";
import { designImg } from "../lib/format";
import { IgIcon } from "./Icons";

function Tile({ it, onClick }: { it: NavItem; onClick?: () => void }) {
  return (
    <Link className="tile" to={it.href} onClick={onClick}>
      <div className={"im" + (it.img ? "" : " ph")}>
        {it.tag && <span className="tag">{it.tag}</span>}
        {it.img && <img src={designImg(it.img)} alt="" loading="lazy" />}
      </div>
      <b>{it.t}</b><span>{it.s}</span>
    </Link>
  );
}

export function Logo() {
  return <><span className="mk">🐒</span><span>MYLAR <b>MONKEY</b></span></>;
}

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  const hdr = useRef<HTMLElement>(null);
  const hoverT = useRef<number | undefined>(undefined);
  const current = NAV.find(n => pathname.startsWith(n.href))?.id;

  // close everything on navigation
  useEffect(() => { setOpen(null); setDrawer(false); setAcc(current ?? null); }, [pathname, current]);
  useEffect(() => { document.body.classList.toggle("lock", drawer); }, [drawer]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setDrawer(false); } };
    const onDoc = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest("#menu")) setOpen(null); };
    document.addEventListener("keydown", onKey); document.addEventListener("click", onDoc);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onDoc); };
  }, []);
  // header height → CSS var, for sticky bars below it
  useEffect(() => {
    const set = () => hdr.current && document.documentElement.style.setProperty("--hdr", hdr.current.offsetHeight + "px");
    set(); window.addEventListener("resize", set); return () => window.removeEventListener("resize", set);
  }, []);
  const hoverable = () => window.matchMedia("(hover:hover)").matches;

  return (
    <>
      {SITE.PROMO.text && (
        <div className="promo">{SITE.PROMO.text} · <Link to={SITE.PROMO.link}>{SITE.PROMO.cta} →</Link></div>
      )}
      <header className="hdr" ref={hdr}>
        <div className="in">
          <Link className="logo" to="/" aria-label="Mylar Monkey home"><Logo /></Link>
          <ul className="menu" id="menu">
            {NAV.map(n => (
              <li key={n.id} className={open === n.id ? "open" : ""}
                onMouseEnter={() => { if (hoverable()) { window.clearTimeout(hoverT.current); setOpen(n.id); } }}
                onMouseLeave={() => { if (hoverable()) hoverT.current = window.setTimeout(() => setOpen(o => (o === n.id ? null : o)), 180); }}>
                <button type="button" className={current === n.id ? "cur" : ""} aria-expanded={open === n.id}
                  onClick={e => { e.stopPropagation(); setOpen(o => (o === n.id ? null : n.id)); }}>{n.label}</button>
                <div className="mega" role="region" aria-label={n.label}>
                  <div className="tiles">{n.items.map(it => <Tile key={it.t} it={it} onClick={() => setOpen(null)} />)}</div>
                  <div className="side"><p>{n.blurb}</p><Link className="btn sm" to={n.href} onClick={() => setOpen(null)}>{n.all} <span className="arr">→</span></Link></div>
                </div>
              </li>
            ))}
          </ul>
          <Link className="btn sm cta" to="/quote">Get a Quote</Link>
          <a className="ig" href={SITE.INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram"><IgIcon /></a>
          <button className="burger" type="button" aria-label="Open menu" onClick={() => setDrawer(true)}><i /></button>
        </div>
      </header>

      <div className={"drawer" + (drawer ? " open" : "")} aria-hidden={!drawer}>
        <div className="dim" onClick={() => setDrawer(false)} />
        <div className="pnl" role="dialog" aria-label="Menu">
          <div className="top"><Link className="logo" to="/"><Logo /></Link>
            <button className="x" aria-label="Close menu" onClick={() => setDrawer(false)}>×</button></div>
          <div className="body">
            <div className="acc"><Link to="/">Home</Link></div>
            {NAV.map(n => (
              <div key={n.id} className={"acc" + (acc === n.id ? " open" : "")}>
                <button type="button" onClick={() => setAcc(a => (a === n.id ? null : n.id))}>{n.label}</button>
                <div className="sub">
                  {n.items.map(it => <Tile key={it.t} it={it} onClick={() => setDrawer(false)} />)}
                  <Link className="btn sm ghost" style={{ gridColumn: "1/-1" }} to={n.href} onClick={() => setDrawer(false)}>{n.all} →</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="foot">
            <Link className="btn" to="/quote" onClick={() => setDrawer(false)}>Get a Quote <span className="arr">→</span></Link>
            <a className="btn ghost" href={SITE.DM_URL} target="_blank" rel="noopener"><IgIcon /> DM @mylar.monkey</a>
          </div>
        </div>
      </div>
    </>
  );
}
