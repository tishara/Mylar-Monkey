/* =====================================================================
   SERVICE PAGES: Custom Designs, Custom Printing, T-Shirts, Animation.
   All four pages use the same template (src/pages/ServicePage.tsx).
   Titles: { a: "white text", b: "lime text", br: true = new line before lime }
   ===================================================================== */
export type Title = { a: string; b: string; br?: boolean };
export type Offer = { id: string; t: string; d: string; ph: string; pill?: string; pillClass?: string; svc?: string };
export type Price = { tag: string; t: string; amt: string; per?: string; list: string[]; hot?: boolean; cta?: string; href?: string };
export type Service = {
  slug: string; navId: string; svc: string; title: string; crumb: string; desc: string; eyebrow: string;
  h1: Title; lead: string; cta: string; cta2: { label: string; href: string };
  heroPh: string; heroRatio: string; artMax: string; video: boolean; sticker: { small: string; big: string };
  offerEyebrow: string; offerH2: Title; offerCols: string; offers: Offer[];
  specEyebrow: string; specH2: Title; specLead: string; specs: string[][];
  steps: { t: string; d: string }[]; galH2: Title; galRatio: string; gallery: { label: string; wide?: boolean }[];
  priceH2: Title; prices: Price[]; priceNote: string; faq: { q: string; a: string }[];
  bandH2: Title; bandLead: string;
};

