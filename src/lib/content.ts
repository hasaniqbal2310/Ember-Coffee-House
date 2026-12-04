import cafeInterior from "@/assets/cafe-interior.webp";
import cafeWindow from "@/assets/cafe-window.webp";
import baristaPour from "@/assets/barista-pour.webp";
import coffeeBeans from "@/assets/coffee-beans.webp";
import espresso from "@/assets/espresso.webp";
import latte from "@/assets/latte.webp";
import coldCoffee from "@/assets/cold-coffee.webp";
import tea from "@/assets/tea.webp";
import dessert from "@/assets/dessert.webp";
import breakfast from "@/assets/breakfast.webp";

export const images = {
  cafeInterior,
  cafeWindow,
  baristaPour,
  coffeeBeans,
  espresso,
  latte,
  coldCoffee,
  tea,
  dessert,
  breakfast,
};

export const BRAND = {
  name: "Ember",
  full: "Ember Coffee House",
  tagline: "Crafted slowly. Served beautifully.",
  phoneDisplay: "03712345930",
  phoneTel: "tel:03712345930",
  // Same number in international format for WhatsApp (Pakistan, +92)
  whatsappNumber: "923712345930",
  email: "team.averonservices@gmail.com",
  address: ["Main Boulevard, Gulberg III", "Lahore, Pakistan"],
  mapsQuery: "Main Boulevard, Gulberg III, Lahore",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const BOOK_LINK = whatsappLink(
  "Hello Ember Coffee House, I'd like to book a table. Date: ___  Time: ___  Guests: ___",
);
export const CHAT_LINK = whatsappLink("Hello Ember Coffee House!");
export const MAILTO = `mailto:${BRAND.email}?subject=${encodeURIComponent("Table reservation — Ember Coffee House")}`;
export const DIRECTIONS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.mapsQuery)}`;
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(BRAND.mapsQuery)}&output=embed`;

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "Menu", id: "menu" },
  { label: "Our Story", id: "story" },
  { label: "Visit", id: "visit" },
];

export type MenuItem = { name: string; note: string; price: string };
export type MenuCategory = {
  id: string;
  label: string;
  image: string;
  alt: string;
  items: MenuItem[];
};

export const MENU: MenuCategory[] = [
  {
    id: "espresso",
    label: "Espresso",
    image: espresso,
    alt: "A fresh espresso with golden crema in a small white cup",
    items: [
      { name: "Espresso", note: "Short, syrupy, sweet finish", price: "350" },
      { name: "Doppio", note: "Double shot, full body", price: "450" },
      { name: "Cortado", note: "Equal parts espresso and warm milk", price: "520" },
      { name: "Espresso Tonic", note: "Bright, citrus, sparkling", price: "650" },
    ],
  },
  {
    id: "coffee",
    label: "Coffee",
    image: latte,
    alt: "Overhead view of a rosetta latte in a cream ceramic cup",
    items: [
      { name: "Flat White", note: "Velvet microfoam, double ristretto", price: "620" },
      { name: "Café Latte", note: "Soft, milky, quietly sweet", price: "650" },
      { name: "Cappuccino", note: "Dense foam, cocoa dust", price: "620" },
      { name: "Burnt Honey Latte", note: "Our signature — toasted honey and espresso", price: "780" },
    ],
  },
  {
    id: "cold",
    label: "Cold Coffee",
    image: coldCoffee,
    alt: "Iced latte in a tall glass with milk swirling into coffee",
    items: [
      { name: "Iced Americano", note: "Clean, crisp, over ice", price: "520" },
      { name: "Iced Latte", note: "Espresso, cold milk, ice", price: "680" },
      { name: "Cold Brew", note: "Steeped slowly for 18 hours", price: "650" },
      { name: "Spanish Iced Latte", note: "Sweet condensed milk, bold espresso", price: "720" },
    ],
  },
  {
    id: "tea",
    label: "Tea",
    image: tea,
    alt: "Steaming masala chai beside a small teapot with cinnamon and cardamom",
    items: [
      { name: "Masala Chai", note: "Cardamom, cinnamon, black tea", price: "450" },
      { name: "Kashmiri Pink Chai", note: "Creamy, nutty, lightly salted", price: "500" },
      { name: "Earl Grey", note: "Bergamot, served in a pot", price: "400" },
      { name: "Jasmine Green", note: "Floral, light, clean", price: "400" },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    image: dessert,
    alt: "A slice of burnt basque cheesecake on a ceramic plate with espresso",
    items: [
      { name: "Burnt Basque Cheesecake", note: "Caramelised top, creamy centre", price: "850" },
      { name: "Tiramisu", note: "Espresso-soaked, cocoa finish", price: "780" },
      { name: "Chocolate Fondant", note: "Warm, molten, with cream", price: "900" },
      { name: "Pistachio Cookie", note: "Baked daily, still soft", price: "450" },
    ],
  },
  {
    id: "breakfast",
    label: "Breakfast",
    image: breakfast,
    alt: "Eggs on sourdough with a butter croissant and a flat white",
    items: [
      { name: "Butter Croissant", note: "Flaky, laminated, golden", price: "550" },
      { name: "Eggs on Sourdough", note: "Soft eggs, herb butter", price: "1,150" },
      { name: "Avocado Toast", note: "Lemon, chilli flakes, seeds", price: "1,250" },
      { name: "Pancake Stack", note: "Maple, whipped butter", price: "1,100" },
    ],
  },
];

export const HOURS = [
  { days: "Monday – Thursday", time: "8:00 am – 11:00 pm" },
  { days: "Friday – Sunday", time: "8:00 am – 12:00 am" },
];
