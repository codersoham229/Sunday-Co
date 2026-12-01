"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { CAFE_CONFIG } from "@/data/cafe";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#about", label: "About" },
  { href: "/reserve", label: "Visit" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-sandstone/80 bg-ivory/95 shadow-[0_6px_24px_-14px_rgba(41,40,36,0.16)] backdrop-blur-md"
          : "border-b border-sandstone/60 bg-ivory/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
        >
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded-full bg-terracotta transition-transform duration-300 group-hover:scale-125 group-hover:bg-olive"
          />
          <span className="font-display text-2xl font-bold tracking-tight text-charcoal">
            {CAFE_CONFIG.brandName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              !link.href.startsWith("/#") && pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive ${
                  isActive
                    ? "text-charcoal"
                    : "text-charcoal/80 hover:text-terracotta"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-terracotta"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#visit"
            className="inline-flex h-10 items-center justify-center rounded-full bg-olive px-5 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
          >
            Reserve a Table
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sandstone bg-cream text-charcoal transition-colors hover:border-olive md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-sandstone/70 bg-ivory px-5 pb-6 pt-4 shadow-xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setOpenForPath(null)}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                pathname === "/"
                  ? "bg-cream text-olive"
                  : "text-charcoal hover:bg-cream"
              }`}
            >
              <span>Home</span>
              <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
            </Link>
            {NAV_LINKS.map((link) => {
              const isActive =
                !link.href.startsWith("/#") && pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpenForPath(null)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-cream text-olive"
                      : "text-charcoal hover:bg-cream"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 opacity-50"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <Link
            href="/#visit"
            onClick={() => setOpenForPath(null)}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-olive text-sm font-semibold text-cream transition-colors hover:bg-olive-dark"
          >
            Reserve a Table
          </Link>
        </div>
      )}
    </header>
  );
}
