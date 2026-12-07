import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

/** Fades in every `.rv` element as it scrolls into view, including ones rendered later. */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -60px 0px" });
    const scan = () => document.querySelectorAll(".rv:not(.vis)").forEach(el => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

/** New page → top. Section links (#bags) → scroll to that section. State hashes (#c=…) are left alone. */
function useScrollOnNav() {
  const { pathname, hash } = useLocation();
  const prev = useRef(pathname);
  useEffect(() => {
    const newPage = prev.current !== pathname;
    prev.current = pathname;
    if (hash && !hash.includes("=")) {
      const id = decodeURIComponent(hash.slice(1));
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: newPage ? "auto" : "smooth", block: "start" }), 60);
      return () => window.clearTimeout(t);
    }
    if (newPage) window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export function Layout() {
  useReveal();
  useScrollOnNav();
  const { pathname } = useLocation();
  useEffect(() => { document.body.dataset.page = pathname.split("/")[1] || "home"; }, [pathname]);
  return (
    <>
      <Header />
      <main id="content"><Outlet /></main>
      <Footer />
    </>
  );
}
