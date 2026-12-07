import { Link } from "react-router-dom";
import { NAV, SITE } from "../data/site";
import { Logo } from "./Header";
import { IgIcon, MailIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="hazard" />
      <div className="in">
        <div className="about">
          <Link className="logo" to="/"><Logo /></Link>
          <p>Custom packaging design, printing, apparel and 3D animation, built to make your brand stand out on every shelf and feed.</p>
          <div className="soc">
            <a href={SITE.INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram"><IgIcon /></a>
            <a href={`mailto:${SITE.EMAIL}`} aria-label="Email"><MailIcon /></a>
          </div>
        </div>
        {NAV.slice(0, 4).map(n => (
          <div key={n.id}><h4>{n.label}</h4>
            <ul>{n.items.slice(0, 5).map(i => <li key={i.t}><Link to={i.href}>{i.t}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="base">
        <span>© {new Date().getFullYear()} Mylar Monkey · mylarmonkey.com</span>
        <span><Link to="/animation">Animation</Link> · <Link to="/quote">Get a Quote</Link> · <a href={SITE.INSTAGRAM} target="_blank" rel="noopener">@mylar.monkey</a></span>
      </div>
    </footer>
  );
}
