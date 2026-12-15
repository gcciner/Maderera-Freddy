"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(
        "Hola Maderera Freddy, quisiera cotizar madera procesada (Cachimbo, Huayruro, etc.)."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp"
      className="group fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full border border-[#25D366]/40 bg-walnut-950/95 p-2 shadow-2xl shadow-black/70 backdrop-blur-md transition-all hover:scale-[1.03] hover:border-[#25D366] hover:bg-walnut-900 sm:bottom-5 sm:right-5 sm:py-2.5 sm:pl-3 sm:pr-4"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-[#0e0b09]">
        <MessageCircle className="h-5 w-5 fill-current" />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#f5efe6] ring-2 ring-walnut-950" />
      </span>
      <div className="hidden leading-tight sm:block">
        <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-warm">
          Cotización rápida
        </span>
        <span className="block text-xs font-bold text-bone group-hover:text-[#25D366]">
          WhatsApp Directo
        </span>
      </div>
    </a>
  );
}
