/* =====================================================================
   MYLAR MONKEY: COLLECTIONS LIST
   This is the only file you need to edit to add designs.

   CATEGORIES: the tabs at the top, in this order. Add a new one anytime.
   COLLECTIONS: each set = one product.
     id      : short unique word, used in links (mylarmonkey.com/#c=cereal)
     name    : shown on the card
     cat     : one of the category ids below
     prefix  : 2-5 letters for design codes (MM-CRL-01 …)
     price   : optional, overrides the default $199 (e.g. price: 179)
     isNew   : true = gets a NEW badge and shows first under "Newest"
     items   : the flavors: { img: "designs/file.jpg", name: "Flavor name" }

   Christmas sets always pin to the top of the page.
   ===================================================================== */

const CATEGORIES = [
  { id: "christmas", name: "Christmas", emoji: "🎄" },
  { id: "donuts",    name: "Donuts",    emoji: "🍩" },
  { id: "candy",     name: "Candy",     emoji: "🍬" },
  { id: "cereal",    name: "Cereal",    emoji: "🥣" },
  { id: "icecream",  name: "Ice Cream", emoji: "🍦" },
  // { id: "cookies", name: "Cookies", emoji: "🍪" },
  // { id: "drinks",  name: "Drinks",  emoji: "🥤" },
  // { id: "chips",   name: "Chips",   emoji: "🍟" },
];

const COLLECTIONS = [
  { id: "christmas-premades", name: "Christmas Premades", cat: "christmas", prefix: "XMS", price: 179, isNew: true, items: [
    { img: "designs/xmas-01.jpg", name: "Christmas Crunch" },
    { img: "designs/xmas-02.jpg", name: "Gingerbread Cookies" },
    { img: "designs/xmas-03.jpg", name: "Christmas Sweater Crunch" },
    { img: "designs/xmas-04.jpg", name: "Santa's Sleigh Crunch" },
    { img: "designs/xmas-05.jpg", name: "Gift Box Crunch" },
    { img: "designs/xmas-06.jpg", name: "Hot Chocolate Candies" },
    { img: "designs/xmas-07.jpg", name: "Holiday Frosting Crunch" },
    { img: "designs/xmas-08.jpg", name: "White Chocolate Peppermint" },
    { img: "designs/xmas-09.jpg", name: "Holly Jolly Rice Treats" },
    { img: "designs/xmas-10.jpg", name: "Holiday Mint Candies" },
  ]},

  /* ---------- CHRISTMAS (add sets here, they pin to the top) ----------
  { id: "xmas-treats", name: "Christmas Treats", cat: "christmas", prefix: "XMS", isNew: true, items: [
    { img: "designs/xmas-01.jpg", name: "Candy Cane Crunch" },
  ]},
  */

  { id: "donut-shop", name: "Donut Shop", cat: "donuts", prefix: "DNT", items: [
    { img: "designs/donut-01.jpg", name: "Blue Raspberry Kreme" },
    { img: "designs/donut-02.jpg", name: "Mango Tango Kreme" },
    { img: "designs/donut-03.jpg", name: "Peanut Butter Cup Kreme" },
    { img: "designs/donut-04.jpg", name: "Matcha Vanilla Kreme" },
    { img: "designs/donut-05.jpg", name: "Blueberry Cheesecake Kreme" },
    { img: "designs/donut-06.jpg", name: "Cookies & Cream Kreme" },
    { img: "designs/donut-07.jpg", name: "Strawberry Sprinkle Kreme" },
    { img: "designs/donut-08.jpg", name: "Chocolate Fudge Kreme" },
    { img: "designs/donut-09.jpg", name: "Salted Caramel Kreme" },
    { img: "designs/donut-10.jpg", name: "S'mores Kreme" },
  ]},

  { id: "candy-store", name: "Candy Store", cat: "candy", prefix: "CND", items: [
    { img: "designs/candy-01.jpg", name: "Banana Taffy" },
    { img: "designs/candy-02.jpg", name: "Blue Raspberry Punch" },
    { img: "designs/candy-03.jpg", name: "Blueberry Bits" },
    { img: "designs/candy-04.jpg", name: "Chocolate Candy Cookies" },
    { img: "designs/candy-05.jpg", name: "Kiwi Strawberry" },
    { img: "designs/candy-06.jpg", name: "Fruity Loops" },
    { img: "designs/candy-07.jpg", name: "Grape Gummies" },
    { img: "designs/candy-08.jpg", name: "Watermelon Bubble Gum" },
    { img: "designs/candy-09.jpg", name: "Tropical Mango" },
  ]},

  { id: "cereal-box", name: "Cereal Box", cat: "cereal", prefix: "CRL", items: [
    { img: "designs/cereal-01.jpg", name: "Fruity Pebbles" },
    { img: "designs/cereal-02.jpg", name: "Mystery Crunch" },
    { img: "designs/cereal-03.jpg", name: "Froot Loops" },
    { img: "designs/cereal-04.jpg", name: "Cinnamon Toast" },
    { img: "designs/cereal-05.jpg", name: "Crunch Berries" },
    { img: "designs/cereal-06.jpg", name: "Golden Grahams" },
    { img: "designs/cereal-07.jpg", name: "Frosted Flakes" },
    { img: "designs/cereal-08.jpg", name: "Fruity Rabbit" },
    { img: "designs/cereal-09.jpg", name: "Cookie Crisp" },
    { img: "designs/cereal-10.jpg", name: "Honey Smacks" },
  ]},

  { id: "ice-cream-pints", name: "Ice Cream Pints", cat: "icecream", prefix: "ICE", items: [
    { img: "designs/icecream-01.jpg", name: "Milk & Cookies" },
    { img: "designs/icecream-02.jpg", name: "Banana Fudge Chunk" },
    { img: "designs/icecream-03.jpg", name: "Caramel Cone Dream" },
    { img: "designs/icecream-04.jpg", name: "Marshmallow Fudge Fish" },
    { img: "designs/icecream-05.jpg", name: "Strawberry Cheesecake" },
    { img: "designs/icecream-06.jpg", name: "Chocolate Fudge Brownie" },
    { img: "designs/icecream-07.jpg", name: "Cherry Chocolate Chunk" },
    { img: "designs/icecream-08.jpg", name: "Choc Chip Cookie Dough" },
  ]},
];
