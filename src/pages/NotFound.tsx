import { Link } from "react-router-dom";
import { useMeta } from "../lib/useMeta";

export function NotFound() {
  useMeta("Page not found · Mylar Monkey");
  return (
    <section className="sec center" style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
      <div className="wrap">
        <div style={{ fontSize: 64 }}>🐒</div>
        <h1 className="h1" style={{ marginTop: 10 }}>Lost the <span className="lime">bag</span></h1>
        <p className="lead" style={{ margin: "14px auto 24px" }}>This page doesn't exist. Try the premade vault or get a quote.</p>
        <div className="btns" style={{ justifyContent: "center" }}>
          <Link className="btn" to="/premades">Shop Premades <span className="arr">→</span></Link>
          <Link className="btn ghost" to="/">Home</Link>
        </div>
      </div>
    </section>
  );
}
