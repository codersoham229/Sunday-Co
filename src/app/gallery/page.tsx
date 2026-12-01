import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GalleryGrid } from "@/components/GalleryGrid";
import { CAFE_CONFIG } from "@/data/cafe";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse editorial coffee, pastry, brunch, and sunlit interior photography from Sunday & Co. Café.",
};

export default function GalleryPage() {
  return (
    <div className="bg-editorial-grid py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="flex flex-col justify-between gap-5 border-b border-sandstone pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block rounded-full bg-sandstone/45 px-3.5 py-1 text-xs font-bold text-charcoal">
              {CAFE_CONFIG.brandName} Gallery
            </span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
              Good light &amp; warm plates.
            </h1>
            <p className="mt-1.5 text-base text-muted sm:text-lg">
              Click any photograph to open the full-screen preview.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-sandstone bg-cream px-6 text-sm font-semibold text-charcoal transition-colors hover:border-olive hover:bg-olive hover:text-cream lg:self-auto"
          >
            Explore Menu
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>

        <div className="mt-6">
          <GalleryGrid />
        </div>
      </div>
    </div>
  );
}
