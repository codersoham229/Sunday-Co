export type MenuCategory =
  | "Coffee"
  | "Matcha & Tea"
  | "Breakfast & Brunch"
  | "Bakery & Desserts"
  | "Cold Drinks";

export type DietaryBadge = "Signature" | "V" | "VG";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceInr: number;
  description: string;
  badge?: DietaryBadge;
  featuredOnHome?: boolean;
  image: string;
  imageAlt: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "Coffee",
  "Matcha & Tea",
  "Breakfast & Brunch",
  "Bakery & Desserts",
  "Cold Drinks",
];

export const MENU_ITEMS: MenuItem[] = [
  // Coffee
  {
    id: "coffee-flat-white",
    name: "Cardamom Flat White",
    category: "Coffee",
    priceInr: 290,
    description: "Double ristretto with crushed green cardamom and silky microfoam.",
    badge: "Signature",
    featuredOnHome: true,
    image: "/images/signature-latte.jpg",
    imageAlt: "Speckled ceramic cup of cardamom flat white with latte art",
  },
  {
    id: "coffee-v60",
    name: "Ratnagiri Hand Pour (V60)",
    category: "Coffee",
    priceInr: 320,
    description: "Washed Baba Budangiri microlot with bright peach and jasmine notes.",
    badge: "VG",
    featuredOnHome: true,
    image: "/images/pour-over.jpg",
    imageAlt: "Barista pouring water into a speckled ceramic V60 dripper",
  },
  {
    id: "coffee-cortado",
    name: "Double Espresso & Cortado",
    category: "Coffee",
    priceInr: 240,
    description: "House-roasted Chikmagalur blend balanced with warm farm or oat milk.",
    badge: "V",
    image: "/images/roastery-craft.jpg",
    imageAlt: "Freshly roasted coffee beans and tasting cups on walnut counter",
  },

  // Matcha & Tea
  {
    id: "matcha-cloud",
    name: "Ceremonial Uji Matcha Cloud",
    category: "Matcha & Tea",
    priceInr: 360,
    description: "First-harvest Japanese matcha whisked over oat milk and salted foam.",
    badge: "Signature",
    featuredOnHome: true,
    image: "/images/matcha-hibiscus.jpg",
    imageAlt: "Iced ceremonial matcha latte with creamy oat foam in fluted glass",
  },
  {
    id: "tea-masala-chai",
    name: "Slow-Brewed Assam Chai",
    category: "Matcha & Tea",
    priceInr: 230,
    description: "Whole-leaf second-flush Assam simmered with crushed ginger and spices.",
    badge: "V",
    image: "/images/signature-latte.jpg",
    imageAlt: "Warm spiced tea and coffee cups on oak cafe table",
  },
  {
    id: "tea-hibiscus-steep",
    name: "Kannauj Rose & White Tea",
    category: "Matcha & Tea",
    priceInr: 260,
    description: "Delicate silver-needle infusion steeped with organic rose petals.",
    badge: "VG",
    image: "/images/cafe-courtyard.jpg",
    imageAlt: "Sunlit courtyard table with porcelain cup",
  },

  // Breakfast & Brunch
  {
    id: "brunch-ricotta-tartine",
    name: "Whipped Ricotta & Avocado Toast",
    category: "Breakfast & Brunch",
    priceInr: 540,
    description: "Country sourdough topped with lemon ricotta, poached egg, and dukkah.",
    badge: "Signature",
    featuredOnHome: true,
    image: "/images/avocado-tartine.jpg",
    imageAlt: "Sourdough tartine with whipped ricotta, avocado, poached egg, and dukkah",
  },
  {
    id: "brunch-harissa-shakshuka",
    name: "Rose Harissa Skillet Shakshuka",
    category: "Breakfast & Brunch",
    priceInr: 620,
    description: "Baked eggs in spiced heirloom tomato sauce with feta and grilled sourdough.",
    badge: "Signature",
    featuredOnHome: true,
    image: "/images/shakshuka-plate.jpg",
    imageAlt: "Baked tomato shakshuka in cast-iron skillet with sourdough",
  },
  {
    id: "brunch-sunlit-plate",
    name: "Weekend Courtyard Brunch Board",
    category: "Breakfast & Brunch",
    priceInr: 590,
    description: "Warm croissants, cultured butter, seasonal fruit, and two soft eggs.",
    badge: "V",
    image: "/images/cafe-people.jpg",
    imageAlt: "Brunch table spread with lattes and fresh pastries",
  },

  // Bakery & Desserts
  {
    id: "bakery-almond-croissant",
    name: "Frangipane Almond Croissant",
    category: "Bakery & Desserts",
    priceInr: 280,
    description: "Twice-baked 27-layer butter croissant filled with toasted almond cream.",
    badge: "Signature",
    featuredOnHome: true,
    image: "/images/croissant-bakery.jpg",
    imageAlt: "Flaky laminated almond croissants and cardamom knots on oak board",
  },
  {
    id: "bakery-cardamom-knot",
    name: "Swedish Cardamom Bun",
    category: "Bakery & Desserts",
    priceInr: 240,
    description: "Hand-braided brioche swirled with brown butter and green cardamom.",
    badge: "V",
    image: "/images/croissant-bakery.jpg",
    imageAlt: "Cardamom morning buns fresh from the bakery oven",
  },
  {
    id: "dessert-espresso-tiramisu",
    name: "Single-Origin Espresso Tiramisu",
    category: "Bakery & Desserts",
    priceInr: 440,
    description: "Espresso-soaked sponge layered with airy mascarpone and dark cocoa.",
    badge: "Signature",
    image: "/images/tiramisu-dessert.jpg",
    imageAlt: "Cocoa-dusted espresso tiramisu next to burnt Basque cheesecake",
  },
  {
    id: "dessert-basque-cheesecake",
    name: "Burnt Vanilla Basque Cheesecake",
    category: "Bakery & Desserts",
    priceInr: 460,
    description: "Caramelized crust with a custard-soft center and flaky sea salt.",
    badge: "V",
    image: "/images/tiramisu-dessert.jpg",
    imageAlt: "Slice of caramelized burnt Basque cheesecake",
  },

  // Cold Drinks
  {
    id: "cold-mandarin-tonic",
    name: "Mandarin Espresso Tonic",
    category: "Cold Drinks",
    priceInr: 310,
    description: "Double espresso floated over dry tonic, fresh orange, and rosemary.",
    badge: "Signature",
    featuredOnHome: true,
    image: "/images/cold-tonic.jpg",
    imageAlt: "Sparkling iced espresso tonic with orange slice and rosemary",
  },
  {
    id: "cold-hibiscus-cooler",
    name: "Hibiscus & Ginger Spritz",
    category: "Cold Drinks",
    priceInr: 280,
    description: "Cold-steeped crimson hibiscus shaken with raw ginger and sparkling water.",
    badge: "VG",
    image: "/images/matcha-hibiscus.jpg",
    imageAlt: "Ruby hibiscus botanical spritz in ribbed glass",
  },
  {
    id: "cold-steep-brew",
    name: "18-Hour Cold Brew",
    category: "Cold Drinks",
    priceInr: 270,
    description: "Nilgiri Arabica steeped overnight over crystal ice for dark cacao smoothness.",
    badge: "VG",
    image: "/images/cold-tonic.jpg",
    imageAlt: "Chilled espresso and cold brew over clear ice",
  },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
