import Link from "next/link";
import { CAFE_CONFIG } from "@/data/cafe";

export function Footer() {
  return (
    <footer className="bg-olive text-cream">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          {/* Brand + Tagline */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full bg-terracotta"
              />
              <span className="font-display text-2xl font-bold tracking-tight text-cream">
                {CAFE_CONFIG.brandName}
              </span>
            </Link>
            <p className="mt-2 text-sm text-cream/80">{CAFE_CONFIG.tagline}</p>
          </div>

          {/* Compact Grid: Links + Visit + Contact */}
          <div className="grid gap-6 text-sm sm:grid-cols-3 sm:gap-10">
            <div className="flex flex-col gap-2">
              <Link
                href="/menu"
                className="font-medium text-cream transition-colors hover:text-sandstone"
              >
                Menu
              </Link>
              <Link
                href="/#about"
                className="font-medium text-cream transition-colors hover:text-sandstone"
              >
                About
              </Link>
              <Link
                href="/gallery"
                className="font-medium text-cream transition-colors hover:text-sandstone"
              >
                Gallery
              </Link>
            </div>

            <div className="space-y-1 text-cream/85">
              <p className="font-medium text-cream">
                {CAFE_CONFIG.address.line1}
              </p>
              <p>Tue – Fri: 7:30 AM – 9:30 PM</p>
              <p>Sat – Sun: 8:00 AM – 10:30 PM</p>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={CAFE_CONFIG.phoneHref}
                className="font-medium text-cream transition-colors hover:text-sandstone"
              >
                {CAFE_CONFIG.phoneDisplay}
              </a>
              <a
                href={CAFE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-cream transition-colors hover:text-sandstone"
              >
                WhatsApp
              </a>
              <a
                href={CAFE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-cream transition-colors hover:text-sandstone"
              >
                {CAFE_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Attribution */}
        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-cream/20 pt-5 text-xs text-cream/75 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {CAFE_CONFIG.fullBrandName} &middot; Showcase Demo by
            Smritora.
          </p>
          <p>Fictional demo café, address, and illustrative INR pricing.</p>
        </div>
      </div>
    </footer>
  );
}
