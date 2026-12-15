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
  FileText,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import { useMedia } from "./MediaContext";

interface CutRow {
  id: string;
  species: string;
  thicknessIn: string;
  widthIn: string;
  lengthFt: string;
  qty: string;
}

function calcBoardFeet(row: CutRow): number {
  const t = parseFloat(row.thicknessIn);
  const w = parseFloat(row.widthIn);
  const l = parseFloat(row.lengthFt);
  const q = parseInt(row.qty, 10);
  if (!Number.isFinite(t) || !Number.isFinite(w) || !Number.isFinite(l) || !Number.isFinite(q)) {
    return 0;
  }
  const raw = ((t * w * l) / 12) * q;
  return Number.isFinite(raw) && raw > 0 ? raw : 0;
}

const PRESETS: { label: string; rows: Omit<CutRow, "id">[] }[] = [
  {
    label: "Ejemplo: Mueble (Cachimbo)",
    rows: [
      {
        species: "Cachimbo",
        thicknessIn: "1",
        widthIn: "8",
        lengthFt: "8",
        qty: "6",
      },
      {
        species: "Cachimbo",
        thicknessIn: "2",
        widthIn: "2",
        lengthFt: "8",
        qty: "8",
      },
    ],
  },
  {
    label: "Ejemplo: Pérgola (Huayruro)",
    rows: [
      {
        species: "Huayruro",
        thicknessIn: "4",
        widthIn: "4",
        lengthFt: "10",
        qty: "4",
      },
      {
        species: "Huayruro",
        thicknessIn: "2",
        widthIn: "6",
        lengthFt: "12",
        qty: "6",
      },
      {
        species: "Huayruro",
        thicknessIn: "1",
        widthIn: "3",
        lengthFt: "10",
        qty: "20",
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
  const { media } = useMedia();
  const speciesList = media.species;

  const matchedInitialSpecies =
    initialSpecies && speciesList.some((w) => w.name === initialSpecies)
      ? initialSpecies
      : "";

  // Start empty with a single blank row (no pre-filled values)
  const [rows, setRows] = useState<CutRow[]>([
    {
      id: "row-1",
      species: matchedInitialSpecies,
      thicknessIn: "",
      widthIn: "",
      lengthFt: "",
      qty: "",
    },
  ]);

  // Quote Form fields — all start strictly empty
  const [dni, setDni] = useState("");
  const [ruc, setRuc] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cityDistrict, setCityDistrict] = useState("");
  const [deliveryType, setDeliveryType] = useState("");
  const [notes, setNotes] = useState("");

  // Optional billing / Purchase Order (OC) details
  const [showBillingPO, setShowBillingPO] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [fiscalAddress, setFiscalAddress] = useState("");
  const [purchaseOrderNumber, setPurchaseOrderNumber] = useState("");

  const [copied, setCopied] = useState(false);

  const totalPT = rows.reduce((acc, r) => acc + calcBoardFeet(r), 0);
  const totalPieces = rows.reduce(
    (acc, r) => acc + (parseInt(r.qty, 10) || 0),
    0
  );

  function addRow() {
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}`,
        species: "",
        thicknessIn: "",
        widthIn: "",
        lengthFt: "",
        qty: "",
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
    const filledRows = rows.filter(
      (r) =>
        r.species ||
        r.thicknessIn ||
        r.widthIn ||
        r.lengthFt ||
        r.qty
    );

    const lines: string[] = [
      "Hola *Maderera Freddy*, solicito la siguiente cotización:",
      "",
      "*Datos del solicitante:*",
      ...(fullName.trim() ? [`• Nombre completo: ${fullName.trim()}`] : []),
      ...(dni.trim() ? [`• DNI: ${dni.trim()}`] : []),
      ...(company.trim() ? [`• Empresa: ${company.trim()}`] : []),
      ...(phone.trim() ? [`• Teléfono: ${phone.trim()}`] : []),
      ...(email.trim() ? [`• Correo: ${email.trim()}`] : []),
      ...(cityDistrict.trim()
        ? [`• Ciudad o distrito: ${cityDistrict.trim()}`]
        : []),
      ...(deliveryType ? [`• Tipo de entrega: ${deliveryType}`] : []),
    ];

    const hasBillingInfo =
      ruc.trim() ||
      businessName.trim() ||
      fiscalAddress.trim() ||
      purchaseOrderNumber.trim();

    if (hasBillingInfo) {
      lines.push("", "*Datos de facturación / Orden de Compra (opcional):*");
      if (ruc.trim()) lines.push(`• RUC: ${ruc.trim()}`);
      if (businessName.trim())
        lines.push(`• Razón social: ${businessName.trim()}`);
      if (fiscalAddress.trim())
        lines.push(`• Dirección fiscal: ${fiscalAddress.trim()}`);
      if (purchaseOrderNumber.trim())
        lines.push(`• N.° Orden de Compra (OC): ${purchaseOrderNumber.trim()}`);
    }

    if (filledRows.length > 0) {
      lines.push("", "*Lista de corte / piezas:*");
      filledRows.forEach((r, idx) => {
        const pt = calcBoardFeet(r).toFixed(2);
        const sp = r.species || "Especie por definir";
        const q = r.qty || "0";
        const t = r.thicknessIn || "-";
        const w = r.widthIn || "-";
        const l = r.lengthFt || "-";
        lines.push(
          `${idx + 1}. ${q} und · ${sp}: ${t}" × ${w}" × ${l}' = ${pt} PT`
        );
      });
      lines.push(
        "",
        `*Total piezas:* ${totalPieces} unidades`,
        `*Total estimado:* ${totalPT.toFixed(2)} pies tablares (PT)`
      );
    }

    if (notes.trim()) {
      lines.push("", `*Observaciones:* ${notes.trim()}`);
    }

    return lines.join("\n");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const url = buildWhatsAppUrl(buildSummaryText());
    window.open(url, "_blank", "noopener,noreferrer");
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
    <form
      onSubmit={handleSubmit}
      className="min-w-0 rounded-sm border border-walnut-700/80 bg-walnut-950/95 p-4 shadow-xl shadow-black/15 sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-walnut-800 pb-5 sm:pb-6 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-timber sm:text-xs sm:tracking-[0.2em]">
            <Calculator className="h-4 w-4 shrink-0" />
            Cotizador y Calculadora de Pies Tablares (PT)
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-bone sm:text-3xl">
            Arma tu lista de corte y solicita tu cotización
          </h3>
          <p className="mt-1 text-xs text-stone-warm sm:text-sm">
            Fórmula estándar:{" "}
            <span className="font-mono text-timber-light">
              (Espesor&quot; × Ancho&quot; × Largo&apos;) ÷ 12
            </span>
            . Completa tus datos y envía tu pedido directo por WhatsApp.
          </p>
        </div>

        {/* Quick presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-stone-muted">
            <Sparkles className="h-3 w-3 text-timber" />
            Cargar ejemplo:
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

      {/* Cut List Rows */}
      <div className="mt-6 space-y-3">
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
                  <option value="">Elegir especie...</option>
                  {speciesList.map((w) => (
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
                  placeholder='Ej. 1"'
                  value={row.thicknessIn}
                  onChange={(e) =>
                    updateRow(row.id, "thicknessIn", e.target.value)
                  }
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 font-mono text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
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
                  placeholder='Ej. 6"'
                  value={row.widthIn}
                  onChange={(e) => updateRow(row.id, "widthIn", e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 font-mono text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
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
                  placeholder="Ej. 8'"
                  value={row.lengthFt}
                  onChange={(e) =>
                    updateRow(row.id, "lengthFt", e.target.value)
                  }
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 font-mono text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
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
                  placeholder="Ej. 10"
                  value={row.qty}
                  onChange={(e) => updateRow(row.id, "qty", e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-2.5 py-2 font-mono text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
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

      {/* Client Details + Billing/PO + Totals */}
      <div className="mt-8 border-t border-walnut-800 pt-6">
        <div className="mb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-timber">
            Datos para tu cotización
          </span>
          <p className="mt-1 text-xs text-stone-warm">
            Completa tus datos de contacto. El <strong className="text-bone">RUC</strong> y los datos de facturación / Orden de Compra son{" "}
            <strong className="text-bone">opcionales</strong> (solo si necesitas factura).
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  DNI *
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  placeholder="Ingresa tu número de DNI"
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  RUC <span className="text-timber-light">(opcional, solo si requiere factura)</span>
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Opcional: 11 dígitos"
                  value={ruc}
                  onChange={(e) => setRuc(e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Carlos Mendoza Quispe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Empresa <span className="text-stone-muted">(opcional)</span>
                </label>
                <input
                  type="text"
                  placeholder="Nombre de tu taller o empresa"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ej. 999 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Correo *
                </label>
                <input
                  type="email"
                  required
                  placeholder="correo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Ciudad o distrito *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Ate, Lima"
                  value={cityDistrict}
                  onChange={(e) => setCityDistrict(e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Tipo de entrega *
                </label>
                <select
                  required
                  value={deliveryType}
                  onChange={(e) => setDeliveryType(e.target.value)}
                  className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone focus:border-timber focus:outline-none"
                >
                  <option value="">Selecciona tipo de entrega...</option>
                  <option value="Recojo en tienda (Ate)">
                    Recojo en tienda (Ate)
                  </option>
                  <option value="Envío a domicilio / taller / obra">
                    Envío a domicilio / taller / obra
                  </option>
                </select>
              </div>
            </div>

            {/* Optional Billing & Purchase Order (PO / OC) Details */}
            <div className="rounded-sm border border-walnut-800 bg-walnut-900/50">
              <button
                type="button"
                onClick={() => setShowBillingPO((v) => !v)}
                className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold text-stone-warm transition-colors hover:text-bone"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="h-4 w-4 text-timber" />
                  Datos adicionales de facturación / Orden de Compra (opcional)
                </span>
                {showBillingPO ? (
                  <ChevronUp className="h-4 w-4 text-timber" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-stone-muted" />
                )}
              </button>

              {showBillingPO && (
                <div className="grid gap-3 border-t border-walnut-800 p-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                      Razón social (opcional)
                    </label>
                    <input
                      type="text"
                      placeholder="Razón social para factura"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                      Dirección fiscal (opcional)
                    </label>
                    <input
                      type="text"
                      placeholder="Dirección de facturación"
                      value={fiscalAddress}
                      onChange={(e) => setFiscalAddress(e.target.value)}
                      className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                      N.° Orden de Compra / OC (opcional)
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. OC-2026-0045"
                      value={purchaseOrderNumber}
                      onChange={(e) => setPurchaseOrderNumber(e.target.value)}
                      className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                Observaciones <span className="text-stone-muted">(opcional)</span>
              </label>
              <textarea
                rows={3}
                placeholder="Indica acabados, cepillado, medidas especiales, horario de entrega u otra referencia..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
              />
            </div>
          </div>

          {/* Summary & CTA */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-sm border border-timber/30 bg-obsidian/90 p-5 lg:col-span-4">
            <div className="space-y-4">
              <div className="flex items-end justify-between border-b border-walnut-800 pb-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-stone-muted">
                    Volumen estimado
                  </span>
                  <span className="font-mono text-3xl font-bold text-timber-light">
                    {totalPT.toFixed(2)}{" "}
                    <span className="text-base font-normal text-stone-warm">
                      PT
                    </span>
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

              <p className="text-xs leading-relaxed text-stone-warm">
                Al enviar, se abrirá WhatsApp con tu solicitud completa para
                confirmar stock y precio al instante.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-timber px-4 py-3 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light"
              >
                <Send className="h-4 w-4" />
                Enviar cotización por WhatsApp
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-walnut-700 bg-walnut-900 px-4 py-2.5 text-xs font-semibold text-stone-warm transition-colors hover:border-timber/50 hover:text-bone"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#25D366]" />
                    Resumen copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copiar resumen
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
