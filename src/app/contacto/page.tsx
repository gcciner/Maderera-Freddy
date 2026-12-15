import type { Metadata } from "next";
import { MapPin, Phone, Clock, ArrowUpRight, Navigation, Mail } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { QuickContactForm } from "@/components/QuickContactForm";
import { LiveHoursText } from "@/components/LiveHoursText";

export const metadata: Metadata = {
  title: `Contacto y Ubicación en Ate, Lima | ${SITE.name}`,
  description: `Visita Maderera Freddy en Ate, Lima o escríbenos por WhatsApp al +51 ${SITE.phoneDisplay}. Madera procesada de Cachimbo, Huayruro y más.`,
};

export default function ContactoPage() {
  return (
    <div>
      <section className="border-b border-walnut-800 bg-industrial-grid py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-timber">
            Atención Directa · {SITE.locationShort}
          </span>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-wide text-bone sm:text-6xl">
            Ubicación y Contacto
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-warm sm:text-base">
            Visítanos en nuestra tienda en Ate, Lima para elegir tu madera
            procesada en persona o escríbenos directo al WhatsApp{" "}
            <strong className="font-mono text-bone">
              +51 {SITE.phoneDisplay}
            </strong>
            .
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Contact Details & Map Card */}
          <div className="space-y-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-5">
                <Phone className="h-5 w-5 text-timber" />
                <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-stone-muted">
                  Teléfono y WhatsApp
                </span>
                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="mt-1 block font-mono text-lg font-bold text-bone hover:text-timber-light"
                >
                  +51 {SITE.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hola Maderera Freddy, quisiera cotizar madera."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-timber-light hover:text-timber"
                >
                  Abrir chat de WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-5">
                <Clock className="h-5 w-5 text-timber" />
                <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-stone-muted">
                  Horarios de atención
                </span>
                <LiveHoursText className="mt-1 space-y-0.5 text-xs leading-relaxed text-bone" />
              </div>

              <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-5 sm:col-span-2">
                <Mail className="h-5 w-5 text-timber" />
                <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-stone-muted">
                  Correo electrónico
                </span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-1 block break-all font-mono text-sm font-bold text-bone hover:text-timber-light sm:text-base"
                >
                  {SITE.email}
                </a>
              </div>
            </div>

            {/* Interactive Location Card */}
            <div className="overflow-hidden rounded-sm border border-timber/35 bg-walnut-950">
              <div className="bg-industrial-grid relative flex flex-col justify-between gap-6 p-6 sm:p-8">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-timber/40 bg-walnut-900 text-timber">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-timber">
                      Punto de Venta · Lima Este
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-bone">
                      {SITE.address}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-timber-light">
                      Referencia: {SITE.locationReference}
                    </p>
                    <p className="mt-1.5 text-xs text-stone-warm">
                      Abre la ruta en Google Maps y llega directo a nuestra
                      tienda en Ate.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-timber px-5 py-3 text-xs font-bold uppercase tracking-widest text-obsidian transition-colors hover:bg-timber-light"
                  >
                    <Navigation className="h-4 w-4" />
                    Cómo llegar en Google Maps
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick WhatsApp Form */}
          <div className="lg:col-span-6">
            <QuickContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
