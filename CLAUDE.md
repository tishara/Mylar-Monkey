# Mylar Monkey website (React)

Vite + React + TypeScript + React Router. Deployed to GitHub Pages by `.github/workflows/deploy.yml`
on every push to `main` → **https://tishara.github.io/Mylar-Monkey/** (URL is case-sensitive; Pages source = "GitHub Actions").

## Commands
```
npm install        # once
npm run dev        # local dev server
npm run build      # typecheck + build to dist/ (+ copies index.html into each route folder and 404.html)
npm run preview    # serve the build locally
```

## Structure
```
src/
  data/collections.ts   ← ALL premade designs (CATEGORIES + COLLECTIONS). Images in public/premades/designs/
  data/site.ts          SITE settings (Instagram, DM link, email, FORM_ENDPOINT, promo bar, prices) + NAV mega-menu
  data/services.ts      content for the 4 service pages (one shared template)
  pages/                Home, Premades (vault), ServicePage (template), Quote, NotFound
  components/           Header (mega menu + mobile drawer), Footer, Layout, OrderSheet, Ph (placeholder), Toast, Title, Icons
  lib/                  format helpers, order ticket canvas, useMeta
  styles/site.css       shared design system; page css files are scoped (.home-page, .vault-page, .svc-page, .quote-page)
scripts/crop-poster.py   cuts designs out of a 1080×1920 promo poster into public/premades/designs/
scripts/pages-routes.mjs  writes dist/<route>/index.html + 404.html (GitHub Pages has no SPA fallback)
```
Routes: `/`, `/premades`, `/custom-designs`, `/custom-printing`, `/t-shirts`, `/animation`, `/quote`.
If you add a route, also add it to `scripts/pages-routes.mjs`.

## Common edits
- **Add a premade collection:** crop designs (3:4) into `public/premades/designs/<set>-NN.jpg`, add a block to
  `src/data/collections.ts` (`id, name, cat, prefix, items`, optional `price`, `isNew`). Christmas (`cat:"christmas"`) pins to the top.
  Optionally add a tile to the Premades menu in `src/data/site.ts` → `NAV`.
- **Premade links:** `/premades#c=<id>` opens a set, `#cat=<id>` filters, `#q=<text>` searches. Old `/#c=…` links redirect.
- **Quote links:** `/quote?service=design,printing&item=bags` preselects services/options.
- **Forms:** set `SITE.FORM_ENDPOINT` (Formspree etc.) to receive quotes/orders/sign-ups with files by email; empty = email/DM fallback.
- **Image placeholders:** `<Ph label="what goes here · size" />`. Replace with `<img>` when real photos arrive.

## Brand / content rules
- Palette: deep teal-black bg, lime `#d7ff1a`, orange `#ff4a12`; fonts Audiowide (headings), Poppins (body), Anton (price stickers), Space Mono (labels).
- Offers: 128 double-sided bags $199 shipped, 3–5 business days; Christmas premades $179; custom design from $20 with free mockups + all-in-one menu; holo finish on bags only.
- Don't mention cannabis anywhere on the site; say mylar bags / packaging.
- Don't invent prices or policies the owner hasn't given; use "Quote" instead.
- Mobile-first: test at 390px and 1280px, no horizontal overflow. Run `npm run build` before pushing (it typechecks).
