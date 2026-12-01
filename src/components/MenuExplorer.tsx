"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatInr,
  type DietaryBadge,
  type MenuCategory,
} from "@/data/menu";

type CategoryFilter = "All" | MenuCategory;
type BadgeFilter = "All" | DietaryBadge;

export function MenuExplorer() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesBadge =
        badgeFilter === "All" || item.badge === badgeFilter;
      const matchesSearch =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesBadge && matchesSearch;
    });
  }, [activeCategory, badgeFilter, searchQuery]);

  const visibleCategories = useMemo(() => {
    if (activeCategory === "All") {
      return MENU_CATEGORIES.filter((cat) =>
        filteredItems.some((item) => item.category === cat)
      );
    }
    return MENU_CATEGORIES.filter((cat) => cat === activeCategory);
  }, [activeCategory, filteredItems]);

  return (
    <div>
      {/* Clean Filter Controls */}
      <div className="rounded-2xl border border-sandstone bg-cream p-4 sm:p-6">
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "All"}
            onClick={() => setActiveCategory("All")}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              activeCategory === "All"
                ? "bg-olive text-cream"
                : "border border-sandstone bg-ivory text-charcoal/80 hover:border-olive hover:text-olive"
            }`}
          >
            All ({MENU_ITEMS.length})
          </button>
          {MENU_CATEGORIES.map((category) => {
            const count = MENU_ITEMS.filter(
              (item) => item.category === category
            ).length;
            const selected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  selected
                    ? "bg-olive text-cream"
                    : "border border-sandstone bg-ivory text-charcoal/80 hover:border-olive hover:text-olive"
                }`}
              >
                {category} <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-sandstone pt-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee, matcha, toast..."
              aria-label="Search menu items"
              className="w-full rounded-full border border-sandstone bg-ivory py-2.5 pl-10 pr-4 text-sm text-charcoal placeholder:text-muted/70 focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", "Signature", "V", "VG"] as BadgeFilter[]).map((badge) => {
              const active = badgeFilter === badge;
              const label =
                badge === "All"
                  ? "All Picks"
                  : badge === "Signature"
                    ? "House Picks"
                    : badge === "V"
                      ? "Vegetarian"
                      : "Vegan";
              return (
                <button
                  key={badge}
                  type="button"
                  onClick={() => setBadgeFilter(badge)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-terracotta text-cream"
                      : "border border-sandstone bg-ivory text-charcoal/80 hover:border-terracotta hover:text-terracotta"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted">
        <p>
          Showing <strong className="text-charcoal">{filteredItems.length}</strong>{" "}
          items &middot; Illustrative INR (&#8377;) prices
        </p>
        <p>V: Vegetarian &middot; VG: Vegan</p>
      </div>

      {filteredItems.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-sandstone bg-cream p-10 text-center">
          <p className="font-display text-2xl font-bold text-charcoal">
            No menu items matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setBadgeFilter("All");
              setSearchQuery("");
            }}
            className="mt-5 rounded-full bg-olive px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-olive-dark"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-7 space-y-10">
          {visibleCategories.map((category) => {
            const categoryItems = filteredItems.filter(
              (item) => item.category === category
            );
            if (categoryItems.length === 0) return null;

            return (
              <section
                key={category}
                aria-labelledby={`cat-${category.replace(/\s+/g, "-")}`}
              >
                <div className="flex items-baseline justify-between border-b border-sandstone pb-3">
                  <h2
                    id={`cat-${category.replace(/\s+/g, "-")}`}
                    className="font-display text-2xl font-bold text-charcoal sm:text-3xl"
                  >
                    {category}
                  </h2>
                  <span className="text-xs font-semibold text-terracotta">
                    {categoryItems.length}{" "}
                    {categoryItems.length === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryItems.map((item) => (
                    <article
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-sandstone bg-cream transition-all duration-300 hover:-translate-y-1 hover:border-olive/50 hover:shadow-[0_18px_36px_-22px_rgba(41,40,36,0.22)]"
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
                            {item.badge === "Signature"
                              ? "House Pick"
                              : item.badge}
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
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
