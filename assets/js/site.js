/* =====================================================================
   MYLAR MONKEY: shared site script
   Builds the header (mega menus + mobile drawer) and footer on every page.
   Edit SITE for contact links, and NAV for menu items.
   ===================================================================== */
const SITE = {
  NAME: "Mylar Monkey",
  INSTAGRAM: "https://www.instagram.com/mylar.monkey/",
  DM_URL: "https://ig.me/m/mylar.monkey",
  EMAIL: "hello@mylarmonkey.com",        // ← change to your real inbox
  // Paste a Formspree / Getform / Basin URL (file uploads on) to receive
  // quotes, premade orders and sign-ups by email. Leave "" to send people to your DM.
  FORM_ENDPOINT: "",
  PROMO: { text: "🎄 Christmas premades: 128 bags, $179 shipped", link: "premades/#c=christmas-premades", cta: "Shop now" },
};

// Root path of the site, worked out from this script's location (works on GitHub Pages sub-folders)
const ROOT = (document.currentScript && document.currentScript.src.replace(/assets\/js\/site\.js.*$/, "")) || "/";
const u = p => ROOT + p;

/* ---------------- MENU ----------------
   img: path from the site root (leave out for a placeholder tile)      */
const NAV = [
  { id: "premades", label: "Premades", href: "premades/", all: "Browse all premades",
    blurb: "Ready-to-print designs. Add your logo + QR. 128 bags from $179 shipped.",
    items: [
      { t: "Christmas Premades", s: "Holiday drops · $179", href: "premades/#c=christmas-premades", img: "premades/designs/xmas-01.jpg", tag: "NEW" },
      { t: "Donut Shop", s: "10 flavors", href: "premades/#c=donut-shop", img: "premades/designs/donut-01.jpg" },
      { t: "Candy Store", s: "9 flavors", href: "premades/#c=candy-store", img: "premades/designs/candy-02.jpg" },
      { t: "Cereal Box", s: "10 flavors", href: "premades/#c=cereal-box", img: "premades/designs/cereal-03.jpg" },
      { t: "Ice Cream Pints", s: "8 flavors", href: "premades/#c=ice-cream-pints", img: "premades/designs/icecream-01.jpg" },
      { t: "Search the Vault", s: "Find any flavor fast", href: "premades/" },
    ]},
  { id: "design", label: "Custom Design", href: "custom-designs/", all: "View all design",
    blurb: "Your own design from $20, with free mockups and a free all-in-one menu.",
    items: [
      { t: "Mylar Bag Design", s: "Front + back, print-ready", href: "custom-designs/#bags" },
      { t: "Jar & Label Design", s: "Jars, tins, labels", href: "custom-designs/#jars" },
      { t: "Soda Can Design", s: "Wraps & labels", href: "custom-designs/#cans" },
      { t: "Mascots & Illustration", s: "Characters for your brand", href: "custom-designs/#mascots" },
      { t: "Logo & Brand Kit", s: "Logo, colors, fonts", href: "custom-designs/#brand" },
      { t: "Mockups & Menus", s: "Free with custom design", href: "custom-designs/#mockups" },
    ]},
  { id: "printing", label: "Custom Printing", href: "custom-printing/", all: "View all printing",
    blurb: "128 double-sided custom bags, $199 shipped in 3–5 business days.",
    items: [
      { t: "Custom Mylar Bags", s: "128 bags · $199 shipped", href: "custom-printing/#bags" },
      { t: "Holographic Bags", s: "Holo finish on bags", href: "custom-printing/#holo" },
      { t: "Stickers & Labels", s: "Die-cut, sheets, rolls", href: "custom-printing/#labels" },
      { t: "Jar Labels", s: "Sized to your jars", href: "custom-printing/#jars" },
      { t: "Bulk & Wholesale", s: "Big runs, better rates", href: "custom-printing/#bulk" },
      { t: "Print Quote", s: "Tell us your specs", href: "quote/?service=printing" },
    ]},
  { id: "tshirts", label: "T-Shirts", href: "t-shirts/", all: "View all apparel",
    blurb: "Custom tees, hoodies and merch for your brand and team.",
    items: [
      { t: "DTF Printing", s: "Full color, any design", href: "t-shirts/#dtf" },
      { t: "Screen Printing", s: "Best for bulk runs", href: "t-shirts/#screen" },
      { t: "Hoodies & Merch", s: "Hoodies, hats, totes", href: "t-shirts/#merch" },
      { t: "Brand & Team Wear", s: "Staff + event shirts", href: "t-shirts/#team" },
    ]},
  { id: "animation", label: "Animation", href: "animation/", all: "View all animation",
    blurb: "3D animated reels that make your brand move.",
    items: [
      { t: "3D Mascot Reels", s: "Your character, animated", href: "animation/#mascot" },
      { t: "Product Promo Videos", s: "Show off your packs", href: "animation/#promo" },
      { t: "Logo Animation", s: "Intros & stingers", href: "animation/#logo" },
      { t: "Social Ad Packs", s: "Reels, stories, TikTok", href: "animation/#ads" },
    ]},
];

