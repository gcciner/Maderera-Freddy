"use client";

import Link from "next/link";
import { ArrowUpRight, Calculator, MapPin } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { useMedia } from "./MediaContext";
import type { BannerConfig } from "@/lib/mediaStore";

interface HeroSectionProps {
  overrideHero?: BannerConfig;
  previewMode?: boolean;
}

export function HeroSection({
  overrideHero,
  previewMode = false,
}: HeroSectionProps) {
  const { media } = useMedia();
  const hero = overrideHero ?? media.hero;

  const hasPhoto = Boolean(hero?.imageUrl);
  const placement = hero?.placement ?? "right";
  const blurPx = hero?.blur ?? 2;
  const opacityRatio = (hero?.opacity ?? 55) / 100;
  const fadePct = hero?.fadeStrength ?? 70;

  const fadeStop = `${Math.max(10, 100 - fadePct)}%`;

  const maskClass =
    placement === "right"
      ? "banner-mask-right"
      : placement === "left"
        ? "banner-mask-left"
        : "";

  const photoContainerClass =
    placement === "right"
      ? "inset-x-0 top-0 h-72 md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-1/2"
      : placement === "left"
        ? "inset-x-0 top-0 h-72 md:inset-y-0 md:left-0 md:right-auto md:h-auto md:w-1/2"
        : "inset-0 h-full w-full";

  return (
    <section
      className={`relative overflow-hidden border-b border-walnut-800 bg-industrial-grid ${
        previewMode ? "rounded-sm border" : ""
      }`}
    >
      {/* Editable Background Photo Layer */}
      {hasPhoto && hero.imageUrl && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute overflow-hidden ${photoContainerClass} ${maskClass}`}
          style={{ ["--fade-stop" as string]: fadeStop }}
        >
          <img
            src={hero.imageUrl}
            alt=""
            className="h-full w-full scale-105 object-cover transition-all duration-300"
            style={{
              filter: `blur(${blurPx}px)`,
              opacity: opacityRatio,
            }}
          />
          {placement === "full" && fadePct > 0 && (
            <div
              className="absolute inset-0 bg-obsidian"
              style={{ opacity: Math.min(0.88, (fadePct / 100) * 0.85) }}
            />
          )}
        </div>
      )}

      {/* Protective theme-aware scrim so text stays crisp in both Light and Dark modes (desktop + mobile) */}
      {hasPhoto && placement !== "full" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            placement === "right" ? "hero-scrim-right" : "hero-scrim-left"
          }`}
        />
      )}

      {/* Warm ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-timber/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[340px] w-[340px] rounded-full bg-huayruro/15 blur-[110px]"
      />

      <div
        className={`relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center ${
          previewMode ? "py-10 lg:py-12" : "py-16 lg:py-24"
        }`}
      >
        {/* Left copy */}
        <div
          className={`lg:col-span-7 ${
            hasPhoto
              ? "rounded-sm bg-obsidian/55 p-4 backdrop-blur-[2px] sm:p-6 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
              : ""
          }`}
        >
          <div className="inline-flex items-center gap-2 rounded-sm border border-timber/35 bg-walnut-900/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-timber-light backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-timber" />
            Ate, Lima · Venta directa a carpinterías y clientes
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-wide text-bone sm:mt-6 sm:text-6xl lg:text-7xl">
            Madera procesada y{" "}
            <span className="text-timber">lista para llevar</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-warm sm:text-lg">
            En <strong className="text-bone">Maderera Freddy</strong> encuentras
            madera ya aserrada, seca y cepillada en especies seleccionadas como{" "}
            <strong className="text-bone">Cachimbo</strong>,{" "}
            <strong className="text-bone">Huayruro</strong>, Tornillo y Copaiba.
            Abastecemos talleres de carpintería, maestros de obra y proyectos
            particulares sin demoras.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={buildWhatsAppUrl(
                "Hola Maderera Freddy, quisiera cotizar madera procesada (Cachimbo, Huayruro, etc.)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-timber px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-obsidian shadow-lg shadow-timber/20 transition-all hover:bg-timber-light"
            >
              Cotizar por WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="#cotizador"
              className="inline-flex items-center gap-2 rounded-sm border border-walnut-700 bg-walnut-900/90 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-bone backdrop-blur-sm transition-colors hover:border-timber/60 hover:text-timber-light"
            >
              <Calculator className="h-4 w-4 text-timber" />
              Calcular Pies Tablares
            </a>

            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-stone-warm underline decoration-walnut-700 underline-offset-4 transition-colors hover:text-timber-light hover:decoration-timber"
            >
              <MapPin className="h-4 w-4 text-timber" />
              Cómo llegar (Ate)
            </a>
          </div>

          {/* Micro-stats */}
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-walnut-800/90 pt-6">
            <div>
              <span className="block font-mono text-2xl font-bold text-bone">
                8+
              </span>
              <span className="text-xs text-stone-muted">
                Especies nacionales
              </span>
            </div>
            <div>
              <span className="block font-mono text-2xl font-bold text-timber-light">
                100%
              </span>
              <span className="text-xs text-stone-muted">
                Madera ya procesada
              </span>
            </div>
            <div>
              <span className="block font-mono text-2xl font-bold text-bone">
                Ate
              </span>
              <span className="text-xs text-stone-muted">
                Recojo rápido en Lima
              </span>
            </div>
          </div>
        </div>

        {/* Right Architectural Wood Showcase Panel */}
        <div className="lg:col-span-5">
          <div className="relative rounded-sm border border-walnut-700/80 bg-walnut-950/92 p-6 shadow-xl shadow-black/20 backdrop-blur-md">
            {/* Top spec bar */}
            <div className="flex items-center justify-between border-b border-walnut-800 pb-4">
              <span className="font-mono text-[11px] uppercase tracking-widest text-timber">
                Stock Destacado · Ate
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-[#25D366]">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                Disponible hoy
              </span>
            </div>

            {/* Layered Wood Planks Visual */}
            <div className="mt-5 space-y-3">
              {[
                {
                  name: "Cachimbo Procesado",
                  spec: '1"×6" · 1.5"×8" · 2"×4"',
                  tag: "Carpintería y muebles",
                  bg: "linear-gradient(110deg, #A66A43 0%, #6E3F23 100%)",
                },
                {
                  name: "Huayruro Seleccionado",
                  spec: '2"×4" · 2"×6" · 4"×4"',
                  tag: "Pérgolas y alta resistencia",
                  bg: "linear-gradient(110deg, #8B3A26 0%, #4E1D12 100%)",
                },
                {
                  name: "Tornillo Estructural",
                  spec: '2"×6" · 2"×8" · 3"×6"',
                  tag: "Techos, vigas y puertas",
                  bg: "linear-gradient(110deg, #B57B45 0%, #7A4C24 100%)",
                },
                {
                  name: "Copaiba & Capirona",
                  spec: '1"×4" · 1"×6" · Listones',
                  tag: "Acabados y sol y sombra",
                  bg: "linear-gradient(110deg, #9C5B38 0%, #5D331B 100%)",
                },
              ].map((plank) => (
                <div
                  key={plank.name}
                  className="group relative overflow-hidden rounded-sm border border-white/10 p-4 transition-transform hover:translate-x-1"
                  style={{ background: plank.bg }}
                >
                  <div className="bg-wood-grain absolute inset-0" />
                  <div className="relative flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-xl font-bold uppercase tracking-wide text-[#f5efe6]">
                        {plank.name}
                      </p>
                      <p className="text-xs text-[#f5efe6]/85">{plank.tag}</p>
                    </div>
                    <span className="shrink-0 rounded-sm bg-[#0e0b09]/80 px-2.5 py-1 font-mono text-[11px] text-[#e5a356] backdrop-blur-sm">
                      {plank.spec}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom direct contact bar */}
            <div className="mt-5 flex items-center justify-between rounded-sm border border-walnut-800 bg-obsidian/80 px-4 py-3">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Atención directa en tienda
                </span>
                <span className="font-mono text-sm font-bold text-bone">
                  +51 {SITE.phoneDisplay}
                </span>
              </div>
              <Link
                href="/maderas"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-timber-light hover:text-timber"
              >
                Ver todas
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
