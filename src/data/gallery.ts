export type GalleryCategory =
  | "All"
  | "Coffee"
  | "Food & Bakes"
  | "Spaces & People";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  featuredLayout: "wide" | "tall" | "square";
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Coffee",
  "Food & Bakes",
  "Spaces & People",
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-people",
    src: "/images/cafe-people.jpg",
    alt: "Friends laughing over lattes and croissants at Sunday & Co. sunlit window table",
    title: "Sunday Morning Tables",
    category: "Spaces & People",
    featuredLayout: "wide",
  },
  {
    id: "gal-cold-tonic",
    src: "/images/cold-tonic.jpg",
    alt: "Iced mandarin espresso tonic with cobalt saucer on sunlit chalk table",
    title: "Mandarin Espresso Tonic",
    category: "Coffee",
    featuredLayout: "tall",
  },
  {
    id: "gal-croissant",
    src: "/images/croissant-bakery.jpg",
    alt: "Warm almond croissants and Swedish cardamom knots fresh from the deck oven",
    title: "7:30 AM Bakehouse",
    category: "Food & Bakes",
    featuredLayout: "square",
  },
  {
    id: "gal-pour-over",
    src: "/images/pour-over.jpg",
    alt: "Barista pouring hot water over a ceramic V60 dripper",
    title: "Slow Bar Pour-Over",
    category: "Coffee",
    featuredLayout: "tall",
  },
  {
    id: "gal-courtyard",
    src: "/images/cafe-courtyard.jpg",
    alt: "Terracotta courtyard with olive trees and travertine bistro tables",
    title: "The Olive Courtyard",
    category: "Spaces & People",
    featuredLayout: "wide",
  },
  {
    id: "gal-tartine",
    src: "/images/avocado-tartine.jpg",
    alt: "Whipped ricotta and avocado sourdough tartine with dukkah",
    title: "Ricotta & Avocado Tartine",
    category: "Food & Bakes",
    featuredLayout: "square",
  },
  {
    id: "gal-matcha",
    src: "/images/matcha-hibiscus.jpg",
    alt: "Ceremonial Uji matcha cloud and ruby hibiscus spritz",
    title: "Matcha & Botanicals",
    category: "Coffee",
    featuredLayout: "square",
  },
  {
    id: "gal-shakshuka",
    src: "/images/shakshuka-plate.jpg",
    alt: "Spiced heirloom tomato harissa shakshuka in skillet",
    title: "Harissa Shakshuka",
    category: "Food & Bakes",
    featuredLayout: "square",
  },
  {
    id: "gal-tiramisu",
    src: "/images/tiramisu-dessert.jpg",
    alt: "Single-origin espresso tiramisu and burnt Basque cheesecake",
    title: "Afternoon Sweets",
    category: "Food & Bakes",
    featuredLayout: "square",
  },
  {
    id: "gal-hero",
    src: "/images/hero-cafe.jpg",
    alt: "Main sunlit espresso bar and arched windows at Sunday & Co.",
    title: "Main Espresso Bar",
    category: "Spaces & People",
    featuredLayout: "wide",
  },
];
