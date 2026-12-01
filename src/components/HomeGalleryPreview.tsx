"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Expand } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/gallery";
import { LightboxModal } from "@/components/LightboxModal";

const PREVIEW_PHOTOS = GALLERY_PHOTOS.slice(0, 5);

const TILE_SPANS = [
  "md:col-span-7 h-72 sm:h-84",
  "md:col-span-5 h-72 sm:h-84",
  "md:col-span-4 h-64 sm:h-72",
  "md:col-span-4 h-64 sm:h-72",
  "md:col-span-4 h-64 sm:h-72",
];

export function HomeGalleryPreview() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="home-gallery-heading"
      className="bg-cream/65 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="home-gallery-heading"
              className="font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]"
            >
              Inside Sunday &amp; Co.
            </h2>
            <p className="mt-1.5 text-base text-muted sm:text-lg">
              Sunlight, morning pours, and full tables.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-sandstone bg-cream px-6 text-sm font-semibold text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:border-olive hover:bg-olive hover:text-cream sm:self-auto"
          >
            All Photos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Deliberate Asymmetrical Bento Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {PREVIEW_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open full preview of ${photo.title}`}
              className={`group relative overflow-hidden rounded-2xl border border-sandstone/70 bg-cream text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive ${
                TILE_SPANS[index] ?? "md:col-span-4 h-72"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-charcoal opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                <p className="font-display text-xl font-bold text-cream">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        photos={PREVIEW_PHOTOS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