/* ---------------- helpers ---------------- */
const $s = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const escS = s => String(s).replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
function toast(t) {
  let el = $s(".toast"); if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
  el.textContent = t; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 2600);
}
const IG_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
const tileHTML = it => `<a class="tile" href="${u(it.href)}">
  <div class="im ${it.img ? "" : "ph"}">${it.tag ? `<span class="tag">${it.tag}</span>` : ""}${it.img ? `<img src="${u(it.img)}" alt="" loading="lazy">` : ""}</div>
  <b>${escS(it.t)}</b><span>${escS(it.s || "")}</span></a>`;

/* ---------------- header ---------------- */
function buildHeader() {
  const page = document.body.dataset.page || "";
  const promo = SITE.PROMO && SITE.PROMO.text
    ? `<div class="promo">${escS(SITE.PROMO.text)} · <a href="${u(SITE.PROMO.link)}">${escS(SITE.PROMO.cta)} →</a></div>` : "";
  const menu = NAV.map(n => `
    <li data-id="${n.id}">
      <button type="button" class="${page === n.id ? "cur" : ""}" aria-expanded="false">${n.label}</button>
      <div class="mega" role="region" aria-label="${n.label}">
        <div class="tiles">${n.items.map(tileHTML).join("")}</div>
        <div class="side"><p>${escS(n.blurb)}</p><a class="btn sm" href="${u(n.href)}">${n.all} <span class="arr">→</span></a></div>
      </div>
    </li>`).join("");
  const hdr = document.createElement("header");
  hdr.className = "hdr";
  hdr.innerHTML = `<div class="in">
      <a class="logo" href="${u("")}" aria-label="Mylar Monkey home"><span class="mk">🐒</span><span>MYLAR <b>MONKEY</b></span></a>
      <ul class="menu" id="menu">${menu}</ul>
      <a class="btn sm cta" href="${u("quote/")}">Get a Quote</a>
      <a class="ig" href="${SITE.INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram">${IG_SVG}</a>
      <button class="burger" type="button" aria-label="Open menu"><i></i></button>
    </div>`;
  document.body.prepend(hdr);
  if (promo) hdr.insertAdjacentHTML("beforebegin", promo);

  // desktop mega menus: click to open, hover on desktop, close on outside click / Esc
  const lis = $$("#menu > li");
  const close = () => lis.forEach(l => { l.classList.remove("open"); $s("button", l).setAttribute("aria-expanded", "false"); });
  lis.forEach(li => {
    const b = $s("button", li);
    b.addEventListener("click", e => { e.stopPropagation(); const was = li.classList.contains("open"); close(); if (!was) { li.classList.add("open"); b.setAttribute("aria-expanded", "true"); } });
    let t;
    li.addEventListener("mouseenter", () => { if (matchMedia("(hover:hover)").matches) { clearTimeout(t); close(); li.classList.add("open"); } });
    li.addEventListener("mouseleave", () => { if (matchMedia("(hover:hover)").matches) t = setTimeout(() => li.classList.remove("open"), 180); });
  });
  document.addEventListener("click", e => { if (!e.target.closest("#menu")) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { close(); closeDrawer(); } });

  // mobile drawer
  const dr = document.createElement("div");
  dr.className = "drawer"; dr.setAttribute("aria-hidden", "true");
  dr.innerHTML = `<div class="dim"></div><div class="pnl" role="dialog" aria-label="Menu">
      <div class="top"><a class="logo" href="${u("")}"><span class="mk">🐒</span><span>MYLAR <b>MONKEY</b></span></a><button class="x" aria-label="Close menu">×</button></div>
      <div class="body">
        <div class="acc"><a href="${u("")}">Home</a></div>
        ${NAV.map(n => `<div class="acc ${page === n.id ? "open" : ""}"><button type="button">${n.label}</button>
          <div class="sub">${n.items.map(tileHTML).join("")}<a class="btn sm ghost" style="grid-column:1/-1" href="${u(n.href)}">${n.all} →</a></div></div>`).join("")}
      </div>
      <div class="foot"><a class="btn" href="${u("quote/")}">Get a Quote <span class="arr">→</span></a>
        <a class="btn ghost" href="${SITE.DM_URL}" target="_blank" rel="noopener">${IG_SVG} DM @mylar.monkey</a></div>
    </div>`;
  document.body.appendChild(dr);
  $$(".acc > button", dr).forEach(b => b.onclick = () => b.parentElement.classList.toggle("open"));
  $s(".burger", hdr).onclick = () => { dr.classList.add("open"); dr.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); };
  $s(".dim", dr).onclick = closeDrawer; $s(".x", dr).onclick = closeDrawer;
  $$("a", dr).forEach(a => a.addEventListener("click", closeDrawer));
  function closeDrawer() { dr.classList.remove("open"); dr.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); }
  window.closeDrawer = closeDrawer;

  // expose header height for sticky elements below it
  const setH = () => document.documentElement.style.setProperty("--hdr", hdr.offsetHeight + "px");
  setH(); addEventListener("resize", setH);
}

