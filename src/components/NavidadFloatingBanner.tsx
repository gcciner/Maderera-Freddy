"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Gift, Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

const DISMISS_KEY = "maderera-freddy-navidad-dismissed";

export function NavidadFloatingBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      // Ignore storage access errors
    }

    const timer = setTimeout(() => {
      setVisible(true);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  function handleDismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Campaña de Navidad Maderera Freddy"
      className="animate-fly-in fixed bottom-[88px] left-3 right-3 z-40 overflow-hidden rounded-sm border border-[#e5a356]/55 bg-gradient-to-br from-[#2a120d] via-[#17110e] to-[#0f1a13] p-3 text-[#f5efe6] shadow-2xl shadow-black/75 sm:bottom-5 sm:left-5 sm:right-auto sm:z-50 sm:w-full sm:max-w-sm sm:p-4"
    >
      {/* Top festive accent bar */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#b91c1c] via-[#e5a356] to-[#15803d]" />

      {/* Compact Mobile View */}
      <div className="flex items-center gap-2.5 sm:hidden">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#e5a356]/40 bg-[#8c3b2b]/80 text-[#f5efe6]">
          <Gift className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-[#e5a356]">
            <Sparkles className="h-2.5 w-2.5" />
            Campaña Navidad
          </div>
          <p className="truncate font-display text-base font-bold uppercase tracking-wide text-[#f5efe6]">
            Precios navideños en madera
          </p>
        </div>
        <a
          href={buildWhatsAppUrl(
            "Hola Maderera Freddy, vi el anuncio de la Campaña de Navidad y quisiera cotizar madera."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-[#d48a3b] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0e0b09]"
        >
          Cotizar
          <ArrowUpRight className="h-3 w-3" />
        </a>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Cerrar anuncio de Navidad"
          className="shrink-0 rounded-sm p-1 text-[#b8aba0] hover:bg-white/10 hover:text-[#f5efe6]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Full Desktop View */}
      <div className="hidden sm:block">
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Cerrar anuncio de Navidad"
          className="absolute right-2.5 top-3 rounded-sm p-1 text-[#b8aba0] transition-colors hover:bg-white/10 hover:text-[#f5efe6]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-start gap-3 pr-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#e5a356]/40 bg-[#8c3b2b]/80 text-[#f5efe6]">
            <Gift className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <div className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e5a356]">
              <Sparkles className="h-3 w-3" />
              Campaña Navidad
            </div>
            <h3 className="mt-0.5 font-display text-xl font-bold uppercase leading-tight tracking-wide text-[#f5efe6]">
              Precios Navideños en Madera Procesada
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#d6cabd]">
              Descuentos especiales en <strong>Cachimbo</strong>,{" "}
              <strong>Huayruro</strong> y <strong>Tornillo</strong> listos para
              llevar en Ate.
            </p>

            <div className="mt-3 flex items-center gap-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola Maderera Freddy, vi el anuncio de la Campaña de Navidad y quisiera cotizar madera."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#d48a3b] px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#0e0b09] transition-colors hover:bg-[#e5a356]"
              >
                Cotizar Promo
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
