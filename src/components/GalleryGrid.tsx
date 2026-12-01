"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
} from "@/data/gallery";
import { LightboxModal } from "@/components/LightboxModal";

function getTileSpan(index: number, total: number): string {
  if (total === 3) {
    if (index === 0) return "md:col-span-7 h-72 sm:h-96";
    if (index === 1) return "md:col-span-5 h-72 sm:h-96";
    return "md:col-span-12 h-72 sm:h-96";
  }
  if (total === 4) {
    if (index === 0 || index === 3) return "md:col-span-7 h-72 sm:h-96";
    return "md:col-span-5 h-72 sm:h-96";
  }
  const mod = index % 10;
  if (mod === 0) return "md:col-span-7 h-72 sm:h-96";
  if (mod === 1) return "md:col-span-5 h-72 sm:h-96";
  if (mod === 5) return "md:col-span-5 h-72 sm:h-96";
  if (mod === 6) return "md:col-span-7 h-72 sm:h-96";
  return "md:col-span-4 h-72 sm:h-80";
}

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter gallery photographs by category"
        className="flex flex-wrap gap-2.5"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          const count =
            category === "All"
              ? GALLERY_PHOTOS.length
              : GALLERY_PHOTOS.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                isSelected
                  ? "bg-olive text-cream"
                  : "border border-sandstone bg-cream text-charcoal/80 hover:border-olive hover:text-olive"
              }`}
            >
              {category} <span className="opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Asymmetrical Editorial Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        {visiblePhotos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            aria-label={`Preview photograph: ${photo.title}`}
            className={`group relative overflow-hidden rounded-2xl bg-cream text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive ${getTileSpan(
              idx,
              visiblePhotos.length
            )}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="absolute left-3.5 top-3.5 rounded-full bg-cream/92 px-3 py-1 text-xs font-semibold text-charcoal">
              {photo.category}
            </span>
            <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-charcoal opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
              <Expand className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="font-display text-xl font-bold text-cream sm:text-2xl">
                {photo.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
