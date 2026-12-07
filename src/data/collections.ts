/* =====================================================================
   MYLAR MONKEY: PREMADE COLLECTIONS
   This is the only file you need to edit to add premade designs.

   CATEGORIES: the tabs, in this order. Add a new one anytime.
   COLLECTIONS: each set = one product.
     id      : short unique word, used in links (/premades#c=cereal-box)
     name    : shown on the card
     cat     : one of the category ids
     prefix  : 2-5 letters for design codes (MM-CRL-01 …)
     price   : optional, overrides the default $199
     isNew   : true = NEW badge, shows first under "Newest"
     items   : flavors, img is the file name inside public/premades/designs/
   Christmas sets always pin to the top.
   ===================================================================== */

export type Category = { id: string; name: string; emoji: string };
export type Flavor = { img: string; name: string };
export type Collection = { id: string; name: string; cat: string; prefix: string; price?: number; isNew?: boolean; items: Flavor[] };

export const CATEGORIES: Category[] = [
  { id: "christmas", name: "Christmas", emoji: "🎄" },
  { id: "donuts", name: "Donuts", emoji: "🍩" },
  { id: "candy", name: "Candy", emoji: "🍬" },
  { id: "cereal", name: "Cereal", emoji: "🥣" },
  { id: "icecream", name: "Ice Cream", emoji: "🍦" },
  // { id: "cookies", name: "Cookies", emoji: "🍪" },
  // { id: "drinks",  name: "Drinks",  emoji: "🥤" },
];

export const COLLECTIONS: Collection[] = [
  { id: "christmas-premades", name: "Christmas Premades", cat: "christmas", prefix: "XMS", price: 179, isNew: true, items: [
    { img: "xmas-01.jpg", name: "Christmas Crunch" },
    { img: "xmas-02.jpg", name: "Gingerbread Cookies" },
    { img: "xmas-03.jpg", name: "Christmas Sweater Crunch" },
    { img: "xmas-04.jpg", name: "Santa's Sleigh Crunch" },
    { img: "xmas-05.jpg", name: "Gift Box Crunch" },
    { img: "xmas-06.jpg", name: "Hot Chocolate Candies" },
    { img: "xmas-07.jpg", name: "Holiday Frosting Crunch" },
    { img: "xmas-08.jpg", name: "White Chocolate Peppermint" },
    { img: "xmas-09.jpg", name: "Holly Jolly Rice Treats" },
    { img: "xmas-10.jpg", name: "Holiday Mint Candies" },
  ]},

  { id: "christmas-premades-2", name: "Christmas Premades 2", cat: "christmas", prefix: "XM2", price: 179, isNew: true, items: [
    { img: "xmas2-01.jpg", name: "Frosty Penguins" },
    { img: "xmas2-02.jpg", name: "Twizzlers Canes" },
    { img: "xmas2-03.jpg", name: "Cotton Candy Canes" },
    { img: "xmas2-04.jpg", name: "Cakesters Sugar Cookie" },
    { img: "xmas2-05.jpg", name: "Laffy Taffy Canes" },
    { img: "xmas2-06.jpg", name: "Hot Cocoa" },
    { img: "xmas2-07.jpg", name: "Bubble Tape" },
    { img: "xmas2-08.jpg", name: "Snowballs" },
    { img: "xmas2-09.jpg", name: "Snickerdoodle Milk" },
    { img: "xmas2-10.jpg", name: "Snickers Pie" },
  ]},

  { id: "donut-shop", name: "Donut Shop", cat: "donuts", prefix: "DNT", items: [
    { img: "donut-01.jpg", name: "Blue Raspberry Kreme" },
    { img: "donut-02.jpg", name: "Mango Tango Kreme" },
    { img: "donut-03.jpg", name: "Peanut Butter Cup Kreme" },
    { img: "donut-04.jpg", name: "Matcha Vanilla Kreme" },
    { img: "donut-05.jpg", name: "Blueberry Cheesecake Kreme" },
    { img: "donut-06.jpg", name: "Cookies & Cream Kreme" },
    { img: "donut-07.jpg", name: "Strawberry Sprinkle Kreme" },
    { img: "donut-08.jpg", name: "Chocolate Fudge Kreme" },
    { img: "donut-09.jpg", name: "Salted Caramel Kreme" },
    { img: "donut-10.jpg", name: "S'mores Kreme" },
  ]},

  { id: "candy-store", name: "Candy Store", cat: "candy", prefix: "CND", items: [
    { img: "candy-01.jpg", name: "Banana Taffy" },
    { img: "candy-02.jpg", name: "Blue Raspberry Punch" },
    { img: "candy-03.jpg", name: "Blueberry Bits" },
    { img: "candy-04.jpg", name: "Chocolate Candy Cookies" },
    { img: "candy-05.jpg", name: "Kiwi Strawberry" },
    { img: "candy-06.jpg", name: "Fruity Loops" },
    { img: "candy-07.jpg", name: "Grape Gummies" },
    { img: "candy-08.jpg", name: "Watermelon Bubble Gum" },
    { img: "candy-09.jpg", name: "Tropical Mango" },
  ]},

  { id: "cereal-box", name: "Cereal Box", cat: "cereal", prefix: "CRL", items: [
    { img: "cereal-01.jpg", name: "Fruity Pebbles" },
    { img: "cereal-02.jpg", name: "Mystery Crunch" },
    { img: "cereal-03.jpg", name: "Froot Loops" },
    { img: "cereal-04.jpg", name: "Cinnamon Toast" },
    { img: "cereal-05.jpg", name: "Crunch Berries" },
    { img: "cereal-06.jpg", name: "Golden Grahams" },
    { img: "cereal-07.jpg", name: "Frosted Flakes" },
    { img: "cereal-08.jpg", name: "Fruity Rabbit" },
    { img: "cereal-09.jpg", name: "Cookie Crisp" },
    { img: "cereal-10.jpg", name: "Honey Smacks" },
  ]},

  { id: "ice-cream-pints", name: "Ice Cream Pints", cat: "icecream", prefix: "ICE", items: [
    { img: "icecream-01.jpg", name: "Milk & Cookies" },
    { img: "icecream-02.jpg", name: "Banana Fudge Chunk" },
    { img: "icecream-03.jpg", name: "Caramel Cone Dream" },
    { img: "icecream-04.jpg", name: "Marshmallow Fudge Fish" },
    { img: "icecream-05.jpg", name: "Strawberry Cheesecake" },
    { img: "icecream-06.jpg", name: "Chocolate Fudge Brownie" },
    { img: "icecream-07.jpg", name: "Cherry Chocolate Chunk" },
    { img: "icecream-08.jpg", name: "Choc Chip Cookie Dough" },
  ]},
];
