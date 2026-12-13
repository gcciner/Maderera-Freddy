"use client";

import { useState } from "react";
import {
  Calculator,
  Plus,
  Trash2,
  Send,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import { WOOD_SPECIES, buildWhatsAppUrl } from "@/data/site";

interface CutRow {
  id: string;
  species: string;
  thicknessIn: number;
  widthIn: number;
  lengthFt: number;
  qty: number;
}

function calcBoardFeet(row: CutRow): number {
  const raw =
    ((row.thicknessIn * row.widthIn * row.lengthFt) / 12) * row.qty;
  return Number.isFinite(raw) && raw > 0 ? raw : 0;
}

const PRESETS: { label: string; rows: Omit<CutRow, "id">[] }[] = [
  {
    label: "Mueble / Carpintería (Cachimbo)",
    rows: [
      {
        species: "Cachimbo",
        thicknessIn: 1,
        widthIn: 8,
        lengthFt: 8,
        qty: 6,
      },
      {
        species: "Cachimbo",
        thicknessIn: 2,
        widthIn: 2,
        lengthFt: 8,
        qty: 8,
      },
    ],
  },
  {
    label: "Pérgola / Sol y Sombra (Huayruro)",
    rows: [
      {
        species: "Huayruro",
        thicknessIn: 4,
        widthIn: 4,
        lengthFt: 10,
        qty: 4,
      },
      {
        species: "Huayruro",
        thicknessIn: 2,
        widthIn: 6,
        lengthFt: 12,
        qty: 6,
      },
      {
        species: "Huayruro",
        thicknessIn: 1,
        widthIn: 3,
        lengthFt: 10,
        qty: 20,
      },
    ],
  },
];

interface BoardFootCalculatorProps {
  initialSpecies?: string;
}

export function BoardFootCalculator({
  initialSpecies,
}: BoardFootCalculatorProps) {
  const defaultSpecies =
    initialSpecies && WOOD_SPECIES.some((w) => w.name === initialSpecies)
      ? initialSpecies
      : "Cachimbo";

  const [rows, setRows] = useState<CutRow[]>([
    {
      id: "row-1",
      species: defaultSpecies,
      thicknessIn: 1,
      widthIn: 6,
      lengthFt: 8,
      qty: 10,
    },
    {
      id: "row-2",
      species: "Huayruro",
      thicknessIn: 2,
      widthIn: 4,
      lengthFt: 10,
      qty: 4,
    },
  ]);

  const [clientName, setClientName] = useState("");
  const [clientType, setClientType] = useState<
    "Carpintería / Taller" | "Cliente Particular" | "Obra / Contratista"
  >("Carpintería / Taller");
  const [deliveryMode, setDeliveryMode] = useState<
    "Recojo en tienda (Ate)" | "Envío a domicilio / taller"
  >("Recojo en tienda (Ate)");
  const [copied, setCopied] = useState(false);

  const totalPT = rows.reduce((acc, r) => acc + calcBoardFeet(r), 0);
  const totalPieces = rows.reduce((acc, r) => acc + (r.qty || 0), 0);

  function addRow() {
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}`,
        species: defaultSpecies,
        thicknessIn: 1,
        widthIn: 6,
        lengthFt: 8,
        qty: 4,
      },
    ]);
  }

  function removeRow(id: string) {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  }

  function updateRow<K extends keyof CutRow>(
    id: string,
    field: K,
    value: CutRow[K]
  ) {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  }

  function applyPreset(presetRows: Omit<CutRow, "id">[]) {
    setRows(
      presetRows.map((r, i) => ({
        ...r,
        id: `preset-${Date.now()}-${i}`,
      }))
    );
  }

  function buildSummaryText(): string {
    const lines = [
      "Hola *Maderera Freddy*, quisiera cotizar la siguiente lista de madera procesada:",
      "",
      ...(clientName.trim() ? [`*Cliente:* ${clientName.trim()}`] : []),
      `*Perfil:* ${clientType}`,
      `*Entrega:* ${deliveryMode}`,
      "",
      "*Detalle de piezas:*",
      ...rows.map((r, idx) => {
        const pt = calcBoardFeet(r).toFixed(2);
        return `${idx + 1}. ${r.qty} und · ${r.species} — ${r.thicknessIn}" × ${r.widthIn}" × ${r.lengthFt}' = ${pt} PT`;
      }),
      "",
      `*Total piezas:* ${totalPieces} unidades`,
      `*Total estimado:* ${totalPT.toFixed(2)} pies tablares (PT)`,
    ];
    return lines.join("\n");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <div className="min-w-0 rounded-sm border border-walnut-700/80 bg-walnut-950/95 p-4 shadow-xl shadow-black/15 sm:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-walnut-800 pb-5 sm:pb-6 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-timber sm:text-xs sm:tracking-[0.2em]">
            <Calculator className="h-4 w-4 shrink-0" />
            Calculadora de Pies Tablares (PT)
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-bone sm:text-3xl">
            Arma tu lista de corte y cotiza al instante
          </h3>
          <p className="mt-1 text-xs text-stone-warm sm:text-sm">
            Fórmula estándar:{" "}
            <span className="font-mono text-timber-light">
              (Espesor&quot; × Ancho&quot; × Largo&apos;) ÷ 12
            </span>
            . Envía el cálculo directo a nuestro WhatsApp en Ate.
          </p>
        </div>

        {/* Quick presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-stone-muted">
            <Sparkles className="h-3 w-3 text-timber" />
            Ejemplos:
          </span>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.rows)}
              className="rounded-sm border border-walnut-700 bg-walnut-900 px-3 py-1.5 text-[11px] font-medium text-stone-warm transition-colors hover:border-timber/60 hover:text-bone"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rows */}
      <div className="mt-6 space-y-3">
        {/* Desktop Table Header */}
        <div className="hidden grid-cols-12 gap-3 px-2 font-mono text-[10px] uppercase tracking-wider text-stone-muted lg:grid">
          <div className="col-span-2">Especie</div>
          <div className="col-span-2">Esp. (&quot;)</div>
          <div className="col-span-2">Ancho (&quot;)</div>
          <div className="col-span-2">Largo (pies)</div>
          <div className="col-span-1">Cant.</div>
          <div className="col-span-2 text-right">Subtotal PT</div>
          <div className="col-span-1" />
        </div>

        {rows.map((row) => {
          const rowPT = calcBoardFeet(row);
          return (
            <div
              key={row.id}
              className="grid grid-cols-2 gap-3 rounded-sm border border-walnut-800 bg-walnut-900/70 p-3 sm:grid-cols-4 lg:grid-cols-12 lg:items-center"
            >
              {/* Species */}
              <div className="col-span-2 lg:col-span-2">
                <label className="mb-1 block font-mono text-[10px] uppercase text-stone-muted lg:hidden">
                  Especie
                </label>
                <select
                  value={row.species}
                  onChange={(e) => updateRow(row.id, "species", e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 text-xs text-bone focus:border-timber focus:outline-none"
                >
                  {WOOD_SPECIES.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Thickness */}
              <div className="lg:col-span-2">
                <label className="mb-1 block font-mono text-[10px] uppercase text-stone-muted lg:hidden">
                  Espesor (&quot;)
                </label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={row.thicknessIn}
                  onChange={(e) =>
                    updateRow(
                      row.id,
                      "thicknessIn",
                      parseFloat(e.target.value) || 0
                    )
                  }
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 font-mono text-xs text-bone focus:border-timber focus:outline-none"
                />
              </div>

              {/* Width */}
              <div className="lg:col-span-2">
                <label className="mb-1 block font-mono text-[10px] uppercase text-stone-muted lg:hidden">
                  Ancho (&quot;)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={row.widthIn}
                  onChange={(e) =>
                    updateRow(row.id, "widthIn", parseFloat(e.target.value) || 0)
                  }
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 font-mono text-xs text-bone focus:border-timber focus:outline-none"
                />
              </div>

              {/* Length */}
              <div className="lg:col-span-2">
                <label className="mb-1 block font-mono text-[10px] uppercase text-stone-muted lg:hidden">
                  Largo (pies)
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={row.lengthFt}
                  onChange={(e) =>
                    updateRow(
                      row.id,
                      "lengthFt",
                      parseFloat(e.target.value) || 0
                    )
                  }
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 font-mono text-xs text-bone focus:border-timber focus:outline-none"
                />
              </div>

              {/* Qty */}
              <div className="lg:col-span-1">
                <label className="mb-1 block font-mono text-[10px] uppercase text-stone-muted lg:hidden">
                  Cantidad
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={row.qty}
                  onChange={(e) =>
                    updateRow(row.id, "qty", parseInt(e.target.value, 10) || 0)
                  }
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 font-mono text-xs text-bone focus:border-timber focus:outline-none"
                />
              </div>

              {/* Subtotal PT */}
              <div className="col-span-1 flex flex-col justify-center lg:col-span-2 lg:items-end">
                <span className="font-mono text-[10px] uppercase text-stone-muted lg:hidden">
                  Subtotal
                </span>
                <span className="font-mono text-sm font-bold text-timber-light">
                  {rowPT.toFixed(2)} PT
                </span>
              </div>

              {/* Remove */}
              <div className="col-span-1 flex items-center justify-end lg:col-span-1">
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  disabled={rows.length === 1}
                  aria-label="Eliminar fila"
                  className="rounded-sm border border-walnut-700 p-2 text-stone-muted transition-colors hover:border-huayruro hover:text-bone disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addRow}
        className="mt-4 inline-flex items-center gap-2 rounded-sm border border-dashed border-timber/50 bg-timber/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-timber-light transition-colors hover:bg-timber/15"
      >
        <Plus className="h-4 w-4" />
        Agregar otra medida / especie
      </button>

      {/* Client Info & Totals */}
      <div className="mt-6 grid gap-5 border-t border-walnut-800 pt-5 sm:mt-8 sm:gap-6 sm:pt-6 lg:grid-cols-12">
        <div className="grid min-w-0 gap-4 sm:grid-cols-3 lg:col-span-7">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
              Tu nombre o taller (opcional)
            </label>
            <input
              type="text"
              placeholder="Ej. Carpintería San José"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
              Tipo de cliente
            </label>
            <select
              value={clientType}
              onChange={(e) =>
                setClientType(e.target.value as typeof clientType)
              }
              className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone focus:border-timber focus:outline-none"
            >
              <option value="Carpintería / Taller">Carpintería / Taller</option>
              <option value="Cliente Particular">Cliente Particular</option>
              <option value="Obra / Contratista">Obra / Contratista</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
              Modalidad de entrega
            </label>
            <select
              value={deliveryMode}
              onChange={(e) =>
                setDeliveryMode(e.target.value as typeof deliveryMode)
              }
              className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone focus:border-timber focus:outline-none"
            >
              <option value="Recojo en tienda (Ate)">
                Recojo en tienda (Ate)
              </option>
              <option value="Envío a domicilio / taller">
                Envío a domicilio / taller
              </option>
            </select>
          </div>
        </div>

        {/* Summary & CTA */}
        <div className="flex min-w-0 flex-col justify-between gap-4 rounded-sm border border-timber/30 bg-obsidian/90 p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-end justify-between">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-stone-muted">
                Volumen estimado
              </span>
              <span className="font-mono text-3xl font-bold text-timber-light">
                {totalPT.toFixed(2)}{" "}
                <span className="text-base font-normal text-stone-warm">PT</span>
              </span>
            </div>
            <div className="text-right">
              <span className="block font-mono text-[10px] uppercase tracking-widest text-stone-muted">
                Piezas
              </span>
              <span className="font-mono text-xl font-bold text-bone">
                {totalPieces} und
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={buildWhatsAppUrl(buildSummaryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-timber px-4 py-3 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light"
            >
              <Send className="h-4 w-4" />
              Enviar lista por WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-walnut-700 bg-walnut-900 px-4 py-3 text-xs font-semibold text-stone-warm transition-colors hover:border-timber/50 hover:text-bone"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#25D366]" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copiar
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
