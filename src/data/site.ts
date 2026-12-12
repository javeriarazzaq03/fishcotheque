// All restaurant content lives here so it is easy to change.
import heroImg from "@/assets/real-fish-and-chips-enhanced.webp.asset.json";
import step1 from "@/assets/step1.jpg.asset.json";
import step2 from "@/assets/step2.jpg.asset.json";
import step3 from "@/assets/step3.jpg.asset.json";
import step4 from "@/assets/step4.jpg.asset.json";
import crunch from "@/assets/crunch.jpg.asset.json";
import arch from "@/assets/real-restaurant-front-enhanced.webp.asset.json";
import mars from "@/assets/mars.jpg.asset.json";
import interior from "@/assets/real-dining-room-enhanced.webp.asset.json";
import pie from "@/assets/pie.jpg.asset.json";
import scampi from "@/assets/scampi.jpg.asset.json";
import dessert2 from "@/assets/real-pudding-enhanced.webp.asset.json";
import printedMenu from "@/assets/real-printed-menu-enhanced.webp.asset.json";
import neonSign from "@/assets/real-neon-sign-enhanced.webp.asset.json";
import seafood from "@/assets/real-seafood-and-chips-enhanced.webp.asset.json";
import shopWindow from "@/assets/real-shop-window-enhanced.webp.asset.json";
import retroDecor from "@/assets/real-retro-decor-enhanced.webp.asset.json";
import burger from "@/assets/real-burger-and-chips-enhanced.webp.asset.json";

export const images = {
  hero: heroImg.url,
  step1: step1.url,
  step2: step2.url,
  step3: step3.url,
  step4: step4.url,
  crunch: crunch.url,
  arch: arch.url,
  mars: mars.url,
  interior: interior.url,
  pie: pie.url,
  scampi: scampi.url,
  dessert2: dessert2.url,
  printedMenu: printedMenu.url,
  neonSign: neonSign.url,
  seafood: seafood.url,
  shopWindow: shopWindow.url,
  retroDecor: retroDecor.url,
  burger: burger.url,
};

export const settings = {
  /** Keep false until the owner confirms the award wording. */
  showAward: false,
};

export const site = {
  name: "Fishcotheque",
  tagline: "London's iconic retro fish & chip shop under the railway bridge",
  demoLabel: "Concept demo. Not the official Fishcotheque website.",
  photoNotice: "Supplied restaurant photos have been AI-enhanced; fine details may differ. Menu photo uses conventional sharpening to avoid invented text. Labelled sample images remain illustrative. Prices may change, please check in store.",
  address: {
    line1: "79A Waterloo Rd",
    line2: "South Bank, London SE1 8UD",
    note: "Under the railway bridge, across from Waterloo Station",
    mapQuery: "Fishcotheque, 79A Waterloo Rd, London SE1 8UD",
  },
  phones: [
    { label: "+44 20 7803 9892", tel: "+442078039892" },
    { label: "+44 20 7928 1484", tel: "+442079281484" },
  ],
  // day: 0 = Sunday ... 6 = Saturday. Times are London time, 24h.
  hours: [
    { label: "Monday", day: 1, open: "12:00", close: "23:00" },
    { label: "Tuesday", day: 2, open: "12:00", close: "23:00" },
    { label: "Wednesday", day: 3, open: "12:00", close: "23:00" },
    { label: "Thursday", day: 4, open: "12:00", close: "23:00" },
    { label: "Friday", day: 5, open: "12:00", close: "23:00" },
    { label: "Saturday", day: 6, open: "12:00", close: "23:00" },
    { label: "Sunday", day: 0, open: "12:00", close: "22:00" },
  ],
  hoursSummary: ["Mon to Sat 12:00 to 23:00", "Sun 12:00 to 22:00"],
  facilities: [
    "Table service",
    "Takeaway",
    "Reservations",
    "Wheelchair accessible entrance and seating",
    "Restroom",
    "Family and group friendly",
    "Cards and contactless",
    "No dedicated parking",
  ],
  transport: [
    "Waterloo Underground (Bakerloo, Jubilee, Northern, Waterloo & City) is a short walk",
    "Waterloo National Rail station is directly across the road",
    "No dedicated parking nearby, public transport recommended",
  ],
  ratings: {
    google: { score: "4.6", outOf: "5", count: "6,500+", url: "https://www.google.com/maps/search/?api=1&query=Fishcotheque+79A+Waterloo+Rd+London" },
    tripadvisor: { count: "2,700+", url: "https://www.tripadvisor.co.uk/Search?q=Fishcotheque" },
  },
  award: "Named one of London's Top 5 chippies by BBC Travel and The Chippy Tour, 2026",
  dietaryNotice:
    "Halal and vegetarian options available. Food is fried in nut oil. Please tell staff about any allergy before ordering.",
  ordering: {
    // PLACEHOLDERS: paste the real links here.
    uberEats: "#uber-eats-link-placeholder",
    deliveroo: "#deliveroo-link-placeholder",
  },
  social: {
    // PLACEHOLDERS until the owner confirms the accounts.
    facebook: "#facebook-placeholder",
    instagram: "#instagram-placeholder",
  },
  highlights: [
    { title: "Fresh, never frozen", text: "Fish arrives fresh and is battered to order." },
    { title: "Fried in nut oil", text: "For that famously crisp, golden crunch." },
    { title: "Retro 1970s decor", text: "Nautical charm, disco and jazz on the stereo." },
    { title: "Steps from Waterloo", text: "Right across the road, under the railway bridge." },
  ],
};

