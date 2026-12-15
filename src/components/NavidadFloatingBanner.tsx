"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Gift, Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import { useMedia } from "./MediaContext";

const DISMISS_KEY = "maderera-freddy-campaign-dismissed";

export function NavidadFloatingBanner() {
  const { media } = useMedia();
  const [visible, setVisible] = useState(false);

  const activeCampaign = media.campaigns.find((c) => c.active) ?? null;

  useEffect(() => {
    if (!activeCampaign) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === activeCampaign.id) return;
    } catch {
      // Ignore storage access errors
    }

    const timer = setTimeout(() => {
      setVisible(true);
    }, 900);

    return () => clearTimeout(timer);
  }, [activeCampaign]);

  function handleDismiss() {
    setVisible(false);
    if (!activeCampaign) return;
    try {
      sessionStorage.setItem(DISMISS_KEY, activeCampaign.id);
    } catch {
      // Ignore storage access errors
    }
  }

  if (!visible || !activeCampaign) return null;

  return (
    <aside
      aria-label={activeCampaign.badge}
      className="animate-fly-in fixed bottom-[80px] left-3 right-3 z-40 overflow-hidden rounded-sm border border-[#e5a356]/55 bg-gradient-to-br from-[#2a120d] via-[#17110e] to-[#0f1a13] p-3.5 text-[#f5efe6] shadow-2xl shadow-black/75 sm:bottom-5 sm:left-5 sm:right-auto sm:z-50 sm:w-full sm:max-w-sm sm:p-4"
    >
      {/* Top festive accent bar */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#b91c1c] via-[#e5a356] to-[#15803d]" />

      {/* Mobile View: readable 2-row card */}
      <div className="relative sm:hidden">
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Cerrar anuncio promocional"
          className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-sm text-[#b8aba0] transition-colors hover:bg-white/10 hover:text-[#f5efe6]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-start gap-2.5 pr-8">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#e5a356]/40 bg-[#8c3b2b]/80 text-[#f5efe6]">
            <Gift className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#e5a356]">
              <Sparkles className="h-2.5 w-2.5 shrink-0" />
              <span className="truncate">{activeCampaign.badge}</span>
            </div>
            <h3 className="mt-0.5 line-clamp-2 font-display text-base font-bold uppercase leading-tight tracking-wide text-[#f5efe6]">
              {activeCampaign.title}
            </h3>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(activeCampaign.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#d48a3b] px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#0e0b09] transition-colors active:bg-[#e5a356]"
          >
            <span className="truncate">
              {activeCampaign.ctaLabel || "Cotizar Promo"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
          <button
            type="button"
            onClick={handleDismiss}
            className="shrink-0 rounded-sm border border-white/15 px-3 py-2 text-[11px] font-medium text-[#d6cabd] transition-colors hover:bg-white/10 hover:text-[#f5efe6]"
          >
            Cerrar
          </button>
        </div>
      </div>

      {/* Full Desktop View */}
      <div className="hidden sm:block">
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Cerrar anuncio promocional"
          className="absolute right-2.5 top-3 rounded-sm p-1 text-[#b8aba0] transition-colors hover:bg-white/10 hover:text-[#f5efe6]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-start gap-3 pr-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#e5a356]/40 bg-[#8c3b2b]/80 text-[#f5efe6]">
            <Gift className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <div className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e5a356]">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span className="truncate">{activeCampaign.badge}</span>
            </div>
            <h3 className="mt-0.5 font-display text-lg font-bold uppercase leading-tight tracking-wide text-[#f5efe6]">
              {activeCampaign.title}
            </h3>
            {activeCampaign.description && (
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#d6cabd]">
                {activeCampaign.description}
              </p>
            )}

            <div className="mt-3 flex items-center gap-2">
              <a
                href={buildWhatsAppUrl(activeCampaign.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#d48a3b] px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#0e0b09] transition-colors hover:bg-[#e5a356]"
              >
                {activeCampaign.ctaLabel || "Cotizar Promo"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleDismiss}
                className="px-2 py-1.5 text-[11px] font-medium text-[#b8aba0] transition-colors hover:text-[#f5efe6]"
              >
                Ahora no
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
