import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
  Coffee,
  Croissant,
  Sun,
} from "lucide-react";
import { CAFE_CONFIG } from "@/data/cafe";
import { HomeMenuShowcase } from "@/components/HomeMenuShowcase";
import { HomeGalleryPreview } from "@/components/HomeGalleryPreview";
import { ReservationForm } from "@/components/ReservationForm";

const TICKER_ITEMS = [
  "Single-Estate Arabica",
  "36-Hour Sourdough",
  "Ceremonial Uji Matcha",
  "Cardamom Morning Buns",
  "Sunlit Courtyard Seating",
  "All-Day Brunch",
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* 1. IMAGE-LED SPLIT HERO */}
      <section className="bg-editorial-grid py-8 sm:py-10 lg:py-12">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
          {/* Left Copy & Quick Highlights */}
          <div className="flex min-w-0 flex-col justify-between gap-7 rounded-2xl border border-sandstone/70 bg-cream/90 p-5 sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-sandstone/45 px-4 py-1.5 text-xs font-bold text-charcoal">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-terracotta"
                />
                {CAFE_CONFIG.hero.badge}
              </span>

              <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-tight text-charcoal sm:text-6xl lg:text-[4rem]">
                Good coffee.{" "}
                <span className="text-terracotta">Better Sundays.</span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {CAFE_CONFIG.hero.subcopy}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/menu"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-olive px-7 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                >
                  Explore Menu
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#visit"
                  className="inline-flex h-12 items-center justify-center rounded-full border-2 border-charcoal bg-transparent px-7 text-sm font-semibold text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:bg-charcoal hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                >
                  Visit Us
                </Link>
              </div>
            </div>

            {/* Compact Editorial Highlights Strip (fills lower column cleanly) */}
            <div className="grid grid-cols-3 gap-2 border-t border-sandstone pt-5 text-[11px] sm:gap-3 sm:text-xs">
              <div className="min-w-0 rounded-xl bg-ivory p-2.5 sm:p-3">
                <Coffee
                  className="h-4 w-4 text-terracotta"
                  aria-hidden="true"
                />
                <p className="mt-1.5 font-semibold text-charcoal">Slow Bar</p>
                <p className="text-muted">V60 &amp; Espresso</p>
              </div>
              <div className="min-w-0 rounded-xl bg-ivory p-2.5 sm:p-3">
                <Croissant
                  className="h-4 w-4 text-terracotta"
                  aria-hidden="true"
                />
                <p className="mt-1.5 font-semibold text-charcoal">Bakehouse</p>
                <p className="text-muted">7:30 AM Trays</p>
              </div>
              <div className="min-w-0 rounded-xl bg-ivory p-2.5 sm:p-3">
                <Sun className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <p className="mt-1.5 font-semibold text-charcoal">Courtyard</p>
                <p className="text-muted">Tue – Sun</p>
              </div>
            </div>
          </div>

          {/* Right Photographic Composition */}
          <div className="relative flex min-w-0 flex-col justify-between lg:col-span-7">
            <div className="relative min-h-[320px] flex-1 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-sandstone bg-cream shadow-[0_24px_50px_-24px_rgba(41,40,36,0.28)]">
              <Image
                src="/images/hero-cafe.jpg"
                alt="Sunlit espresso bar and arched windows at Sunday & Co. Café"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            {/* Secondary Floating Accent Card */}
            <div className="animate-float-gentle relative mt-4 ml-auto w-56 overflow-hidden rounded-2xl border-4 border-cream bg-cream shadow-xl sm:absolute sm:bottom-5 sm:left-5 sm:mt-0 sm:w-60">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/cold-tonic.jpg"
                  alt="Sparkling mandarin espresso tonic beside a ceramic saucer"
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between bg-cream px-3.5 py-2.5">
                <span className="font-display text-sm font-bold text-charcoal">
                  Espresso Tonic
                </span>
                <span className="rounded-full bg-sandstone/45 px-2.5 py-0.5 text-xs font-bold text-charcoal">
                  &#8377;310
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL HIGHLIGHT RIBBON */}
      <div className="border-y border-sandstone bg-olive py-3.5 text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 text-xs font-semibold tracking-wide sm:px-8 lg:px-12">
          {TICKER_ITEMS.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-terracotta"
              />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 2. INTERACTIVE VISUAL MENU PREVIEW */}
      <HomeMenuShowcase />

      {/* 3. OUR STORY — DEEP OLIVE LIFESTYLE FEATURE */}
      <section
        id="about"
        className="scroll-mt-20 bg-olive py-12 text-cream sm:py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
          {/* Copy & Tactile Cards */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-cream/15 bg-olive-dark/60 p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-terracotta px-3.5 py-1 text-xs font-bold text-cream">
                {CAFE_CONFIG.about.highlight}
              </span>
              <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-cream sm:text-5xl">
                {CAFE_CONFIG.about.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/85 sm:text-lg">
                {CAFE_CONFIG.about.body}
              </p>
              <div className="mt-6">
                <Link
                  href="/gallery"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-olive transition-all duration-200 hover:-translate-y-0.5 hover:bg-sandstone hover:text-charcoal"
                >
                  See the Space
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-cream/15 pt-5 text-xs">
              <div className="rounded-xl border border-cream/15 bg-olive/80 p-3.5">
                <p className="font-display text-sm font-bold text-cream">
                  Chikmagalur Lots
                </p>
                <p className="mt-0.5 text-cream/75">Washed &amp; honey process</p>
              </div>
              <div className="rounded-xl border border-cream/15 bg-olive/80 p-3.5">
                <p className="font-display text-sm font-bold text-cream">
                  In-House Bakery
                </p>
                <p className="mt-0.5 text-cream/75">Stone-milled sourdough</p>
              </div>
            </div>
          </div>

          {/* 3-Photo Editorial Collage */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-7">
            <div className="relative col-span-7 min-h-[300px] aspect-[3/4] overflow-hidden rounded-2xl bg-olive-dark">
              <Image
                src="/images/pour-over.jpg"
                alt="Barista pouring hot water over a ceramic V60 dripper"
                fill
                sizes="(max-width: 1024px) 58vw, 32vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-olive-dark">
                <Image
                  src="/images/croissant-bakery.jpg"
                  alt="Warm almond croissants and cardamom knots fresh from the oven"
                  fill
                  sizes="(max-width: 1024px) 40vw, 22vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="relative flex-1 min-h-[160px] overflow-hidden rounded-2xl bg-olive-dark">
                <Image
                  src="/images/roastery-craft.jpg"
                  alt="Freshly roasted coffee beans and tasting cups"
                  fill
                  sizes="(max-width: 1024px) 40vw, 22vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ASYMMETRICAL EDITORIAL GALLERY */}
      <HomeGalleryPreview />

      {/* 5. VISIT & RESERVATION */}
      <section
        id="visit"
        className="scroll-mt-20 border-t border-sandstone/70 bg-editorial-grid py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Concise Visit Card + Courtyard Preview (matches form height cleanly) */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]">
                  Drop by or save a table.
                </h2>
                <p className="mt-2 text-base text-muted">
                  Walk-ins are welcome all day. Send an inquiry for weekend
                  brunch or groups.
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-sandstone bg-cream p-6">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-charcoal">
                      {CAFE_CONFIG.address.line1}
                    </p>
                    <p className="text-muted">
                      {CAFE_CONFIG.address.line2} ({CAFE_CONFIG.address.note})
                    </p>
                    <a
                      href={CAFE_CONFIG.address.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
                    >
                      Open Map
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-sandstone pt-4">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-olive"
                    aria-hidden="true"
                  />
                  <ul className="flex-1 space-y-1.5 text-sm">
                    {CAFE_CONFIG.hours.map((row) => (
                      <li
                        key={row.days}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-muted">{row.days}</span>
                        <span className="font-semibold text-charcoal">
                          {row.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-sandstone pt-4">
                  <a
                    href={CAFE_CONFIG.phoneHref}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-sandstone bg-ivory text-sm font-semibold text-charcoal transition-colors hover:border-olive hover:text-olive"
                  >
                    <Phone
                      className="h-4 w-4 text-terracotta"
                      aria-hidden="true"
                    />
                    Call Us
                  </a>
                  <a
                    href={CAFE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-olive text-sm font-semibold text-cream transition-colors hover:bg-olive-dark"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Courtyard Photo Card filling bottom left column */}
              <div className="relative flex-1 min-h-[180px] overflow-hidden rounded-2xl border border-sandstone bg-cream">
                <Image
                  src="/images/cafe-courtyard.jpg"
                  alt="Sunlit terracotta courtyard seating with olive trees at Sunday & Co."
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-cream">
                  <span className="font-display text-base font-bold">
                    Courtyard &amp; Indoor Seating
                  </span>
                  <span className="rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-charcoal">
                    Walk-ins Welcome
                  </span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <ReservationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
