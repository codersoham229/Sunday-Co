import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MenuExplorer } from "@/components/MenuExplorer";
import { CAFE_CONFIG } from "@/data/cafe";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Sunday & Co. Café's visual menu across Coffee, Matcha & Tea, Breakfast & Brunch, Bakery & Desserts, and Cold Drinks.",
};

export default function MenuPage() {
  return (
    <div className="bg-editorial-grid py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="flex flex-col justify-between gap-5 border-b border-sandstone pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block rounded-full bg-sandstone/45 px-3.5 py-1 text-xs font-bold text-charcoal">
              {CAFE_CONFIG.brandName} Menu
            </span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
              Coffee, bakes &amp; brunch.
            </h1>
            <p className="mt-1.5 text-base text-muted sm:text-lg">
              All items and INR (&#8377;) prices are showcase selections crafted
              fresh daily.
            </p>
          </div>
          <Link
            href="/reserve"
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full bg-olive px-6 text-sm font-semibold text-cream transition-colors hover:bg-olive-dark lg:self-auto"
          >
            Reserve a Table
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>

        <div className="mt-6">
          <MenuExplorer />
        </div>
      </div>
    </div>
  );
}
