"use client";

import Link from "next/link";
import { MapPin, Phone, Clock, ArrowUpRight, Layers, Mail } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { useMedia } from "./MediaContext";

export function Footer() {
  const { media } = useMedia();
  return (
    <footer className="border-t border-walnut-800 bg-walnut-950 text-stone-warm">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 sm:py-14">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              {media.logoUrl ? (
                <div className="flex h-16 items-center">
                  <img
                    src={media.logoUrl}
                    alt={SITE.name}
                    className="h-full w-auto max-w-[220px] object-contain"
                  />
                </div>
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-timber/40 bg-walnut-900">
                  <Layers className="h-6 w-6 text-timber" />
                </div>
              )}
              <div className="leading-none">
                <span className="block font-display text-2xl font-bold uppercase tracking-wider text-bone">
                  Maderera <span className="text-timber">Freddy</span>
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-stone-muted">
                  Ate · Lima · Perú
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-stone-warm">
              Aquí encontrarás madera secada al horno y con gran variedad y
              stock. Venta directa en Ate para carpinterías, obras y clientes
              particulares.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hola Maderera Freddy, quisiera hacer una consulta sobre madera."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-timber/40 bg-timber/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-timber-light transition-colors hover:bg-timber hover:text-obsidian"
            >
              Escribir por WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-display text-lg font-bold uppercase tracking-wider text-bone">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-timber-light">
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/maderas"
                  className="transition-colors hover:text-timber-light"
                >
                  Catálogo de Maderas
                </Link>
              </li>
              <li>
                <Link
                  href="/soluciones"
                  className="transition-colors hover:text-timber-light"
                >
                  Soluciones para Carpinterías y Clientes
                </Link>
              </li>
              <li>
                <Link
                  href="/galeria"
                  className="transition-colors hover:text-timber-light"
                >
                  Galería de Fotos
                </Link>
              </li>
              <li>
                <Link
                  href="/cotizar"
                  className="transition-colors hover:text-timber-light"
                >
                  Calculadora de Pies Tablares (PT)
                </Link>
              </li>
              <li>
                <Link
                  href="/nosotros"
                  className="transition-colors hover:text-timber-light"
                >
                  Sobre Maderera Freddy
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="transition-colors hover:text-timber-light"
                >
                  Ubicación y Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Wood Species */}
          <div>
            <h3 className="mb-4 font-display text-lg font-bold uppercase tracking-wider text-bone">
              Especies Principales
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {media.species.map((wood) => (
                <li key={wood.id}>
                  <Link
                    href={`/maderas#${wood.id}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-timber-light"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: wood.toneHex }}
                    />
                    {wood.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div>
            <h3 className="mb-4 font-display text-lg font-bold uppercase tracking-wider text-bone">
              Local y Horarios
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                <div>
                  <p className="font-medium text-bone">{SITE.address}</p>
                  <p className="mt-0.5 text-xs text-stone-warm">
                    {SITE.locationReference}
                  </p>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs text-timber-light underline underline-offset-4 hover:text-timber"
                  >
                    Abrir en Google Maps
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-timber" />
                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="font-mono text-bone transition-colors hover:text-timber-light"
                >
                  +51 {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-timber" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all text-xs text-bone transition-colors hover:text-timber-light"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                <div className="space-y-0.5 text-xs text-stone-warm">
                  <p>{media.hours.weekdays}</p>
                  <p>{media.hours.saturday}</p>
                  {media.hours.sunday && <p>{media.hours.sunday}</p>}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-walnut-800/80 pt-6 text-xs text-stone-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Todos los derechos
            reservados.
          </p>
          <p className="font-mono uppercase tracking-wider">
            Ate, Lima · Madera Procesada Lista para Llevar
          </p>
        </div>
      </div>
    </footer>
  );
}
