import { Link, useSearchParams } from "react-router-dom";
import { SITE } from "../data/site";
import { useMeta } from "../lib/useMeta";

/** Stripe Checkout sends customers here after they pay: /order?id=MMXXXX */
export function OrderDone() {
  useMeta("Order confirmed · Mylar Monkey");
  const [q] = useSearchParams();
  const id = (q.get("id") || "").replace(/[^A-Z0-9]/gi, "").slice(0, 16);
  return (
    <section className="sec center" style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
      <div className="wrap">
        <div style={{ fontSize: 64 }}>🐒</div>
        <h1 className="h1" style={{ marginTop: 10 }}>Order <span className="lime">locked in</span></h1>
        <p className="lead" style={{ margin: "14px auto 8px" }}>
          Thanks! Your payment went through{id && <> for order <b>#{id}</b></>}. Stripe is emailing your receipt.
        </p>
        <p className="lead" style={{ margin: "0 auto 24px" }}>
          We have your logo and QR. We'll message you with a proof before we print.
        </p>
        <div className="btns" style={{ justifyContent: "center" }}>
          <Link className="btn" to="/premades">Shop more premades <span className="arr">→</span></Link>
          <a className="btn ghost" href={SITE.DM_URL} target="_blank" rel="noreferrer">Questions? DM us</a>
        </div>
      </div>
    </section>
  );
}