/* ---------------- footer ---------------- */
function buildFooter() {
  const f = document.createElement("footer");
  f.className = "ftr";
  f.innerHTML = `<div class="hazard"></div><div class="in">
    <div class="about"><a class="logo" href="${u("")}"><span class="mk">🐒</span><span>MYLAR <b>MONKEY</b></span></a>
      <p>Custom packaging design, printing, apparel and 3D animation, built to make your brand stand out on every shelf and feed.</p>
      <div class="soc"><a href="${SITE.INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram">${IG_SVG}</a>
        <a href="mailto:${SITE.EMAIL}" aria-label="Email"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a></div></div>
    ${NAV.slice(0, 4).map(n => `<div><h4>${n.label}</h4><ul>${n.items.slice(0, 5).map(i => `<li><a href="${u(i.href)}">${escS(i.t)}</a></li>`).join("")}</ul></div>`).join("")}
  </div>
  <div class="base"><span>© ${new Date().getFullYear()} Mylar Monkey · mylarmonkey.com</span>
    <span><a href="${u("animation/")}">Animation</a> · <a href="${u("quote/")}">Get a Quote</a> · <a href="${SITE.INSTAGRAM}" target="_blank" rel="noopener">@mylar.monkey</a></span></div>`;
  document.body.appendChild(f);
}

/* ---------------- reveal on scroll ---------------- */
function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), {rootMargin: "0px 0px -60px 0px"});
  $$(".rv").forEach(el => io.observe(el));
}

buildHeader();
if (!document.body.hasAttribute("data-no-footer")) buildFooter();
reveal();
