/* =====================================================================
   MYLAR MONKEY: site settings + menu
   ===================================================================== */
export const SITE = {
  NAME: "Mylar Monkey",
  INSTAGRAM: "https://www.instagram.com/mylar.monkey/",
  DM_URL: "https://ig.me/m/mylar.monkey",
  EMAIL: "hello@mylarmonkey.com", // ← change to your real inbox
  // Paste a Formspree / Getform / Basin URL (file uploads on) to receive quotes,
  // premade orders and sign-ups by email. Leave "" to send people to your DM / email.
  FORM_ENDPOINT: "",
  // Online card payments for premades (Stripe Checkout via Supabase). Paste the
  // create-checkout function URL, e.g. https://<project>.supabase.co/functions/v1/create-checkout
  // Leave "" to keep the order-ticket + DM flow.
  ORDER_API: "",
  DEFAULT_PRICE: 199,
  BAGS_PER_PACK: 128,
  PROMO: { text: "🎄 Christmas premades: 128 bags, $179 shipped", link: "/premades#c=christmas-premades", cta: "Shop now" },
};

export type NavItem = { t: string; s?: string; href: string; img?: string; tag?: string };
export type NavGroup = { id: string; label: string; href: string; all: string; blurb: string; items: NavItem[] };

// img = file name in public/premades/designs (leave out for a placeholder tile)
export const NAV: NavGroup[] = [
  { id: "premades", label: "Premades", href: "/premades", all: "Browse all premades",
    blurb: "Ready-to-print designs. Add your logo + QR. 128 bags from $179 shipped.",
    items: [
      { t: "Christmas Premades", s: "Holiday drops · $179", href: "/premades#c=christmas-premades", img: "xmas-01.jpg", tag: "NEW" },
      { t: "Donut Shop", s: "10 flavors", href: "/premades#c=donut-shop", img: "donut-01.jpg" },
      { t: "Candy Store", s: "9 flavors", href: "/premades#c=candy-store", img: "candy-02.jpg" },
      { t: "Cereal Box", s: "10 flavors", href: "/premades#c=cereal-box", img: "cereal-03.jpg" },
      { t: "Ice Cream Pints", s: "8 flavors", href: "/premades#c=ice-cream-pints", img: "icecream-01.jpg" },
      { t: "Search the Vault", s: "Find any flavor fast", href: "/premades" },
    ]},
  { id: "design", label: "Custom Design", href: "/custom-designs", all: "View all design",
    blurb: "Your own design from $20, with free mockups and a free all-in-one menu.",
    items: [
      { t: "Mylar Bag Design", s: "Front + back, print-ready", href: "/custom-designs#bags" },
      { t: "Jar & Label Design", s: "Jars, tins, labels", href: "/custom-designs#jars" },
      { t: "Soda Can Design", s: "Wraps & labels", href: "/custom-designs#cans" },
      { t: "Mascots & Illustration", s: "Characters for your brand", href: "/custom-designs#mascots" },
      { t: "Logo & Brand Kit", s: "Logo, colors, fonts", href: "/custom-designs#brand" },
      { t: "Mockups & Menus", s: "Free with custom design", href: "/custom-designs#mockups" },
    ]},
  { id: "printing", label: "Custom Printing", href: "/custom-printing", all: "View all printing",
    blurb: "128 double-sided custom bags, $199 shipped in 3–5 business days.",
    items: [
      { t: "Custom Mylar Bags", s: "128 bags · $199 shipped", href: "/custom-printing#bags" },
      { t: "Holographic Bags", s: "Holo finish on bags", href: "/custom-printing#holo" },
      { t: "Stickers & Labels", s: "Die-cut, sheets, rolls", href: "/custom-printing#labels" },
      { t: "Jar Labels", s: "Sized to your jars", href: "/custom-printing#jars" },
      { t: "Bulk & Wholesale", s: "Big runs, better rates", href: "/custom-printing#bulk" },
      { t: "Print Quote", s: "Tell us your specs", href: "/quote?service=printing" },
    ]},
  { id: "tshirts", label: "T-Shirts", href: "/t-shirts", all: "View all apparel",
    blurb: "Custom tees, hoodies and merch for your brand and team.",
    items: [
      { t: "DTF Printing", s: "Full color, any design", href: "/t-shirts#dtf" },
      { t: "Screen Printing", s: "Best for bulk runs", href: "/t-shirts#screen" },
      { t: "Hoodies & Merch", s: "Hoodies, hats, totes", href: "/t-shirts#merch" },
      { t: "Brand & Team Wear", s: "Staff + event shirts", href: "/t-shirts#team" },
    ]},
  { id: "animation", label: "Animation", href: "/animation", all: "View all animation",
    blurb: "3D animated reels that make your brand move.",
    items: [
      { t: "3D Mascot Reels", s: "Your character, animated", href: "/animation#mascot" },
      { t: "Product Promo Videos", s: "Show off your packs", href: "/animation#promo" },
      { t: "Logo Animation", s: "Intros & stingers", href: "/animation#logo" },
      { t: "Social Ad Packs", s: "Reels, stories, TikTok", href: "/animation#ads" },
    ]},
];
