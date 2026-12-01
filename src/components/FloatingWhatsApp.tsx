import Image from "next/image";
import { CAFE_CONFIG } from "@/data/cafe";

export function FloatingWhatsApp() {
  return (
    <a
      href={CAFE_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sunday & Co. Café on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-cream shadow-[0_12px_30px_-6px_rgba(41,40,36,0.42)] ring-2 ring-cream transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive sm:bottom-6 sm:right-6"
    >
      <Image
        src="/images/whatsapp-icon.png"
        alt="WhatsApp"
        fill
        sizes="56px"
        className="scale-[1.03] object-cover"
      />
    </a>
  );
}
