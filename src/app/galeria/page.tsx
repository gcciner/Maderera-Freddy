import type { Metadata } from "next";
import { GallerySection } from "@/components/GallerySection";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Galería de Madera y Proyectos | ${SITE.name}`,
  description:
    "Fotos reales de nuestro stock de madera procesada en Ate, Lima (Cachimbo, Huayruro, Tornillo y más) y trabajos realizados.",
};

export default function GaleriaPage() {
  return (
    <div>
      <section className="border-b border-walnut-800 bg-industrial-grid py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-timber">
            Galería · {SITE.locationShort}
          </span>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-wide text-bone sm:text-6xl">
            Galería de Maderera Freddy
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-warm sm:text-base">
            Revisa fotos de nuestras maderas ya procesadas, lotes disponibles en
            tienda y proyectos terminados por carpinteros y clientes.
          </p>
        </div>
      </section>

      <GallerySection />
    </div>
  );
}
