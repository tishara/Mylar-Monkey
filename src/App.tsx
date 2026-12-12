import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ToastProvider } from "./components/Toast";
import { Home } from "./pages/Home";
import { Premades } from "./pages/Premades";
import { ServicePage } from "./pages/ServicePage";
import { Quote } from "./pages/Quote";
import { NotFound } from "./pages/NotFound";
import { OrderDone } from "./pages/OrderDone";
import { SERVICES } from "./data/services";

/** Old shared links like /Mylar-Monkey/#c=cereal-box now live on /premades */
function LegacyHashRedirect() {
  const { pathname, hash } = useLocation();
  const nav = useNavigate();
  useEffect(() => { if (pathname === "/" && /(^#|&)(c|cat|q)=/.test(hash)) nav("/premades" + hash, { replace: true }); }, [pathname, hash, nav]);
  return null;
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <ToastProvider>
        <LegacyHashRedirect />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="premades" element={<Premades />} />
            {SERVICES.map(s => <Route key={s.slug} path={s.slug} element={<ServicePage cfg={s} />} />)}
            <Route path="quote" element={<Quote />} />
            <Route path="order" element={<OrderDone />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}
