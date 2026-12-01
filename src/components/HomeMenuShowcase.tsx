"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatInr,
  type MenuCategory,
} from "@/data/menu";

export function HomeMenuShowcase() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Coffee");

  const visibleItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  ).slice(0, 3);

  return (
    <section className="bg-cream/65 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]">
              On the counter today.
            </h2>
            <p className="mt-1.5 text-base text-muted sm:text-lg">
              Brewed to order and pulled warm from the oven.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-sandstone bg-cream px-6 text-sm font-semibold text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:border-olive hover:bg-olive hover:text-cream md:self-auto"
          >
            Full Menu
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Menu preview categories"
          className="mt-6 flex flex-wrap gap-2.5"
        >
          {MENU_CATEGORIES.map((category) => {
            const selected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  selected
                    ? "bg-olive text-cream shadow-sm"
                    : "border border-sandstone bg-cream text-charcoal/80 hover:border-olive hover:text-olive"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Visual Product Cards */}
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sandstone bg-cream transition-all duration-300 hover:-translate-y-1 hover:border-olive/50 hover:shadow-[0_18px_36px_-20px_rgba(41,40,36,0.22)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.badge && (
                  <span
                    className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      item.badge === "Signature"
                        ? "bg-terracotta text-cream"
                        : "bg-sandstone text-charcoal"
                    }`}
                  >
                    {item.badge === "Signature" ? "House Pick" : item.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-bold leading-snug text-charcoal">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-base font-bold text-terracotta">
                      {formatInr(item.priceInr)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
