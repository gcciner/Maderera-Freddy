"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Image as ImageIcon, X } from "lucide-react";
import { useMedia } from "./MediaContext";
import { buildWhatsAppUrl } from "@/data/site";
import type { GalleryCategory, GalleryItem } from "@/lib/mediaStore";

const CATEGORIES: ("Todas" | GalleryCategory)[] = [
  "Todas",
  "Stock en Tienda",
  "Madera Procesada",
  "Carpintería",
  "Techos y Pérgolas",
];

interface GallerySectionProps {
  compact?: boolean;
}

export function GallerySection({ compact = false }: GallerySectionProps) {
  const { media } = useMedia();
  const [selectedCategory, setSelectedCategory] = useState<
    "Todas" | GalleryCategory
  >("Todas");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = media.gallery.filter((item) =>
    selectedCategory === "Todas" ? true : item.category === selectedCategory
  );

  const displayed = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end lg:gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-timber sm:text-xs sm:tracking-[0.25em]">
              Galería Real · Maderera Freddy
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-bone sm:text-4xl lg:text-5xl">
              Stock en tienda y trabajos con nuestra madera
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-warm sm:text-base">
              Conoce la calidad de nuestras piezas procesadas, lotes recién
              llegados a Ate y proyectos terminados por clientes y carpinterías.
            </p>
          </div>

          {!compact && media.gallery.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    selectedCategory === cat
                      ? "border-timber bg-timber text-obsidian"
                      : "border-walnut-700 bg-walnut-900 text-stone-warm hover:border-timber/50 hover:text-bone"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-walnut-700 bg-walnut-950/70 px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-timber/30 bg-walnut-900 text-timber">
              <ImageIcon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-bone">
              {media.gallery.length === 0
                ? "Galería lista para tus fotos"
                : "No hay fotos en esta categoría"}
            </h3>
            <p className="mt-2 max-w-md text-sm text-stone-warm">
              {media.gallery.length === 0
                ? "Muy pronto publicaremos aquí nuevas fotos de nuestros lotes de Cachimbo, Huayruro y trabajos entregados en Ate."
                : "Prueba seleccionando otra categoría para ver más fotos."}
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hola Maderera Freddy, quisiera ver fotos actuales del stock de madera en tienda."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-timber px-5 py-3 text-xs font-bold uppercase tracking-widest text-obsidian transition-colors hover:bg-timber-light"
            >
              Pedir fotos de stock por WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayed.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group overflow-hidden rounded-sm border border-walnut-800 bg-walnut-950 text-left transition-all hover:border-timber/60"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b09]/70 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-sm bg-[#0e0b09]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#e5a356] backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-bone">
                        {item.title}
                      </h3>
                      {item.species && (
                        <span className="shrink-0 rounded-sm border border-walnut-700 bg-walnut-900 px-2 py-0.5 font-mono text-[10px] text-timber-light">
                          {item.species}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {compact && (
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Link
                  href="/galeria"
                  className="inline-flex items-center gap-2 rounded-sm border border-timber/50 bg-walnut-900 px-6 py-3 text-xs font-bold uppercase tracking-widest text-timber-light transition-all hover:bg-timber hover:text-obsidian"
                >
                  Ver toda la galería ({media.gallery.length})
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-sm border border-walnut-700 bg-walnut-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Cerrar vista previa"
              className="absolute right-3 top-3 z-10 rounded-sm bg-[#0e0b09]/85 p-2 text-[#f5efe6] hover:bg-timber hover:text-[#0e0b09]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxItem.imageUrl}
              alt={lightboxItem.title}
              className="max-h-[75vh] w-full bg-obsidian object-contain"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-walnut-800 px-5 py-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-timber">
                  {lightboxItem.category}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-bone">
                  {lightboxItem.title}
                </h3>
              </div>
              {lightboxItem.species && (
                <span className="rounded-sm border border-walnut-700 bg-walnut-900 px-3 py-1 font-mono text-xs text-timber-light">
                  {lightboxItem.species}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
