import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, MapPin, ShieldCheck } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: `Nosotros | ${SITE.name}`,
  description:
    "Conoce Maderera Freddy en Ate, Lima: tienda de madera procesada y lista para llevar para carpinterías, contratistas y clientes particulares.",
};

export default function NosotrosPage() {
  return (
    <div>
      <section className="border-b border-walnut-800 bg-industrial-grid py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-timber">
            Sobre Nosotros · {SITE.locationShort}
          </span>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-wide text-bone sm:text-6xl">
            Maderera Freddy
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-warm sm:text-base">
            Nacimos con una idea clara: ofrecer{" "}
            <strong className="text-bone">
              madera ya procesada, bien seleccionada y lista para trabajar
            </strong>
            , evitando tiempos muertos para carpinteros, maestros de obra y
            clientes que buscan calidad real desde la primera pieza.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-bone sm:text-4xl">
              Madera procesada lista para el taller y el cliente final
            </h2>
            <p className="text-sm leading-relaxed text-stone-warm sm:text-base">
              A diferencia de los almacenes que solo despachan madera en bruto
              por camiones, en <strong className="text-bone">Maderera Freddy</strong>{" "}
              trabajamos como una tienda maderera ágil en{" "}
              <strong className="text-bone">Ate, Lima</strong>: nuestras piezas
              de <strong className="text-bone">Cachimbo</strong>,{" "}
              <strong className="text-bone">Huayruro</strong>, Tornillo, Copaiba
              y más ya están procesadas para que llegues, revises la veta y te
              lleves exactamente lo que tu proyecto necesita.
            </p>
            <p className="text-sm leading-relaxed text-stone-warm sm:text-base">
              Tanto si eres un carpintero que necesita stock constante y
              escuadrías parejas para cumplir entregas, como si eres un cliente
              particular armando una pérgola, escalera o mueble en casa, te
              atendemos con trato directo y precios claros por pie tablar.
            </p>

            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              {[
                {
                  icon: Layers,
                  title: "Listo para trabajar",
                  desc: "Madera aserrada y cepillada en medidas comerciales listas para instalar o ensamblar.",
                },
                {
                  icon: ShieldCheck,
                  title: "Selección honesta",
                  desc: "Te recomendamos la especie exacta según humedad, carga y presupuesto de tu proyecto.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-sm border border-walnut-800 bg-walnut-950 p-5"
                >
                  <card.icon className="h-5 w-5 text-timber" />
                  <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-bone">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-warm">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-timber/30 bg-walnut-950 p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-timber">
                Por qué nos eligen en Lima Este
              </span>
              <ul className="mt-5 space-y-3.5 text-sm text-bone/90">
                {[
                  "Stock permanente de Cachimbo, Huayruro, Tornillo y especies comerciales.",
                  "Venta al por menor para clientes y por volumen para carpinterías.",
                  "Atención rápida por WhatsApp al +51 995 337 403.",
                  "Ubicación accesible en Ate con fácil carga de pedidos.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    "Hola Maderera Freddy, quisiera hacer una consulta sobre su madera procesada."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-sm bg-timber px-5 py-3 text-xs font-bold uppercase tracking-widest text-obsidian transition-colors hover:bg-timber-light"
                >
                  Hablar por WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-sm border border-walnut-700 bg-obsidian px-5 py-3 text-xs font-bold uppercase tracking-widest text-bone transition-colors hover:border-timber/60 hover:text-timber-light"
                >
                  <MapPin className="h-4 w-4 text-timber" />
                  Ver tienda en Google Maps
                </a>
                <Link
                  href="/maderas"
                  className="text-center font-mono text-xs uppercase tracking-wider text-stone-warm underline underline-offset-4 hover:text-timber-light"
                >
                  Explorar catálogo de especies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