export type MenuItem = {
  name: string;
  price?: string; // undefined = "Ask in store"
  note?: string;
  vegetarianTbc?: boolean;
};
export type MenuCategory = { id: string; title: string; subtitle?: string; items: MenuItem[] };

export const ASK = "Ask in store";

export const menu: MenuCategory[] = [
  {
    id: "fried-fish",
    title: "Original Fried Fish",
    subtitle: "With chips or salad",
    items: [
      { name: "Cod", price: "Medium £20.95 · Large £22.95", note: "Takeaway from about £14.95" },
      { name: "Haddock", price: "Large £22.95", note: "Takeaway from about £16.95" },
      { name: "Rock Salmon", price: "Medium £20.95" },
      { name: "Plaice & Chips" },
      { name: "Cod Fish Cakes (2)", price: "£18.95" },
      { name: "Wholetail Scampi with chips & salad" },
      { name: "Calamari Rings with chips & salad", price: "£18.95" },
    ],
  },
  { id: "grilled", title: "Grilled", items: [{ name: "Seabass Fillets (2) with chips & salad", price: "£22.95" }] },
  {
    id: "starters",
    title: "Starters",
    items: [
      { name: "Whitebait" },
      { name: "Wholetail Scampi", price: "£8.95" },
      { name: "Calamari Rings", price: "£8.95" },
    ],
  },
  {
    id: "salads",
    title: "Salads",
    items: [
      { name: "Greek", price: "£7.95", vegetarianTbc: true },
      { name: "Coleslaw", vegetarianTbc: true },
      { name: "Mixed", vegetarianTbc: true },
      { name: "Green", vegetarianTbc: true },
    ],
  },
  {
    id: "pies",
    title: "Pies & Sausages",
    subtitle: "With chips",
    items: [
      { name: "Steak & Kidney Pie", price: "£12.95" },
      { name: "Saveloy", price: "£9.95" },
      { name: "Chicken & Mushroom Pie" },
      { name: "Beef & Onion Pie" },
      { name: "Plain Sausage" },
      { name: "Battered Sausage" },
    ],
  },
  {
    id: "burgers",
    title: "Burgers",
    subtitle: "With chips",
    items: [
      { name: "1/4 lb Beef" },
      { name: "1/2 lb Beef" },
      { name: "Chicken" },
      { name: "Fresh Cod Fish" },
      { name: "Veggie", vegetarianTbc: true },
    ],
  },
  {
    id: "sides",
    title: "Sides",
    items: [
      { name: "Mushy Peas", vegetarianTbc: true },
      { name: "Curry Sauce", vegetarianTbc: true },
      { name: "Gravy" },
      { name: "Baked Beans", vegetarianTbc: true },
      { name: "Onion Rings", vegetarianTbc: true },
      { name: "Bread & Butter", vegetarianTbc: true },
      { name: "Bread Roll", vegetarianTbc: true },
      { name: "Pickled Onion", vegetarianTbc: true },
      { name: "Pickled Egg", vegetarianTbc: true },
      { name: "Pickled Gherkin", price: "£1.00", vegetarianTbc: true },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "With ice cream",
    items: [
      { name: "Deep-Fried Battered Mars Bar", price: "about £5.95", vegetarianTbc: true },
      { name: "Sticky Toffee Pudding", price: "£6.95", vegetarianTbc: true },
      { name: "Apple Pie", vegetarianTbc: true },
    ],
  },
  {
    id: "cold-drinks",
    title: "Cold Drinks",
    items: [
      "Coke", "Coke Zero", "Diet Coke", "Fanta", "Sprite", "Dr Pepper", "Lipton Ice Tea",
      "Apple juice", "Orange juice", "Still water", "Sparkling water",
      "Chocolate milkshake", "Strawberry milkshake", "Banana milkshake",
    ].map((name) => ({ name, vegetarianTbc: true })),
  },
  {
    id: "hot-drinks",
    title: "Hot Drinks & Bar",
    items: [
      "Breakfast tea", "Earl Grey", "Green tea", "Peppermint", "Latte", "Cappuccino",
      "Americano", "Espresso", "Hot chocolate", "Iced coffee", "Beer and alcohol",
    ].map((name) => ({ name, vegetarianTbc: true })),
  },
];

export const signatureDishes = [
  { name: "Cod & Chips", price: "From £20.95", image: images.hero, sample: false, alt: "Battered fish with salad and a separate plate of chips at Fishcotheque" },
  { name: "Haddock & Chips", price: "Large £22.95", image: images.step4, sample: true, alt: "Haddock and chips, illustrative photo" },
  { name: "Wholetail Scampi", price: "Starter £8.95", image: images.scampi, sample: true, alt: "Wholetail scampi, illustrative photo" },
  { name: "Steak & Kidney Pie", price: "£12.95", image: images.pie, sample: true, alt: "Pie and chips, illustrative photo" },
  { name: "Deep-Fried Mars Bar", price: "About £5.95", image: images.mars, sample: true, alt: "Deep-fried Mars Bar, illustrative photo" },
  { name: "Sticky Toffee Pudding", price: "£6.95", image: images.dessert2, sample: false, alt: "Pudding topped with ice cream and sauce at Fishcotheque" },
];

export const storySteps = [
  { title: "Fresh fillet", text: "Fresh fish, never frozen, delivered and hand-prepared in the kitchen.", image: images.step1 },
  { title: "Dipped in batter", text: "Each fillet is dipped in our light, golden batter to order.", image: images.step2 },
  { title: "Into the fryer", text: "Dropped into bubbling nut oil for that legendary crunch.", image: images.step3 },
  { title: "Served golden", text: "Plated with thick chips, lemon and a splash of vinegar.", image: images.step4 },
];

export const timeline = [
  { era: "The arch", text: "A little chip shop takes root beneath the railway bridge on Waterloo Road, opposite one of London's busiest stations." },
  { era: "The sound", text: "Disco and jazz fill the room. The shop is tied to Pat Fish, frontman of the band The Jazz Butcher." },
  { era: "The look", text: "Nautical decor, portholes and retro 1970s charm turn a quick supper into an occasion." },
  { era: "The regulars", text: "Commuters, theatre-goers and well-known visitors such as comedian Lee Evans and politician John Prescott." },
  { era: "Today", text: "Thousands of five-star moments later, still frying fresh fish to order, seven days a week." },
];

export type GalleryItem = { src: string; alt: string; category: "Food" | "Interior" | "Exterior"; tall?: boolean };
export const gallery: GalleryItem[] = [
  { src: images.hero, alt: "Battered fish, salad and chips at Fishcotheque", category: "Food" },
  { src: images.interior, alt: "Guests in the Fishcotheque dining room", category: "Interior" },
  { src: images.arch, alt: "Fishcotheque sign above the Waterloo Road entrance", category: "Exterior" },
  { src: images.dessert2, alt: "Pudding with ice cream and sauce", category: "Food", tall: true },
  { src: images.neonSign, alt: "Fishcotheque neon fish sign", category: "Interior" },
  { src: images.seafood, alt: "Battered seafood, onion rings, salad and chips", category: "Food" },
  { src: images.shopWindow, alt: "Colourful Fishcotheque shop window", category: "Exterior" },
  { src: images.retroDecor, alt: "Model buses, cars and vintage posters inside Fishcotheque", category: "Interior" },
  { src: images.burger, alt: "Burger and chips at Fishcotheque", category: "Food" },
  { src: images.printedMenu, alt: "Fishcotheque printed restaurant menu", category: "Interior", tall: true },
];

/**
 * 3D models expected in /public/models/ (Draco-compressed .glb, textures 2K or smaller).
 * Set `available: true` once a file is added. Only use commercially licensed models
 * and record the credit here.
 */
export const models = {
  heroTray: { file: "/models/fish-chips-tray.glb", available: false, credit: "" },
  rawFillet: { file: "/models/raw-fillet.glb", available: false, credit: "" },
  batteredFish: { file: "/models/battered-fish.glb", available: false, credit: "" },
  fishSplit: { file: "/models/battered-fish-split.glb", available: false, credit: "" },
  fryer: { file: "/models/fryer-oil.glb", available: false, credit: "" },
  railwayArch: { file: "/models/railway-arch-shopfront.glb", available: false, credit: "" },
  train: { file: "/models/train.glb", available: false, credit: "" },
  marsBar: { file: "/models/battered-mars-bar.glb", available: false, credit: "" },
  vinegarBottle: { file: "/models/vinegar-bottle.glb", available: false, credit: "" },
  lemonWedge: { file: "/models/lemon-wedge.glb", available: false, credit: "" },
};
