export interface OperatingHour {
  days: string;
  hours: string;
}

const rawWhatsApp =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876500000";
const cleanWhatsAppDigits = rawWhatsApp.replace(/\D/g, "") || "919876500000";

export const CAFE_CONFIG = {
  brandName: "Sunday & Co.",
  fullBrandName: "Sunday & Co. Café",
  tagline: "Good coffee, warm bakes, better Sundays.",
  city: "Bengaluru",
  phoneDisplay: "+91 80 4123 0940",
  phoneHref: "tel:+918041230940",
  whatsappNumber: cleanWhatsAppDigits,
  whatsappHref: `https://wa.me/${cleanWhatsAppDigits}?text=${encodeURIComponent(
    "Hey Sunday & Co.! I'd like to ask about a table or menu item."
  )}`,
  email: "hello@sundayandco-demo.example",
  instagramHandle: "@sundayandco.demo",
  instagramUrl: "https://instagram.com",
  address: {
    line1: "142 Lavelle Lane, Indiranagar",
    line2: "Bengaluru 560038",
    note: "Fictional demo address",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru+560038",
  },
  hours: [
    { days: "Tue – Fri", hours: "7:30 AM – 9:30 PM" },
    { days: "Sat – Sun", hours: "8:00 AM – 10:30 PM" },
    { days: "Monday", hours: "Closed" },
  ] satisfies OperatingHour[],
  hero: {
    headline: "Good coffee. Better Sundays.",
    subcopy:
      "Single-estate pours, warm morning bakes, and sunlit tables in Indiranagar.",
    badge: "Fresh bakes at 7:30 AM",
  },
  about: {
    eyebrow: "Our Story",
    heading: "Made for unhurried mornings.",
    body: "We roast Indian single-estate Arabica in small batches and bake naturally leavened sourdough before sunrise. Pull up a chair for bright pours, flaky pastries, and easy company.",
    highlight: "Roasted & baked fresh daily",
  },
};
