import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SITE, SOLUTIONS, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: `Soluciones para Carpinterías y Clientes | ${SITE.name}`,
  description:
    "Madera procesada y lista para llevar para carpinterías, techos, pérgolas, obras y proyectos personales en Ate, Lima.",
};

export default function SolucionesPage() {
  return (
    <div>
      <section className="border-b border-walnut-800 bg-industrial-grid py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-timber">
            Aplicaciones y Proyectos
          </span>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-wide text-bone sm:text-6xl">
            Soluciones en Madera Procesada
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-warm sm:text-base">
            No pierdas tiempo habilitando madera desde cero. En{" "}
            <strong className="text-bone">Maderera Freddy</strong> te vendemos
            la madera ya procesada y seleccionada según el tipo de trabajo que
            vas a realizar.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6">
          {SOLUTIONS.map((sol, idx) => (
            <article
              key={sol.id}
              className="grid gap-6 rounded-sm border border-walnut-800 bg-walnut-950/90 p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-timber/60">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-timber">
                    {sol.tag}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-bone sm:text-4xl">
                  {sol.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-warm sm:text-base">
                  {sol.description}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {sol.typicalPieces.map((piece) => (
                    <li
                      key={piece}
                      className="flex items-start gap-2 text-xs text-bone/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                      <span>{piece}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-sm border border-walnut-800 bg-obsidian/90 p-5 lg:col-span-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-stone-muted">
                    Especies recomendadas
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {sol.recommendedWoods.map((w) => (
                      <Link
                        key={w}
                        href={`/maderas#${w.toLowerCase()}`}
                        className="rounded-sm border border-walnut-700 bg-walnut-900 px-2.5 py-1 font-mono text-xs text-timber-light transition-colors hover:border-timber"
                      >
                        {w}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <a
                    href={buildWhatsAppUrl(sol.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-sm bg-timber px-4 py-3 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light"
                  >
                    Cotizar por WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/cotizar"
                    className="flex items-center justify-center rounded-sm border border-walnut-700 bg-walnut-900 px-4 py-2.5 text-xs font-semibold text-stone-warm transition-colors hover:border-timber/50 hover:text-bone"
                  >
                    Calcular pies tablares (PT)
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
