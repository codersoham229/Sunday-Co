import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CAFE_CONFIG } from "@/data/cafe";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${CAFE_CONFIG.fullBrandName} | Good Coffee. Better Sundays.`,
    template: `%s | ${CAFE_CONFIG.fullBrandName}`,
  },
  description:
    "Single-estate pours, warm morning bakes, and sunlit tables in Indiranagar. Independent hospitality showcase demo by Smritora.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: CAFE_CONFIG.fullBrandName,
    title: `${CAFE_CONFIG.fullBrandName} — Good coffee. Better Sundays.`,
    description:
      "Single-estate pours, warm morning bakes, and sunlit tables in Indiranagar.",
    images: [
      {
        url: "/images/hero-cafe.jpg",
        width: 1408,
        height: 768,
        alt: "Sunlit espresso bar and window seating at Sunday & Co. Café",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CAFE_CONFIG.fullBrandName} | Good Coffee. Better Sundays.`,
    description:
      "Single-estate pours, warm morning bakes, and sunlit tables in Indiranagar.",
    images: ["/images/hero-cafe.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="flex min-h-screen flex-col bg-ivory text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-olive focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-cream"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
