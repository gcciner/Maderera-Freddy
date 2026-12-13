import type { Metadata } from "next";
import { BoardFootCalculator } from "@/components/BoardFootCalculator";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Cotizar Madera y Calcular Pies Tablares (PT) | ${SITE.name}`,
  description:
    "Calcula los pies tablares (PT) de tu lista de corte en Cachimbo, Huayruro, Tornillo y más, y envía tu cotización directa por WhatsApp a Maderera Freddy en Ate, Lima.",
};

interface CotizarPageProps {
  searchParams: Promise<{ especie?: string }>;
}

export default async function CotizarPage({ searchParams }: CotizarPageProps) {
  const params = await searchParams;

  return (
    <div>
      <section className="border-b border-walnut-800 bg-industrial-grid py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-timber">
            Cotizador Directo · WhatsApp {SITE.phoneDisplay}
          </span>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-wide text-bone sm:text-6xl">
            Cotiza tu Madera Procesada
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-warm sm:text-base">
            Ingresa tus medidas en pulgadas y pies para calcular automáticamente
            los pies tablares (PT) y enviar tu lista directo a nuestro equipo en
            Ate, Lima.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <BoardFootCalculator initialSpecies={params.especie} />
        </div>
      </section>
    </div>
  );
}
