"use client";

import { whatsappLink } from "@/lib/utils";
import { useT } from "./locale-provider";
import { WhatsAppIcon } from "@/components/ui/brand-icons";

export function FloatingWhatsApp() {
  const t = useT();
  return (
    <a
      href={whatsappLink(t.whatsapp.message)}
      target="_blank"
      rel="noreferrer"
      className="wa-ring group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full text-white transition-transform duration-200 ease-out hover:-translate-y-1 active:translate-y-0.5 active:scale-95"
      style={{
        background: "linear-gradient(145deg, #5BEA86 0%, #25D366 45%, #128C7E 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.5), inset 0 -5px 10px rgba(0,0,0,.18), 0 5px 0 #0E6B5F, 0 16px 26px -8px rgba(0,0,0,.45)",
      }}
      aria-label={t.whatsapp.aria}
    >
      <WhatsAppIcon size={30} className="drop-shadow-[0_2px_1px_rgba(0,0,0,0.3)]" />
    </a>
  );
}
