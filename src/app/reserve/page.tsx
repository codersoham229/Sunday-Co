import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Clock, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { CAFE_CONFIG } from "@/data/cafe";
import { ReservationForm } from "@/components/ReservationForm";

export const metadata: Metadata = {
  title: "Visit & Reserve",
  description:
    "Find Sunday & Co. Café's demo address, opening hours, click-to-call, WhatsApp contact, and send a table inquiry.",
};

export default function ReservePage() {
  return (
    <div className="bg-editorial-grid py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="border-b border-sandstone pb-6">
          <span className="inline-block rounded-full bg-sandstone/45 px-3.5 py-1 text-xs font-bold text-charcoal">
            Visit &amp; Reserve
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            Save a sunlit corner.
          </h1>
          <p className="mt-1.5 text-base text-muted sm:text-lg">
            Send a table inquiry below or reach our desk directly.
          </p>
        </header>

        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ReservationForm />
          </div>

          <aside className="flex flex-col justify-between gap-5 lg:col-span-5">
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

            <div className="relative flex-1 min-h-[200px] overflow-hidden rounded-2xl border border-sandstone bg-cream">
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
          </aside>
        </div>
      </div>
    </div>
  );
}
