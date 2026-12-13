import type { Metadata } from "next";
import { WoodCatalogSection } from "@/components/WoodCatalogSection";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Catálogo de Maderas Procesadas | ${SITE.name}`,
  description:
    "Explora nuestras especies de madera ya procesada en Ate, Lima: Cachimbo, Huayruro, Tornillo, Copaiba, Shihuahuaco, Capirona, Pashaco y Mohena.",
};

export default function MaderasPage() {
  return (
    <div>
      <section className="border-b border-walnut-800 bg-industrial-grid py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-timber">
            Catálogo · {SITE.locationShort}
          </span>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-wide text-bone sm:text-6xl">
            Catálogo de Maderas Procesadas
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-warm sm:text-base">
            Madera aserrada y cepillada lista para carpinterías y clientes
            particulares. Filtra por aplicación y cotiza la especie exacta que
            necesitas por WhatsApp.
          </p>
        </div>
      </section>

      <WoodCatalogSection />
    </div>
  );
}