export const SERVICES: Service[] = [
  {
    "slug": "custom-designs",
    "navId": "design",
    "svc": "design",
    "title": "Custom Designs",
    "crumb": "Custom Design",
    "desc": "Custom mylar bag, jar, label and soda can designs from $20, with free mockups and a free all-in-one menu.",
    "eyebrow": "Custom design studio",
    "h1": {
      "a": "Designs that",
      "b": "sell the bag",
      "br": true
    },
    "lead": "Your own one-of-one packaging design: mylar bags, jars, labels, soda cans, mascots and brand kits. Every custom design comes with free mockups and a free all-in-one menu.",
    "cta": "Start a custom design",
    "cta2": {
      "label": "See premades instead",
      "href": "/premades"
    },
    "heroPh": "Design showcase · bag + jar mockups · 1000×1250",
    "heroRatio": "4/5",
    "artMax": "460px",
    "video": false,
    "sticker": {
      "small": "Custom design",
      "big": "FROM $20"
    },
    "offerEyebrow": "What we design",
    "offerH2": {
      "a": "Every kind of",
      "b": "packaging design",
      "br": true
    },
    "offerCols": "g3",
    "offers": [
      {
        "id": "bags",
        "t": "Mylar Bag Design",
        "d": "Front and back artwork for your bags, set up print-ready for our printer.",
        "ph": "Bag design · 1600×1000",
        "pill": "From $20",
        "svc": "design"
      },
      {
        "id": "jars",
        "t": "Jar & Label Design",
        "d": "Labels sized for your jars and tins, plus lid stickers.",
        "ph": "Jar label design · 1600×1000",
        "svc": "design"
      },
      {
        "id": "cans",
        "t": "Soda Can Design",
        "d": "Full wrap can designs that look real on shelf and on screen.",
        "ph": "Soda can design · 1600×1000",
        "svc": "design"
      },
      {
        "id": "mascots",
        "t": "Mascots & Illustration",
        "d": "A character built for your brand, ready for bags, merch and animation.",
        "ph": "Mascot illustration · 1600×1000",
        "svc": "design"
      },
      {
        "id": "brand",
        "t": "Logo & Brand Kit",
        "d": "Logo, colors and fonts so every pack, tee and post matches.",
        "ph": "Brand kit · 1600×1000",
        "svc": "design"
      },
      {
        "id": "mockups",
        "t": "Mockups & Menus",
        "d": "Photo-real mockups and an all-in-one flavor menu, free with custom design.",
        "ph": "Mockups + menu · 1600×1000",
        "pill": "Free",
        "svc": "design"
      }
    ],
    "specEyebrow": "What you get",
    "specH2": {
      "a": "Every design",
      "b": "includes",
      "br": true
    },
    "specLead": "We design for print first, so what you approve on screen is what comes off the printer.",
    "specs": [
      [
        "Price",
        "From $20 per custom bag design"
      ],
      [
        "Free extras",
        "Product mockups + all-in-one menu"
      ],
      [
        "Files",
        "Print-ready files, sized for your packaging"
      ],
      [
        "Formats",
        "Bags, jars, labels, soda cans, apparel"
      ],
      [
        "Printing",
        "Add printing: 128 bags, $199 shipped"
      ],
      [
        "Proof",
        "You approve a proof before anything prints"
      ]
    ],
    "steps": [
      {
        "t": "Brief",
        "d": "Tell us your brand, flavor names, colors and the vibe you want."
      },
      {
        "t": "First draft",
        "d": "We design a first version and send mockups."
      },
      {
        "t": "Revisions",
        "d": "Tweak colors, text and details until it's right."
      },
      {
        "t": "Print-ready",
        "d": "Get final files, or send it straight to print with us."
      }
    ],
    "galH2": {
      "a": "Fresh off the",
      "b": "drawing board",
      "br": true
    },
    "galRatio": "3/4",
    "gallery": [
      {
        "label": "Design 1 · 3:4"
      },
      {
        "label": "Design 2 · 3:4"
      },
      {
        "label": "Design 3 · 3:4"
      },
      {
        "label": "Design 4 · 3:4"
      },
      {
        "label": "Before / after · 16:9",
        "wide": true
      },
      {
        "label": "Design 5 · 3:4"
      },
      {
        "label": "Design 6 · 3:4"
      }
    ],
    "priceH2": {
      "a": "Simple ",
      "b": "pricing"
    },
    "prices": [
      {
        "tag": "Most popular",
        "t": "Custom Bag Design",
        "amt": "$20",
        "list": [
          "Front + back artwork",
          "Free mockups",
          "Free all-in-one menu",
          "Print-ready files"
        ],
        "per": "/ design",
        "hot": true,
        "cta": "Start my design"
      },
      {
        "tag": "Design + print",
        "t": "Design & Print Pack",
        "amt": "$219",
        "list": [
          "Custom design ($20)",
          "128 double-sided bags ($199)",
          "Shipping included",
          "3–5 business days"
        ],
        "per": "/ 128 bags",
        "cta": "Quote design + print",
        "href": "/quote?service=design,printing"
      },
      {
        "tag": "Brand",
        "t": "Jars, Cans & Brand Kits",
        "amt": "Quote",
        "list": [
          "Jar + can designs",
          "Mascots & illustration",
          "Logo & brand kit",
          "Priced to your project"
        ]
      }
    ],
    "priceNote": "Final price is confirmed in your quote before any work starts.",
    "faq": [
      {
        "q": "How do I send my logo and flavor names?",
        "a": "Upload them on the quote form or send them in our Instagram DM. We'll confirm everything before starting."
      },
      {
        "q": "Do I get to see it before it prints?",
        "a": "Yes. You get a mockup proof to approve before anything goes to print."
      },
      {
        "q": "Can I use my design somewhere else?",
        "a": "Yes, you get print-ready files. Tell us where you plan to use them so we size them right."
      },
      {
        "q": "Can you match an existing brand style?",
        "a": "Yes. Send references, your current packaging or your brand colors and we'll design to match."
      }
    ],
    "bandH2": {
      "a": "Ready for a design",
      "b": "nobody else has?",
      "br": true
    },
    "bandLead": "Send your idea and we'll come back with a quote and timeline."
  },
  {
    "slug": "custom-printing",
    "navId": "printing",
    "svc": "printing",
    "title": "Custom Printing",
    "crumb": "Custom Printing",
    "desc": "Custom printed mylar bags: 128 double-sided bags for $199 shipped in 3–5 business days. Holographic bags, stickers and labels.",
    "eyebrow": "In-house printing",
    "h1": {
      "a": "Print it",
      "b": "loud",
      "br": true
    },
    "lead": "Double-sided custom mylar bags printed in-house and shipped to your door. Bring your own design, pick a premade, or let us design it.",
    "cta": "Get a print quote",
    "cta2": {
      "label": "Shop premades",
      "href": "/premades"
    },
    "heroPh": "Printing footage / photo · 1000×1000",
    "heroRatio": "1/1",
    "artMax": "460px",
    "video": false,
    "sticker": {
      "small": "128 bags",
      "big": "$199 SHIPPED"
    },
    "offerEyebrow": "What we print",
    "offerH2": {
      "a": "Packaging that",
      "b": "stands out",
      "br": true
    },
    "offerCols": "g3",
    "offers": [
      {
        "id": "bags",
        "t": "Custom Mylar Bags",
        "d": "128 double-sided custom bags per pack, with your design, logo and QR.",
        "ph": "Printed bags · 1600×1000",
        "pill": "$199 / 128",
        "svc": "printing"
      },
      {
        "id": "holo",
        "t": "Holographic Bags",
        "d": "Holo finish that flashes under light. Available on bags only.",
        "ph": "Holo bags · 1600×1000",
        "pill": "Bags only",
        "pillClass": "g",
        "svc": "printing"
      },
      {
        "id": "labels",
        "t": "Stickers & Labels",
        "d": "Die-cut stickers, label sheets and rolls for your packs.",
        "ph": "Stickers & labels · 1600×1000",
        "svc": "printing"
      },
      {
        "id": "jars",
        "t": "Jar Labels",
        "d": "Labels printed to fit your jars and tins.",
        "ph": "Jar labels · 1600×1000",
        "svc": "printing"
      },
      {
        "id": "bulk",
        "t": "Bulk & Wholesale",
        "d": "Bigger runs and repeat orders, priced to your volume.",
        "ph": "Bulk boxes · 1600×1000",
        "svc": "printing"
      },
      {
        "id": "premade",
        "t": "Premade + Print",
        "d": "Pick a premade design, add your logo + QR, and we print it.",
        "ph": "Premade bags · 1600×1000",
        "pill": "From $179",
        "svc": "premades"
      }
    ],
    "specEyebrow": "Specs",
    "specH2": {
      "a": "The ",
      "b": "details"
    },
    "specLead": "Printed on a roll printer that prints full sheets, so colors stay sharp across the whole run.",
    "specs": [
      [
        "Pack",
        "128 custom bags"
      ],
      [
        "Print",
        "Double-sided, full color"
      ],
      [
        "Price",
        "$199 shipped (Christmas premades $179)"
      ],
      [
        "Delivery",
        "3–5 business days, shipping included"
      ],
      [
        "Holo finish",
        "Available on bags only"
      ],
      [
        "Your art",
        "Your design, a premade, or a $20 custom design"
      ],
      [
        "Sizes",
        "Tell us your bag size in your quote"
      ]
    ],
    "steps": [
      {
        "t": "Send your art",
        "d": "Upload your design, or pick a premade and add your logo + QR."
      },
      {
        "t": "Approve the proof",
        "d": "We send a mockup so you can check every detail."
      },
      {
        "t": "We print",
        "d": "Your bags are printed in-house, double-sided."
      },
      {
        "t": "Shipped to you",
        "d": "Delivered in 3–5 business days, shipping included."
      }
    ],
    "galH2": {
      "a": "Straight off",
      "b": "the printer",
      "br": true
    },
    "galRatio": "3/4",
    "gallery": [
      {
        "label": "Print run video · 16:9",
        "wide": true
      },
      {
        "label": "Bag close-up · 3:4"
      },
      {
        "label": "Holo bag · 3:4"
      },
      {
        "label": "Stack of bags · 3:4"
      },
      {
        "label": "Labels · 3:4"
      },
      {
        "label": "Packed order · 3:4"
      }
    ],
    "priceH2": {
      "a": "Print ",
      "b": "pricing"
    },
    "prices": [
      {
        "tag": "Most popular",
        "t": "Custom Bags",
        "amt": "$199",
        "list": [
          "Double-sided full color",
          "Your design, logo + QR",
          "Shipping included",
          "3–5 business days"
        ],
        "per": "/ 128 bags",
        "hot": true,
        "cta": "Order bags"
      },
      {
        "tag": "Holiday",
        "t": "Christmas Premades",
        "amt": "$179",
        "list": [
          "Pick a holiday premade",
          "Add your logo + QR",
          "Shipping included",
          "Limited season"
        ],
        "per": "/ 128 bags",
        "cta": "Shop Christmas",
        "href": "/premades#c=christmas-premades"
      },
      {
        "tag": "Bulk",
        "t": "Bulk, Holo & Labels",
        "amt": "Quote",
        "list": [
          "Large runs",
          "Holographic bags",
          "Stickers + jar labels",
          "Priced to your volume"
        ]
      }
    ],
    "priceNote": "Need a custom design too? Add one from $20.",
    "faq": [
      {
        "q": "How many bags come in a pack?",
        "a": "Each pack is 128 custom printed bags, double-sided."
      },
      {
        "q": "How long does delivery take?",
        "a": "3–5 business days, and shipping is included in the price."
      },
      {
        "q": "Can I get holographic printing on jars?",
        "a": "Holo finish is available on bags only for now. Jars and labels print in standard finishes."
      },
      {
        "q": "Can I order more than one pack?",
        "a": "Yes. Order as many packs as you need, or ask for a bulk quote for big runs."
      }
    ],
    "bandH2": {
      "a": "Get your bags",
      "b": "printed this week",
      "br": true
    },
    "bandLead": "128 double-sided bags, $199 shipped. Tell us what you need."
  },
  {
    "slug": "t-shirts",
    "navId": "tshirts",
    "svc": "tshirts",
    "title": "T-Shirt Printing",
    "crumb": "T-Shirts",
    "desc": "Custom t-shirt, hoodie and merch printing for brands, teams and events. DTF and screen printing.",
    "eyebrow": "Apparel & merch",
    "h1": {
      "a": "Wear the",
      "b": "brand",
      "br": true
    },
    "lead": "Custom tees, hoodies, hats and merch with your logo, mascot or artwork on them. For your brand, your team or your next drop.",
    "cta": "Get an apparel quote",
    "cta2": {
      "label": "Need a design?",
      "href": "/custom-designs"
    },
    "heroPh": "T-shirt mockup / model shot · 1000×1250",
    "heroRatio": "4/5",
    "artMax": "460px",
    "video": false,
    "sticker": {
      "small": "Custom apparel",
      "big": "MERCH DROP"
    },
    "offerEyebrow": "What we print",
    "offerH2": {
      "a": "Tees, hoodies",
      "b": "& more",
      "br": true
    },
    "offerCols": "g4",
    "offers": [
      {
        "id": "dtf",
        "t": "DTF Printing",
        "d": "Full-color prints with fine detail. Great for mascots and complex art.",
        "ph": "DTF tee · 1600×1000",
        "svc": "tshirts"
      },
      {
        "id": "screen",
        "t": "Screen Printing",
        "d": "Bold, long-lasting prints. Best value on bigger runs.",
        "ph": "Screen print · 1600×1000",
        "svc": "tshirts"
      },
      {
        "id": "merch",
        "t": "Hoodies & Merch",
        "d": "Hoodies, hats, totes and more to match your brand.",
        "ph": "Hoodie / hat · 1600×1000",
        "svc": "tshirts"
      },
      {
        "id": "team",
        "t": "Brand & Team Wear",
        "d": "Staff shirts, event tees and uniforms for your crew.",
        "ph": "Team shirts · 1600×1000",
        "svc": "tshirts"
      }
    ],
    "specEyebrow": "Options",
    "specH2": {
      "a": "Build your",
      "b": "order",
      "br": true
    },
    "specLead": "Tell us the garment, colors, print spots and size breakdown in your quote, and we'll price it up.",
    "specs": [
      [
        "Garments",
        "T-shirts, hoodies, long sleeves, hats, totes"
      ],
      [
        "Print methods",
        "DTF, screen printing"
      ],
      [
        "Print spots",
        "Front, back, sleeve, neck label"
      ],
      [
        "Artwork",
        "Send your own, or add a custom design"
      ],
      [
        "Sizes",
        "Tell us your size breakdown (S–3XL)"
      ],
      [
        "Pricing",
        "Based on garment, quantity and print spots"
      ]
    ],
    "steps": [
      {
        "t": "Choose",
        "d": "Pick garments, colors and where the print goes."
      },
      {
        "t": "Send art",
        "d": "Upload your logo or artwork, or have us design it."
      },
      {
        "t": "Approve mockup",
        "d": "See your design on the garment before we print."
      },
      {
        "t": "Print & ship",
        "d": "We print your order and ship it to you."
      }
    ],
    "galH2": {
      "a": "Fits we've",
      "b": "made",
      "br": true
    },
    "galRatio": "3/4",
    "gallery": [
      {
        "label": "Tee front · 3:4"
      },
      {
        "label": "Tee back · 3:4"
      },
      {
        "label": "Hoodie · 3:4"
      },
      {
        "label": "Hat · 3:4"
      },
      {
        "label": "Lookbook · 16:9",
        "wide": true
      },
      {
        "label": "Tote · 3:4"
      },
      {
        "label": "Team shot · 3:4"
      }
    ],
    "priceH2": {
      "a": "Apparel ",
      "b": "pricing"
    },
    "prices": [
      {
        "tag": "Popular",
        "t": "Custom Tees",
        "amt": "Quote",
        "list": [
          "DTF or screen print",
          "Front + back options",
          "Your art or our design",
          "Mockup before print"
        ],
        "hot": true,
        "cta": "Quote tees"
      },
      {
        "tag": "Merch",
        "t": "Hoodies & Merch",
        "amt": "Quote",
        "list": [
          "Hoodies, hats, totes",
          "Matches your packaging",
          "Great for drops",
          "Mix and match items"
        ]
      },
      {
        "tag": "Bulk",
        "t": "Team & Event Runs",
        "amt": "Quote",
        "list": [
          "Staff + event shirts",
          "Bigger runs, better rates",
          "Size breakdowns",
          "Repeat orders"
        ]
      }
    ],
    "priceNote": "Prices depend on garment, quantity and print spots. We confirm everything in your quote.",
    "faq": [
      {
        "q": "Is there a minimum order?",
        "a": "Tell us how many you need on the quote form and we'll confirm options for that quantity."
      },
      {
        "q": "Can you put my mascot on a shirt?",
        "a": "Yes. Send the artwork, or we can design or redraw your mascot for apparel."
      },
      {
        "q": "Which print method should I pick?",
        "a": "DTF suits detailed, full-color art and smaller runs. Screen printing suits bold designs and bigger runs. We'll recommend one in your quote."
      },
      {
        "q": "Can I mix sizes and colors?",
        "a": "Yes. Add your size and color breakdown to your quote request."
      }
    ],
    "bandH2": {
      "a": "Drop merch that",
      "b": "matches your packs",
      "br": true
    },
    "bandLead": "Send your art and quantities and we'll quote your apparel run."
  },
  {
    "slug": "animation",
    "navId": "animation",
    "svc": "animation",
    "title": "Animation Videos",
    "crumb": "Animation",
    "desc": "3D animated brand reels, mascot animations and product promo videos for Instagram and TikTok.",
    "eyebrow": "3D animation studio",
    "h1": {
      "a": "Make your",
      "b": "brand move",
      "br": true
    },
    "lead": "Scroll-stopping 3D reels starring your mascot and your packs. Built for Instagram and TikTok, with a fresh voiceover, music and text that sells.",
    "cta": "Quote a video",
    "cta2": {
      "label": "See our reels on IG",
      "href": "https://www.instagram.com/mylar.monkey/"
    },
    "heroPh": "Showreel · 9:16 video",
    "heroRatio": "9/16",
    "artMax": "320px",
    "video": true,
    "sticker": {
      "small": "3D reels",
      "big": "ANIMATED"
    },
    "offerEyebrow": "What we animate",
    "offerH2": {
      "a": "Videos that",
      "b": "stop the scroll",
      "br": true
    },
    "offerCols": "g4",
    "offers": [
      {
        "id": "mascot",
        "t": "3D Mascot Reels",
        "d": "Your character brought to life in a short story reel.",
        "ph": "Mascot reel still · 1600×1000",
        "pill": "Popular",
        "svc": "animation"
      },
      {
        "id": "promo",
        "t": "Product Promo Videos",
        "d": "Your bags, jars and flavors shown off in motion.",
        "ph": "Product promo still · 1600×1000",
        "svc": "animation"
      },
      {
        "id": "logo",
        "t": "Logo Animation",
        "d": "Animated logo intros and stingers for your content.",
        "ph": "Logo animation · 1600×1000",
        "svc": "animation"
      },
      {
        "id": "ads",
        "t": "Social Ad Packs",
        "d": "Vertical cuts for Reels, Stories and TikTok, ready to post.",
        "ph": "Ad pack · 1600×1000",
        "svc": "animation"
      }
    ],
    "specEyebrow": "What's included",
    "specH2": {
      "a": "Every reel",
      "b": "comes with",
      "br": true
    },
    "specLead": "Text-driven reels with a fresh voiceover every time, made to keep viewers watching to the end.",
    "specs": [
      [
        "Format",
        "Vertical 9:16 for Instagram + TikTok (other sizes on request)"
      ],
      [
        "Script",
        "Hook, story and call to action written for you"
      ],
      [
        "Voiceover",
        "A unique voiceover for every reel"
      ],
      [
        "Music & text",
        "Music, captions and on-screen text"
      ],
      [
        "Characters",
        "Your mascot kept consistent across every shot"
      ],
      [
        "Revisions",
        "Feedback rounds confirmed in your quote"
      ]
    ],
    "steps": [
      {
        "t": "Brief",
        "d": "Tell us the story, offer and characters."
      },
      {
        "t": "Script & board",
        "d": "We write the script and plan the shots."
      },
      {
        "t": "Animate",
        "d": "We build and animate the scenes in 3D."
      },
      {
        "t": "Deliver",
        "d": "Get ready-to-post files for every platform."
      }
    ],
    "galH2": {
      "a": "Latest",
      "b": "reels",
      "br": true
    },
    "galRatio": "9/16",
    "gallery": [
      {
        "label": "Reel 1 · 9:16"
      },
      {
        "label": "Reel 2 · 9:16"
      },
      {
        "label": "Reel 3 · 9:16"
      },
      {
        "label": "Reel 4 · 9:16"
      }
    ],
    "priceH2": {
      "a": "Video ",
      "b": "packages"
    },
    "prices": [
      {
        "tag": "Starter",
        "t": "Single Reel",
        "amt": "Quote",
        "list": [
          "One vertical reel",
          "Script + voiceover",
          "Music + captions",
          "Ready to post"
        ]
      },
      {
        "tag": "Most popular",
        "t": "Mascot Story Reel",
        "amt": "Quote",
        "list": [
          "Your mascot in 3D",
          "Story-driven script",
          "Unique voiceover",
          "IG + TikTok cuts"
        ],
        "hot": true,
        "cta": "Quote my reel"
      },
      {
        "tag": "Brand",
        "t": "Monthly Content Pack",
        "amt": "Quote",
        "list": [
          "Multiple reels a month",
          "Consistent characters",
          "Offer + drop promos",
          "Priority turnaround"
        ]
      }
    ],
    "priceNote": "Pricing depends on length, characters and number of videos. We confirm it in your quote.",
    "faq": [
      {
        "q": "How long are the reels?",
        "a": "Most reels are short, vertical videos made for Instagram and TikTok. Tell us your target length in your quote."
      },
      {
        "q": "Can you animate my existing mascot?",
        "a": "Yes. Send your character art and we'll keep it consistent across every shot."
      },
      {
        "q": "Do I get a voiceover?",
        "a": "Yes. Every reel gets its own unique voiceover, plus music and on-screen text."
      },
      {
        "q": "Can you make ads for my packaging?",
        "a": "Yes. We can show your bags, jars and flavors, and promote your current offer."
      }
    ],
    "bandH2": {
      "a": "Put your mascot",
      "b": "on screen",
      "br": true
    },
    "bandLead": "Tell us the story and we'll quote your reel."
  }
];
