import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Hammer,
  Truck,
  ShieldCheck,
  Layers,
  Phone,
} from "lucide-react";
import {
  SITE,
  SOLUTIONS,
  PROCESS_STEPS,
  FAQS,
  buildWhatsAppUrl,
} from "@/data/site";
import { WoodCatalogSection } from "@/components/WoodCatalogSection";
import { BoardFootCalculator } from "@/components/BoardFootCalculator";
import { GallerySection } from "@/components/GallerySection";
import { NavidadCampaignBanner } from "@/components/NavidadCampaignBanner";
import { HeroSection } from "@/components/HeroSection";

export default function HomePage() {
  return (
    <div className="relative">
      {/* HERO SECTION */}
      <HeroSection />

      {/* TRUST PILLARS STRIP */}
      <section className="border-b border-walnut-800 bg-walnut-950/90">
        <div className="mx-auto grid max-w-7xl divide-y divide-walnut-800/80 px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x">
          {[
            {
              icon: Layers,
              title: "Madera Ya Procesada",
              desc: "Tablas, listones y cuartones aserrados y cepillados listos para trabajar.",
            },
            {
              icon: Hammer,
              title: "Carpinterías y Clientes",
              desc: "Atendemos desde compras puntuales para el hogar hasta lotes para taller.",
            },
            {
              icon: ShieldCheck,
              title: "Especies Seleccionadas",
              desc: "Cachimbo, Huayruro, Tornillo, Copaiba, Shihuahuaco y Capirona.",
            },
            {
              icon: Truck,
              title: "Recojo en Ate o Envío",
              desc: "Ubicación estratégica en Ate, Lima, con carga ágil y despacho coordinado.",
            },
          ].map((item) => (
            <div key={item.title} className="flex min-w-0 items-start gap-3.5 py-4 sm:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-timber/30 bg-walnut-900 text-timber">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold uppercase tracking-wide text-bone">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-stone-warm">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LANDING CAMPAIGN BANNER (NAVIDAD) */}
      <NavidadCampaignBanner />

      {/* WOOD SPECIES CATALOG (INTERACTIVE) */}
      <WoodCatalogSection compact />

      {/* SOLUTIONS SECTION */}
      <section className="border-y border-walnut-800 bg-walnut-950/70 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-timber sm:text-xs sm:tracking-[0.25em]">
              Soluciones por Uso
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-bone sm:text-4xl lg:text-5xl">
              Pensado para carpinteros, obras y clientes finales
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-warm sm:text-base">
              Si ya tienes tu lista de corte o recién estás definiendo qué
              madera usar, te entregamos las piezas procesadas adecuadas para tu
              proyecto.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="flex flex-col justify-between rounded-sm border border-walnut-800 bg-obsidian/80 p-6 transition-all hover:border-timber/50"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-timber">
                    {sol.tag}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-bone sm:text-3xl">
                    {sol.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-warm">
                    {sol.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-walnut-800/80 pt-4">
                    {sol.typicalPieces.map((piece) => (
                      <li
                        key={piece}
                        className="flex items-start gap-2 text-xs text-bone/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-timber" />
                        <span>{piece}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-walnut-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {sol.recommendedWoods.map((wood) => (
                      <span
                        key={wood}
                        className="rounded-sm border border-walnut-700 bg-walnut-900 px-2 py-0.5 font-mono text-[10px] text-timber-light"
                      >
                        {wood}
                      </span>
                    ))}
                  </div>
                  <a
                    href={buildWhatsAppUrl(sol.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-timber-light transition-colors hover:text-timber"
                  >
                    Cotizar esto
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS (3-STEP INDUSTRIAL PROCESS) */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center sm:mb-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-timber sm:text-xs sm:tracking-[0.25em]">
              Compra sin complicaciones
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-bone sm:text-4xl lg:text-5xl">
              Así compras en Maderera Freddy
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-sm border border-walnut-800 bg-walnut-950/90 p-6"
              >
                <span className="font-mono text-4xl font-bold text-timber/30">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide text-bone">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-warm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE BOARD-FOOT CALCULATOR */}
      <section
        id="cotizador"
        className="border-y border-walnut-800 bg-industrial-grid py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <BoardFootCalculator />
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <GallerySection compact />

      {/* FAQ + ATE LOCATION CTA */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* FAQs */}
          <div className="min-w-0 lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-timber sm:text-xs sm:tracking-[0.25em]">
              Preguntas Frecuentes
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-bone sm:text-4xl">
              Resolvemos tus dudas antes de comprar
            </h2>

            <div className="mt-6 space-y-4">
              {FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-sm border border-walnut-800 bg-walnut-950/90 p-5"
                >
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-bone">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-warm">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Location Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="sticky top-28 rounded-sm border border-timber/35 bg-gradient-to-b from-walnut-900 to-walnut-950 p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-timber">
                Visítanos en Lima Este
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-bone">
                Tienda en Ate, Lima
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-warm">
                Ven a revisar la veta, humedad y escuadría de nuestra madera
                procesada directamente en tienda, o coordina tu pedido por
                WhatsApp para recojo inmediato.
              </p>

              <div className="mt-6 space-y-3 border-y border-walnut-800 py-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                  <div>
                    <p className="font-semibold text-bone">
                      {SITE.locationFull}
                    </p>
                    <p className="text-xs text-stone-muted">
                      Acceso directo para carga de camionetas y talleres
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-timber" />
                  <span className="font-mono font-bold text-bone">
                    +51 {SITE.phoneDisplay}
                  </span>
                </div>
                <div className="pl-7 text-xs text-stone-warm">
                  <p>{SITE.hours.weekdays}</p>
                  <p>{SITE.hours.saturday}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-sm bg-timber px-5 py-3 text-xs font-bold uppercase tracking-widest text-obsidian transition-colors hover:bg-timber-light"
                >
                  <MapPin className="h-4 w-4" />
                  Abrir ubicación en Google Maps
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hola Maderera Freddy, quisiera confirmar stock antes de pasar por su local en Ate."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-sm border border-walnut-700 bg-obsidian px-5 py-3 text-xs font-bold uppercase tracking-widest text-bone transition-colors hover:border-timber/60 hover:text-timber-light"
                >
                  Consultar stock por WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
