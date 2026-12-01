"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryPhoto } from "@/data/gallery";

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (event.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || !activePhoto || activeIndex === null) {
    return null;
  }

  const goPrev = () =>
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${activePhoto.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-sandstone/25 bg-charcoal shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-sandstone/20 px-5 py-3.5 text-cream">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-cream">
              {activePhoto.category}
            </span>
            <span className="text-xs font-medium text-cream/75">
              {activeIndex + 1} / {photos.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sandstone/35 text-cream transition-colors hover:border-terracotta hover:bg-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sandstone"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-[48vh] flex-1 items-center justify-center bg-charcoal/60 p-3 sm:min-h-[60vh] sm:p-6">
          <div className="relative h-[52vh] w-full sm:h-[62vh]">
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              fill
              sizes="(max-width: 1024px) 92vw, 900px"
              className="object-contain"
              priority
            />
          </div>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-charcoal shadow-lg transition-colors hover:bg-sandstone sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-charcoal shadow-lg transition-colors hover:bg-sandstone sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-sandstone/20 px-5 py-4 text-cream sm:px-7">
          <h3 className="font-display text-xl font-bold text-cream sm:text-2xl">
            {activePhoto.title}
          </h3>
        </div>
      </div>
    </div>
  );
}
