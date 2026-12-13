"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Ruler } from "lucide-react";
import {
  WOOD_SPECIES,
  WoodCategory,
  buildWhatsAppUrl,
} from "@/data/site";
import { WoodSwatch } from "./WoodSwatch";
import { useMedia } from "./MediaContext";

const CATEGORIES: WoodCategory[] = [
  "Todas",
  "Carpintería y Muebles",
  "Estructuras y Techos",
  "Alta Resistencia",
];

interface WoodCatalogSectionProps {
  compact?: boolean;
}

export function WoodCatalogSection({ compact = false }: WoodCatalogSectionProps) {
  const { media } = useMedia();
  const [selectedCategory, setSelectedCategory] =
    useState<WoodCategory>("Todas");

  const filtered = WOOD_SPECIES.filter((w) =>
    selectedCategory === "Todas" ? true : w.category === selectedCategory
  );

  const displayed = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header + Filter bar */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end lg:gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-timber sm:text-xs sm:tracking-[0.25em]">
              Catálogo de Especies · Madera Procesada
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-bone sm:text-4xl lg:text-5xl">
              Madera lista para llevar a tu taller u obra
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-warm sm:mt-3 sm:text-base">
              Trabajamos especies peruanas seleccionadas —como{" "}
              <strong className="text-bone">Cachimbo</strong> y{" "}
              <strong className="text-bone">Huayruro</strong>— ya aserradas y
              cepilladas, listas para venta directa a carpinterías y clientes
              particulares en Ate, Lima.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-sm border px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-all sm:px-3.5 sm:py-2 sm:text-xs ${
                    active
                      ? "border-timber bg-timber text-obsidian"
                      : "border-walnut-700 bg-walnut-900/80 text-stone-warm hover:border-timber/50 hover:text-bone"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((wood) => (
            <article
              key={wood.id}
              id={wood.id}
              className="group flex min-w-0 flex-col justify-between rounded-sm border border-walnut-800 bg-walnut-950/90 p-4 transition-all hover:border-timber/50 hover:bg-walnut-900/80 sm:p-5"
            >
              <div>
                <WoodSwatch
                  toneHex={wood.toneHex}
                  grainHex={wood.grainHex}
                  name={wood.name}
                  hardness={wood.hardness}
                  imageUrl={media.woodImages[wood.id]}
                />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] italic text-stone-muted">
                    {wood.scientificName}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-sm border border-timber/25 bg-timber/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-timber-light">
                    <CheckCircle2 className="h-3 w-3" />
                    {wood.stockStatus}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-stone-warm">
                  {wood.summary}
                </p>

                {/* Ideal uses */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {wood.idealFor.map((use) => (
                    <span
                      key={use}
                      className="rounded-sm bg-walnut-800/90 px-2.5 py-1 text-[11px] text-bone/90"
                    >
                      {use}
                    </span>
                  ))}
                </div>

                {/* Common processed formats */}
                <div className="mt-4 border-t border-walnut-800/80 pt-3">
                  <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                    <Ruler className="h-3 w-3 text-timber" />
                    Escuadrías procesadas frecuentes
                  </div>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs text-timber-light">
                    {wood.availableFormats.map((fmt) => (
                      <span
                        key={fmt}
                        className="rounded-sm border border-walnut-700 bg-obsidian/70 px-2 py-0.5"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hola Maderera Freddy, quisiera cotizar madera procesada de ${wood.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-timber px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light"
                >
                  Cotizar {wood.name}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href={`/cotizar?especie=${encodeURIComponent(wood.name)}`}
                  className="rounded-sm border border-walnut-700 bg-walnut-900 px-3 py-2.5 font-mono text-xs text-stone-warm transition-colors hover:border-timber/60 hover:text-bone"
                  title="Calcular pies tablares"
                >
                  PT
                </Link>
              </div>
            </article>
          ))}
        </div>

        {compact && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/maderas"
              className="inline-flex items-center gap-2 rounded-sm border border-timber/50 bg-walnut-900 px-6 py-3 text-xs font-bold uppercase tracking-widest text-timber-light transition-all hover:bg-timber hover:text-obsidian"
            >
              Ver catálogo completo ({WOOD_SPECIES.length} especies)
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
