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
  Mail,
} from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";
import { useMedia } from "./MediaContext";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/maderas", label: "Maderas" },
  { href: "/soluciones", label: "Soluciones" },
  { href: "/galeria", label: "Galería" },
  { href: "/cotizar", label: "Cotizar" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.003 3.2C8.94 3.2 3.2 8.94 3.2 16.003c0 2.258.59 4.462 1.71 6.404L3.1 29.02l6.785-1.78a12.74 12.74 0 0 0 6.118 1.56h.005c7.06 0 12.8-5.74 12.8-12.797 0-3.42-1.333-6.635-3.752-9.054A12.72 12.72 0 0 0 16.003 3.2zm0 23.43h-.004a10.59 10.59 0 0 1-5.405-1.48l-.388-.23-4.027 1.056 1.074-3.925-.252-.402a10.57 10.57 0 0 1-1.622-5.646c0-5.859 4.767-10.626 10.629-10.626 2.838 0 5.505 1.106 7.51 3.112a10.556 10.556 0 0 1 3.11 7.515c-.002 5.86-4.769 10.626-10.625 10.626zm5.828-7.957c-.32-.16-1.89-.933-2.183-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-1.012 1.253-.187.213-.373.24-.693.08-.32-.16-1.349-.497-2.57-1.586-.95-.847-1.592-1.893-1.778-2.213-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.623-.523-.538-.72-.548l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666 0 1.573 1.146 3.093 1.306 3.306.16.213 2.256 3.445 5.465 4.83.763.33 1.359.527 1.823.674.766.243 1.464.209 2.015.127.615-.092 1.89-.773 2.156-1.52.267-.746.267-1.386.187-1.52-.08-.133-.293-.213-.613-.373z" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { media } = useMedia();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    "Hola Maderera Freddy, quisiera cotizar madera procesada."
  );

  return (
    <header className="sticky top-0 z-50 border-b border-walnut-800/90 bg-obsidian/95 backdrop-blur-md">
      {/* Top Industrial Utility Bar */}
      <div className="hidden border-b border-walnut-800/70 bg-walnut-950/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs text-stone-warm">
          <div className="flex items-center gap-5">
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-timber-light"
            >
              <MapPin className="h-3.5 w-3.5 text-timber" />
              <span>{SITE.address}</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" />
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-timber" />
              <span>{media.hours.weekdays}</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${SITE.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-timber-light xl:flex"
            >
              <Mail className="h-3.5 w-3.5 text-timber" />
              <span>{SITE.email}</span>
            </a>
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

        {/* Desktop Actions: Theme Toggle + Clean WhatsApp Icon Only */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Maderera Freddy"
            title="Escribir por WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-[#0e0b09] shadow-md shadow-[#25D366]/20 transition-all hover:scale-105 hover:bg-[#2ee071]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Maderera Freddy"
            title="Escribir por WhatsApp"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-[#0e0b09] transition-transform active:scale-95"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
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
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-sm border border-walnut-700 bg-walnut-900 px-4 py-2.5 text-xs font-medium text-stone-warm"
            >
              <MapPin className="h-4 w-4 text-timber" />
              {SITE.address}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
