"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import { useMedia } from "./MediaContext";

export function QuickContactForm() {
  const { media } = useMedia();
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      "Hola *Maderera Freddy*, tengo una consulta desde la web:",
      ...(name.trim() ? [`*Nombre / Taller:* ${name.trim()}`] : []),
      `*Especie de interés:* ${species}`,
      ...(message.trim() ? [`*Detalle:* ${message.trim()}`] : []),
    ].join("\n");
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-sm border border-walnut-800 bg-walnut-950 p-6 sm:p-8"
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-timber">
          Consulta Rápida
        </span>
        <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-bone">
          Envíanos tu requerimiento
        </h2>
        <p className="mt-1 text-xs text-stone-warm">
          Completa los datos y se abrirá tu mensaje listo en WhatsApp para
          respuesta inmediata.
        </p>
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
          Nombre o Carpintería
        </label>
        <input
          type="text"
          required
          placeholder="Ej. Carlos Mendoza / Carpintería El Roble"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3.5 py-2.5 text-sm text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
          Especie principal
        </label>
        <select
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3.5 py-2.5 text-sm text-bone focus:border-timber focus:outline-none"
        >
          <option value="">Selecciona una especie...</option>
          {media.species.map((w) => (
            <option key={w.id} value={w.name}>
              {w.name}
            </option>
          ))}
          <option value="Varias especies / Necesito asesoría">
            Varias especies / Necesito asesoría
          </option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
          Medidas, cantidad o proyecto
        </label>
        <textarea
          rows={4}
          required
          placeholder='Ej. Necesito 12 tablas cepilladas de Cachimbo de 1" × 8" × 8 pies y 4 parantes de Huayruro de 4" × 4".'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3.5 py-2.5 text-sm text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-sm bg-timber px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-obsidian transition-colors hover:bg-timber-light"
      >
        <Send className="h-4 w-4" />
        Enviar consulta por WhatsApp
      </button>
    </form>
  );
}
