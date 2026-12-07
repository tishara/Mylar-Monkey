# Mylar Monkey website

Static site (plain HTML/CSS/JS, no build step) served by GitHub Pages from `main` at
**https://tishara.github.io/Mylar-Monkey/** (URL is case-sensitive). Push to `main` → live in ~1–2 min.

## Structure
```
index.html              Home (hero, services, premade preview, animation teaser, subscribe)
premades/               Premade Design Vault: search, categories, order sheet (logo + QR upload)
  collections.js        ← ALL premade designs live here (categories + collections)
  designs/              design images, cropped from the owner's promo posters (3:4)
custom-designs/         Custom design service page
custom-printing/        Custom printing service page
t-shirts/               T-shirt / apparel printing page
animation/              3D animation videos page
quote/                  Get a Quote spec-sheet form (?service=design,printing&item=bags preselects)
assets/css/site.css     shared colors, fonts, components (.btn .card .ph .pill .band .faq …)
assets/js/site.js       SITE settings, NAV mega-menu data, header/drawer/footer builder
```

## Common edits
- **Add a premade collection:** crop designs into `premades/designs/<set>-NN.jpg`, add a block to
  `premades/collections.js` (`id, name, cat, prefix, items`, optional `price`, `isNew`). Christmas (`cat:"christmas"`) pins to the top.
  Add a new category to `CATEGORIES` if needed. Optionally add a tile to the Premades menu in `assets/js/site.js` → `NAV`.
- **Contact settings:** `SITE` in `assets/js/site.js` (Instagram, DM link, email, `FORM_ENDPOINT`, promo bar).
  With `FORM_ENDPOINT` empty, the quote form and premade orders fall back to email/Instagram DM.
- **Image placeholders:** `<div class="ph" data-label="what goes here · size">`. Replace with `<img>` when real photos arrive.
- Service pages were generated from one template; edit their HTML directly now.

## Brand / content rules
- Palette: deep teal-black bg, lime `#d7ff1a`, orange `#ff4a12`; fonts Audiowide (headings), Poppins (body), Anton (price stickers), Space Mono (labels).
- Offers: 128 double-sided bags $199 shipped, 3–5 business days; Christmas premades $179; custom design from $20 with free mockups + all-in-one menu; holo finish on bags only.
- Don't mention cannabis anywhere on the site; say mylar bags / packaging.
- Don't invent prices or policies that the owner hasn't given; use "Quote" instead.
- Mobile-first: most visitors are on phones. Test at 390px and 1280px, no horizontal overflow.
