"use client";

import { ArrowUpRight, Gift, Sparkles, CheckCircle2 } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { useMedia } from "./MediaContext";
import type { BannerConfig } from "@/lib/mediaStore";

interface NavidadCampaignBannerProps {
  overrideBanner?: BannerConfig;
  previewMode?: boolean;
}

export function NavidadCampaignBanner({
  overrideBanner,
  previewMode = false,
}: NavidadCampaignBannerProps) {
  const { media } = useMedia();
  const banner = overrideBanner ?? media.banner;

  const hasPhoto = Boolean(banner?.imageUrl);
  const placement = banner?.placement ?? "right";
  const blurPx = banner?.blur ?? 2;
  const opacityRatio = (banner?.opacity ?? 75) / 100;
  const fadePct = banner?.fadeStrength ?? 65;

  const fadeStop = `${Math.max(10, 100 - fadePct)}%`;

  const maskClass =
    placement === "right"
      ? "banner-mask-right"
      : placement === "left"
        ? "banner-mask-left"
        : "banner-mask-full-mobile";

  const photoContainerClass =
    placement === "right"
      ? "inset-x-0 top-0 h-60 md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-1/2"
      : placement === "left"
        ? "inset-x-0 top-0 h-60 md:inset-y-0 md:left-0 md:right-auto md:h-auto md:w-1/2"
        : "inset-x-0 top-0 h-64 md:inset-0 md:h-full md:w-full";

  const content = (
    <div className="relative overflow-hidden rounded-sm border border-timber/45 bg-gradient-to-br from-[#2a120d] via-[#1c130e] to-[#0f1a13] p-5 shadow-xl shadow-black/25 sm:p-10 lg:p-12">
      {/* Editable Background Photo Layer */}
      {hasPhoto && banner.imageUrl && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute overflow-hidden ${photoContainerClass} ${maskClass}`}
          style={{ ["--fade-stop" as string]: fadeStop }}
        >
          <img
            src={banner.imageUrl}
            alt=""
            className="h-full w-full scale-105 object-cover transition-all duration-300"
            style={{
              filter: `blur(${blurPx}px)`,
              opacity: opacityRatio,
            }}
          />
          {placement === "full" && fadePct > 0 && (
            <div
              className="absolute inset-0 bg-[#120d0a]"
              style={{ opacity: (fadePct / 100) * 0.78 }}
            />
          )}
        </div>
      )}

      {/* Mobile dark gradient overlay so text stays super readable over banner photo on phones */}
      {hasPhoto && placement !== "full" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c130e] via-[#1c130e]/70 to-transparent md:hidden"
        />
      )}

      {/* Festive ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#b91c1c]/20 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-[#d48a3b]/20 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-wood-grain opacity-60"
      />

      <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="min-w-0 lg:col-span-8">
          <div className="inline-flex max-w-full items-center gap-2 rounded-sm border border-[#e5a356]/40 bg-[#0e0b09]/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#e5a356] backdrop-blur-sm sm:text-[11px] sm:tracking-[0.22em]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#f59e0b]" />
            <span className="truncate">
              Campaña Navidad · Diciembre en {SITE.locationShort}
            </span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-wide text-[#f5efe6] drop-shadow sm:mt-4 sm:text-5xl">
            Cierra el año con{" "}
            <span className="text-[#e5a356]">precios especiales</span> en madera
            procesada
          </h2>

          <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-[#e6dcd1] drop-shadow-sm sm:mt-3 sm:text-base">
            Aprovecha nuestra campaña navideña en{" "}
            <strong className="text-[#f5efe6]">Cachimbo</strong>,{" "}
            <strong className="text-[#f5efe6]">Huayruro</strong> y{" "}
            <strong className="text-[#f5efe6]">Tornillo</strong> ya cepillados y
            listos para llevar. Ideal para entregas de fin de año en
            carpinterías y remodelaciones en casa.
          </p>

          <div className="mt-4 flex flex-col gap-1.5 text-xs text-[#f5efe6]/95 sm:mt-5 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {[
              "Descuentos por volumen para carpinterías",
              "Stock listo para entrega inmediata en Ate",
              "Cotización preferencial por WhatsApp",
            ].map((perk) => (
              <span key={perk} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#e5a356]" />
                {perk}
              </span>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3 rounded-sm border border-white/15 bg-[#0e0b09]/80 p-4 backdrop-blur-md sm:p-5 lg:col-span-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#8c3b2b] text-[#f5efe6]">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#e5a356]">
                Promo Navideña Activa
              </span>
              <span className="font-display text-xl font-bold uppercase tracking-wide text-[#f5efe6]">
                Hasta agotar stock
              </span>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              "Hola Maderera Freddy, quisiera cotizar con la promoción de la Campaña de Navidad."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center justify-center gap-2 rounded-sm bg-[#d48a3b] px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#0e0b09] transition-colors hover:bg-[#e5a356]"
          >
            Pedir Promo Navidad
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <span className="text-center font-mono text-[10px] text-[#b8aba0]">
            Atención directa: +51 {SITE.phoneDisplay}
          </span>
        </div>
      </div>
    </div>
  );

  if (previewMode) return content;

  return (
    <section className="relative overflow-hidden border-b border-walnut-800 py-8 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">{content}</div>
    </section>
  );
}
