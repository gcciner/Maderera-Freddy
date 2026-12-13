"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Menu,
  X,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";
import { useMedia } from "./MediaContext";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/maderas", label: "Maderas" },
  { href: "/soluciones", label: "Soluciones" },
  { href: "/galeria", label: "Galería" },
  { href: "/cotizar", label: "Cotizar PT" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const pathname = usePathname();
  const { media } = useMedia();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-walnut-800/90 bg-obsidian/95 backdrop-blur-md">
      {/* Top Industrial Utility Bar */}
      <div className="hidden border-b border-walnut-800/70 bg-walnut-950/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs text-stone-warm">
          <div className="flex items-center gap-6">
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-timber-light"
            >
              <MapPin className="h-3.5 w-3.5 text-timber" />
              <span>{SITE.locationShort}</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" />
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-timber" />
              <span>{SITE.hours.weekdays}</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-timber">
              Madera Procesada · Lista para Llevar
            </span>
            <a
              href={buildWhatsAppUrl(
                "Hola Maderera Freddy, quisiera consultar disponibilidad y precios de madera."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono font-semibold text-bone transition-colors hover:text-timber-light"
            >
              <Phone className="h-3.5 w-3.5 text-timber" />
              +51 {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3.5">
          {media.logoUrl ? (
            <div className="flex h-11 shrink-0 items-center sm:h-14 md:h-16">
              <img
                src={media.logoUrl}
                alt={SITE.name}
                className="h-full w-auto max-w-[140px] object-contain sm:max-w-[210px]"
              />
            </div>
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-timber/40 bg-gradient-to-br from-walnut-800 to-obsidian shadow-inner transition-colors group-hover:border-timber sm:h-12 sm:w-12">
              <Layers className="h-5 w-5 text-timber sm:h-6 sm:w-6" />
            </div>
          )}
          <div className="min-w-0 leading-none">
            <span className="block truncate font-display text-xl font-bold uppercase tracking-wider text-bone sm:text-2xl md:text-3xl">
              Maderera <span className="text-timber">Freddy</span>
            </span>
            <span className="block truncate font-mono text-[9px] uppercase tracking-[0.18em] text-stone-muted sm:text-[10px] sm:tracking-[0.22em]">
              Ate · Lima · Madera Habilitada
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-sm px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-walnut-800/80 text-timber-light"
                    : "text-stone-warm hover:bg-walnut-900 hover:text-bone"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <a
            href={buildWhatsAppUrl(
              "Hola Maderera Freddy, quisiera cotizar madera procesada."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-timber px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-all hover:bg-timber-light"
          >
            Cotizar por WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex items-center justify-center rounded-sm border border-walnut-700 bg-walnut-900 p-2 text-bone"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-walnut-800 bg-walnut-950 px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-sm px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-walnut-800 text-timber-light"
                      : "text-stone-warm hover:bg-walnut-900 hover:text-bone"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-walnut-800 pt-4">
            <a
              href={buildWhatsAppUrl(
                "Hola Maderera Freddy, quisiera cotizar madera procesada."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-sm bg-timber px-4 py-3 text-xs font-bold uppercase tracking-wider text-obsidian"
            >
              Cotizar por WhatsApp ({SITE.phoneDisplay})
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-sm border border-walnut-700 bg-walnut-900 px-4 py-2.5 text-xs font-medium text-stone-warm"
            >
              <MapPin className="h-4 w-4 text-timber" />
              Ver ubicación en Google Maps (Ate, Lima)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
