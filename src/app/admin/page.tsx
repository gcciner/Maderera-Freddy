"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Upload,
  Trash2,
  Image as ImageIcon,
  Layers,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  SlidersHorizontal,
  Save,
} from "lucide-react";
import { WOOD_SPECIES } from "@/data/site";
import { useMedia } from "@/components/MediaContext";
import { WoodSwatch } from "@/components/WoodSwatch";
import { NavidadCampaignBanner } from "@/components/NavidadCampaignBanner";
import { HeroSection } from "@/components/HeroSection";
import type {
  BannerConfig,
  BannerPlacement,
  GalleryCategory,
  MediaConfig,
} from "@/lib/mediaStore";

const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Stock en Tienda",
  "Madera Procesada",
  "Carpintería",
  "Techos y Pérgolas",
];

type TabKey = "hero" | "banner" | "logo" | "maderas" | "galeria";

export default function AdminPage() {
  const { media, setMedia, refreshMedia } = useMedia();
  const [activeTab, setActiveTab] = useState<TabKey>("hero");
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Live draft state for Hero and Principal Banner editors
  const [draftHero, setDraftHero] = useState<BannerConfig>(media.hero);
  const [draftBanner, setDraftBanner] = useState<BannerConfig>(media.banner);

  useEffect(() => {
    setDraftHero(media.hero);
    setDraftBanner(media.banner);
  }, [media.hero, media.banner]);

  // Gallery upload form state
  const [galleryTitle, setGalleryTitle] = useState("");
  const [galleryCategory, setGalleryCategory] =
    useState<GalleryCategory>("Stock en Tienda");
  const [gallerySpecies, setGallerySpecies] = useState("");
  const [galleryFile, setGalleryFile] = useState<File | null>(null);

  function showNotice(type: "success" | "error", text: string) {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  }

  // HERO HANDLERS
  async function handleHeroUpload(file: File | undefined) {
    if (!file) return;
    setBusyKey("hero-upload");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/media/hero", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al subir foto");
      setMedia(data.config as MediaConfig);
      showNotice(
        "success",
        "Foto de portada subida. Ajusta la mitad, desenfoque o difuminado abajo."
      );
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Error al subir la foto de portada."
      );
    } finally {
      setBusyKey(null);
    }
  }

  async function handleHeroSaveSettings() {
    setBusyKey("hero-save");
    try {
      const res = await fetch("/api/media/hero", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          placement: draftHero.placement,
          blur: draftHero.blur,
          opacity: draftHero.opacity,
          fadeStrength: draftHero.fadeStrength,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al guardar");
      setMedia(data.config as MediaConfig);
      showNotice("success", "Ajustes de portada guardados en el Inicio.");
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "No se pudieron guardar los ajustes."
      );
    } finally {
      setBusyKey(null);
    }
  }

  async function handleHeroDelete() {
    setBusyKey("hero-delete");
    try {
      const res = await fetch("/api/media/hero", { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.config) {
        setMedia(data.config as MediaConfig);
        showNotice("success", "Foto de portada eliminada.");
      }
    } finally {
      setBusyKey(null);
    }
  }

  // BANNER HANDLERS
  async function handleBannerUpload(file: File | undefined) {
    if (!file) return;
    setBusyKey("banner-upload");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/media/banner", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al subir foto");
      setMedia(data.config as MediaConfig);
      showNotice(
        "success",
        "Foto del banner subida. Ajusta la mitad, desenfoque o difuminado abajo."
      );
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Error al subir la foto del banner."
      );
    } finally {
      setBusyKey(null);
    }
  }

  async function handleBannerSaveSettings() {
    setBusyKey("banner-save");
    try {
      const res = await fetch("/api/media/banner", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          placement: draftBanner.placement,
          blur: draftBanner.blur,
          opacity: draftBanner.opacity,
          fadeStrength: draftBanner.fadeStrength,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al guardar");
      setMedia(data.config as MediaConfig);
      showNotice("success", "Ajustes del banner guardados en la página de inicio.");
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "No se pudieron guardar los ajustes."
      );
    } finally {
      setBusyKey(null);
    }
  }

  async function handleBannerDelete() {
    setBusyKey("banner-delete");
    try {
      const res = await fetch("/api/media/banner", { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.config) {
        setMedia(data.config as MediaConfig);
        showNotice("success", "Foto del banner eliminada.");
      }
    } finally {
      setBusyKey(null);
    }
  }

  // LOGO HANDLERS
  async function handleLogoUpload(file: File | undefined) {
    if (!file) return;
    setBusyKey("logo");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/media/logo", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al subir logo");
      setMedia(data.config as MediaConfig);
      showNotice("success", "Logo actualizado correctamente en todo el sitio.");
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Error al subir el logo."
      );
    } finally {
      setBusyKey(null);
    }
  }

  async function handleLogoDelete() {
    setBusyKey("logo");
    try {
      const res = await fetch("/api/media/logo", { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.config) {
        setMedia(data.config as MediaConfig);
        showNotice("success", "Logo restaurado al icono por defecto.");
      }
    } finally {
      setBusyKey(null);
    }
  }

  // WOOD SPECIES HANDLERS
  async function handleWoodUpload(speciesId: string, file: File | undefined) {
    if (!file) return;
    setBusyKey(`wood-${speciesId}`);
    try {
      const form = new FormData();
      form.append("speciesId", speciesId);
      form.append("file", file);
      const res = await fetch("/api/media/wood", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al subir imagen");
      setMedia(data.config as MediaConfig);
      showNotice("success", "Imagen de madera actualizada en el catálogo.");
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Error al subir la imagen."
      );
    } finally {
      setBusyKey(null);
    }
  }

  async function handleWoodDelete(speciesId: string) {
    setBusyKey(`wood-${speciesId}`);
    try {
      const res = await fetch(
        `/api/media/wood?speciesId=${encodeURIComponent(speciesId)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (res.ok && data.config) {
        setMedia(data.config as MediaConfig);
        showNotice("success", "Imagen eliminada. Se muestra la veta por defecto.");
      }
    } finally {
      setBusyKey(null);
    }
  }

  // GALLERY HANDLERS
  async function handleGalleryUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!galleryFile) {
      showNotice("error", "Selecciona una imagen para subir a la galería.");
      return;
    }
    if (!galleryTitle.trim()) {
      showNotice("error", "Escribe un título descriptivo para la foto.");
      return;
    }

    setBusyKey("gallery-upload");
    try {
      const form = new FormData();
      form.append("file", galleryFile);
      form.append("title", galleryTitle.trim());
      form.append("category", galleryCategory);
      if (gallerySpecies) form.append("species", gallerySpecies);

      const res = await fetch("/api/media/gallery", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al subir foto");

      setMedia(data.config as MediaConfig);
      setGalleryTitle("");
      setGallerySpecies("");
      setGalleryFile(null);
      showNotice("success", "Foto agregada a la galería pública.");
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Error al subir la foto."
      );
    } finally {
      setBusyKey(null);
    }
  }

  async function handleGalleryDelete(id: string) {
    setBusyKey(`gal-${id}`);
    try {
      const res = await fetch(
        `/api/media/gallery?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (res.ok && data.config) {
        setMedia(data.config as MediaConfig);
        showNotice("success", "Foto eliminada de la galería.");
      }
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <div>
      {/* Header */}
      <section className="border-b border-walnut-800 bg-industrial-grid py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-timber">
              Gestor de Imágenes · Maderera Freddy
            </span>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-wide text-bone sm:text-5xl">
              Banner Principal, Logo, Maderas y Galería
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-stone-warm">
              Sube y edita la foto de fondo del banner principal (posición en la
              mitad del espacio, nivel de desenfoque y difuminado), cambia tu
              logo, sube fotos reales de maderas y alimenta tu galería.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => refreshMedia()}
              className="inline-flex items-center gap-1.5 rounded-sm border border-walnut-700 bg-walnut-900 px-3.5 py-2 text-xs font-medium text-stone-warm transition-colors hover:border-timber/60 hover:text-bone"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Recargar
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-sm bg-timber px-4 py-2 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light"
            >
              Ver Inicio
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Status Notice */}
          {notice && (
            <div
              className={`mb-6 flex items-center gap-2.5 rounded-sm border px-4 py-3 text-sm ${
                notice.type === "success"
                  ? "border-[#25D366]/40 bg-[#25D366]/10 text-bone"
                  : "border-huayruro bg-huayruro/15 text-bone"
              }`}
            >
              {notice.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#25D366]" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 text-huayruro" />
              )}
              <span>{notice.text}</span>
            </div>
          )}

          {/* Section Tabs */}
          <div className="mb-8 flex flex-wrap gap-2 border-b border-walnut-800 pb-4">
            {[
              { key: "hero" as TabKey, label: "1. Portada (Hero)" },
              { key: "banner" as TabKey, label: "2. Banner Navidad" },
              { key: "logo" as TabKey, label: "3. Logo" },
              {
                key: "maderas" as TabKey,
                label: `4. Fotos de Maderas (${Object.keys(media.woodImages).length}/${WOOD_SPECIES.length})`,
              },
              {
                key: "galeria" as TabKey,
                label: `5. Galería (${media.gallery.length})`,
              },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-sm border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === tab.key
                    ? "border-timber bg-timber text-obsidian"
                    : "border-walnut-700 bg-walnut-900 text-stone-warm hover:border-timber/50 hover:text-bone"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: HERO BACKGROUND + HALF-SPACE & BLUR EDITOR */}
          {activeTab === "hero" && (
            <div className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-6 lg:col-span-5">
                  <span className="font-mono text-xs uppercase tracking-widest text-timber">
                    Foto de fondo de la Portada (Hero)
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-bone">
                    Subir imagen de portada
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-warm">
                    Cambia el fondo de la sección principal (&quot;Madera
                    procesada y lista para llevar&quot;) por una foto real de tu
                    maderera en Ate, eligiendo en qué mitad aparece y su nivel de
                    desenfoque y difuminado.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-timber px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light">
                      <Upload className="h-4 w-4" />
                      {busyKey === "hero-upload"
                        ? "Subiendo..."
                        : draftHero.imageUrl
                          ? "Cambiar foto"
                          : "Subir foto"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        disabled={busyKey === "hero-upload"}
                        onChange={(e) => {
                          handleHeroUpload(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                    </label>

                    {draftHero.imageUrl && (
                      <button
                        type="button"
                        onClick={handleHeroDelete}
                        disabled={busyKey === "hero-delete"}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-walnut-700 bg-walnut-900 px-3.5 py-2.5 text-xs font-semibold text-stone-warm transition-colors hover:border-huayruro hover:text-bone"
                      >
                        <Trash2 className="h-4 w-4" />
                        Quitar foto
                      </button>
                    )}
                  </div>
                </div>

                <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-6 lg:col-span-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="h-4 w-4 text-timber" />
                      <span className="font-mono text-xs uppercase tracking-widest text-timber">
                        Posición, Desenfoque y Difuminado
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleHeroSaveSettings}
                      disabled={busyKey === "hero-save"}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-timber px-4 py-2 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light disabled:opacity-50"
                    >
                      <Save className="h-3.5 w-3.5" />
                      {busyKey === "hero-save"
                        ? "Guardando..."
                        : "Guardar ajustes"}
                    </button>
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                      Ubicación de la foto en la portada
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { value: "left", label: "Mitad Izquierda" },
                          { value: "right", label: "Mitad Derecha" },
                          { value: "full", label: "Fondo Completo" },
                        ] as { value: BannerPlacement; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setDraftHero((prev) => ({
                              ...prev,
                              placement: opt.value,
                            }))
                          }
                          className={`rounded-sm border px-3 py-2 text-xs font-semibold transition-colors ${
                            draftHero.placement === opt.value
                              ? "border-timber bg-timber text-obsidian"
                              : "border-walnut-700 bg-obsidian text-stone-warm hover:border-timber/50 hover:text-bone"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    <div>
                      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-stone-warm">Desenfoque (Blur)</span>
                        <span className="text-timber-light">
                          {draftHero.blur}px
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={20}
                        step={1}
                        value={draftHero.blur}
                        onChange={(e) =>
                          setDraftHero((prev) => ({
                            ...prev,
                            blur: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#d48a3b]"
                      />
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-stone-warm">Difuminado borde</span>
                        <span className="text-timber-light">
                          {draftHero.fadeStrength}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={draftHero.fadeStrength}
                        onChange={(e) =>
                          setDraftHero((prev) => ({
                            ...prev,
                            fadeStrength: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#d48a3b]"
                      />
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-stone-warm">Opacidad foto</span>
                        <span className="text-timber-light">
                          {draftHero.opacity}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={100}
                        step={5}
                        value={draftHero.opacity}
                        onChange={(e) =>
                          setDraftHero((prev) => ({
                            ...prev,
                            opacity: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#d48a3b]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-timber">
                    Vista previa en vivo de la Portada (Hero)
                  </span>
                  <span className="font-mono text-[11px] text-stone-muted">
                    Haz clic en &quot;Guardar ajustes&quot; para aplicarlos en el
                    Inicio
                  </span>
                </div>
                <HeroSection overrideHero={draftHero} previewMode />
              </div>
            </div>
          )}

          {/* TAB 2: PRINCIPAL BANNER BACKGROUND + HALF-SPACE & BLUR EDITOR */}
          {activeTab === "banner" && (
            <div className="space-y-8">
              {/* Controls */}
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Upload Photo */}
                <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-6 lg:col-span-5">
                  <span className="font-mono text-xs uppercase tracking-widest text-timber">
                    Foto de fondo del Banner Principal
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-bone">
                    Subir imagen del banner
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-warm">
                    Sube una foto de tu tienda, madera cepillada o campaña de
                    Navidad. Luego ajusta a la derecha en qué mitad aparece y el
                    nivel de desenfoque y difuminado.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-timber px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light">
                      <Upload className="h-4 w-4" />
                      {busyKey === "banner-upload"
                        ? "Subiendo..."
                        : draftBanner.imageUrl
                          ? "Cambiar foto"
                          : "Subir foto"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        disabled={busyKey === "banner-upload"}
                        onChange={(e) => {
                          handleBannerUpload(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                    </label>

                    {draftBanner.imageUrl && (
                      <button
                        type="button"
                        onClick={handleBannerDelete}
                        disabled={busyKey === "banner-delete"}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-walnut-700 bg-walnut-900 px-3.5 py-2.5 text-xs font-semibold text-stone-warm transition-colors hover:border-huayruro hover:text-bone"
                      >
                        <Trash2 className="h-4 w-4" />
                        Quitar foto
                      </button>
                    )}
                  </div>
                </div>

                {/* Placement & Blur / Difumination Sliders */}
                <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-6 lg:col-span-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="h-4 w-4 text-timber" />
                      <span className="font-mono text-xs uppercase tracking-widest text-timber">
                        Posición, Desenfoque y Difuminado
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleBannerSaveSettings}
                      disabled={busyKey === "banner-save"}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-timber px-4 py-2 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light disabled:opacity-50"
                    >
                      <Save className="h-3.5 w-3.5" />
                      {busyKey === "banner-save"
                        ? "Guardando..."
                        : "Guardar ajustes"}
                    </button>
                  </div>

                  {/* Placement selector */}
                  <div className="mt-5">
                    <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                      Ubicación de la foto en el banner
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { value: "left", label: "Mitad Izquierda" },
                          { value: "right", label: "Mitad Derecha" },
                          { value: "full", label: "Fondo Completo" },
                        ] as { value: BannerPlacement; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setDraftBanner((prev) => ({
                              ...prev,
                              placement: opt.value,
                            }))
                          }
                          className={`rounded-sm border px-3 py-2 text-xs font-semibold transition-colors ${
                            draftBanner.placement === opt.value
                              ? "border-timber bg-timber text-obsidian"
                              : "border-walnut-700 bg-obsidian text-stone-warm hover:border-timber/50 hover:text-bone"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sliders */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    <div>
                      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-stone-warm">Desenfoque (Blur)</span>
                        <span className="text-timber-light">
                          {draftBanner.blur}px
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={20}
                        step={1}
                        value={draftBanner.blur}
                        onChange={(e) =>
                          setDraftBanner((prev) => ({
                            ...prev,
                            blur: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#d48a3b]"
                      />
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-stone-warm">Difuminado borde</span>
                        <span className="text-timber-light">
                          {draftBanner.fadeStrength}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={draftBanner.fadeStrength}
                        onChange={(e) =>
                          setDraftBanner((prev) => ({
                            ...prev,
                            fadeStrength: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#d48a3b]"
                      />
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-stone-warm">Opacidad foto</span>
                        <span className="text-timber-light">
                          {draftBanner.opacity}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={100}
                        step={5}
                        value={draftBanner.opacity}
                        onChange={(e) =>
                          setDraftBanner((prev) => ({
                            ...prev,
                            opacity: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#d48a3b]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Preview */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-timber">
                    Vista previa en vivo del Banner Principal
                  </span>
                  <span className="font-mono text-[11px] text-stone-muted">
                    Recuerda hacer clic en &quot;Guardar ajustes&quot; para
                    aplicarlos en el Inicio
                  </span>
                </div>
                <NavidadCampaignBanner
                  overrideBanner={draftBanner}
                  previewMode
                />
              </div>
            </div>
          )}

          {/* TAB 2: LOGO */}
          {activeTab === "logo" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-6 sm:p-8 lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-widest text-timber">
                  Vista previa actual
                </span>
                <div className="mt-5 flex items-center gap-4 rounded-sm border border-walnut-800 bg-obsidian p-6">
                  {media.logoUrl ? (
                    <div className="flex h-20 shrink-0 items-center">
                      <img
                        src={media.logoUrl}
                        alt="Logo Maderera Freddy"
                        className="h-full w-auto max-w-[240px] object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm border border-timber/40 bg-walnut-900">
                      <Layers className="h-7 w-7 text-timber" />
                    </div>
                  )}
                  <div>
                    <p className="font-display text-2xl font-bold uppercase tracking-wider text-bone">
                      Maderera <span className="text-timber">Freddy</span>
                    </p>
                    <p className="font-mono text-xs text-stone-muted">
                      {media.logoUrl
                        ? "Logo personalizado activo en barra y pie de página"
                        : "Usando icono geométrico por defecto"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-sm border border-walnut-800 bg-walnut-950 p-6 sm:p-8 lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-widest text-timber">
                  Subir nuevo logotipo
                </span>
                <p className="mt-2 text-sm text-stone-warm">
                  Recomendado: imagen cuadrada o PNG/SVG con fondo transparente
                  para que luzca perfecto en Modo Oscuro y Modo Claro.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-timber px-5 py-3 text-xs font-bold uppercase tracking-widest text-obsidian transition-colors hover:bg-timber-light">
                    <Upload className="h-4 w-4" />
                    {busyKey === "logo" ? "Subiendo..." : "Seleccionar Logo"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      className="hidden"
                      disabled={busyKey === "logo"}
                      onChange={(e) => {
                        handleLogoUpload(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>

                  {media.logoUrl && (
                    <button
                      type="button"
                      onClick={handleLogoDelete}
                      disabled={busyKey === "logo"}
                      className="inline-flex items-center gap-2 rounded-sm border border-walnut-700 bg-walnut-900 px-4 py-3 text-xs font-semibold text-stone-warm transition-colors hover:border-huayruro hover:text-bone"
                    >
                      <Trash2 className="h-4 w-4" />
                      Restaurar por defecto
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WOOD SPECIES IMAGES */}
          {activeTab === "maderas" && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WOOD_SPECIES.map((wood) => {
                const uploadedUrl = media.woodImages[wood.id];
                const isBusy = busyKey === `wood-${wood.id}`;
                return (
                  <div
                    key={wood.id}
                    className="flex flex-col justify-between rounded-sm border border-walnut-800 bg-walnut-950 p-4"
                  >
                    <div>
                      <WoodSwatch
                        toneHex={wood.toneHex}
                        grainHex={wood.grainHex}
                        name={wood.name}
                        hardness={wood.hardness}
                        imageUrl={uploadedUrl}
                      />
                      <p className="mt-2.5 font-mono text-[11px] text-stone-muted">
                        {uploadedUrl
                          ? "Foto personalizada activa"
                          : "Usando textura de veta por defecto"}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-timber px-3 py-2 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-timber-light">
                        <Upload className="h-3.5 w-3.5" />
                        {isBusy
                          ? "Subiendo..."
                          : uploadedUrl
                            ? "Cambiar"
                            : "Subir foto"}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          className="hidden"
                          disabled={isBusy}
                          onChange={(e) => {
                            handleWoodUpload(wood.id, e.target.files?.[0]);
                            e.target.value = "";
                          }}
                        />
                      </label>

                      {uploadedUrl && (
                        <button
                          type="button"
                          onClick={() => handleWoodDelete(wood.id)}
                          disabled={isBusy}
                          aria-label={`Eliminar foto de ${wood.name}`}
                          className="rounded-sm border border-walnut-700 bg-walnut-900 p-2 text-stone-warm transition-colors hover:border-huayruro hover:text-bone"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 4: GALLERY */}
          {activeTab === "galeria" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleGalleryUpload}
                className="space-y-4 rounded-sm border border-walnut-800 bg-walnut-950 p-6 lg:col-span-4"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-timber">
                    Nueva foto
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-bone">
                    Subir a la Galería
                  </h2>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                    Archivo de imagen
                  </label>
                  <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-timber/50 bg-obsidian px-4 py-6 text-center transition-colors hover:bg-walnut-900">
                    <ImageIcon className="h-6 w-6 text-timber" />
                    <span className="text-xs font-medium text-bone">
                      {galleryFile
                        ? galleryFile.name
                        : "Haz clic para elegir una foto (JPG, PNG, WEBP)"}
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(e) =>
                        setGalleryFile(e.target.files?.[0] || null)
                      }
                    />
                  </label>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                    Título de la foto
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Lote de Cachimbo cepillado listo en Ate"
                    value={galleryTitle}
                    onChange={(e) => setGalleryTitle(e.target.value)}
                    className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone placeholder:text-stone-muted focus:border-timber focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                    Categoría
                  </label>
                  <select
                    value={galleryCategory}
                    onChange={(e) =>
                      setGalleryCategory(e.target.value as GalleryCategory)
                    }
                    className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone focus:border-timber focus:outline-none"
                  >
                    {GALLERY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                    Especie (opcional)
                  </label>
                  <select
                    value={gallerySpecies}
                    onChange={(e) => setGallerySpecies(e.target.value)}
                    className="w-full rounded-sm border border-walnut-700 bg-obsidian px-3 py-2.5 text-xs text-bone focus:border-timber focus:outline-none"
                  >
                    <option value="">Sin especificar</option>
                    {WOOD_SPECIES.map((w) => (
                      <option key={w.id} value={w.name}>
                        {w.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={busyKey === "gallery-upload"}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-timber px-4 py-3 text-xs font-bold uppercase tracking-widest text-obsidian transition-colors hover:bg-timber-light disabled:opacity-50"
                >
                  <Upload className="h-4 w-4" />
                  {busyKey === "gallery-upload"
                    ? "Subiendo foto..."
                    : "Publicar en Galería"}
                </button>
              </form>

              <div className="lg:col-span-8">
                {media.gallery.length === 0 ? (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-sm border border-dashed border-walnut-700 bg-walnut-950/60 p-8 text-center">
                    <ImageIcon className="h-10 w-10 text-stone-muted" />
                    <p className="mt-3 font-display text-2xl font-bold uppercase text-bone">
                      Aún no hay fotos en la galería
                    </p>
                    <p className="mt-1 max-w-md text-xs text-stone-warm">
                      Usa el formulario de la izquierda para subir fotos de tu
                      tienda en Ate, lotes de Cachimbo y Huayruro procesado o
                      trabajos entregados.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {media.gallery.map((item) => (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-sm border border-walnut-800 bg-walnut-950"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleGalleryDelete(item.id)}
                            disabled={busyKey === `gal-${item.id}`}
                            aria-label="Eliminar foto"
                            className="absolute right-2.5 top-2.5 rounded-sm bg-[#0e0b09]/80 p-2 text-[#f5efe6] backdrop-blur-sm transition-colors hover:bg-huayruro"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-timber">
                              {item.category}
                            </span>
                            {item.species && (
                              <span className="rounded-sm border border-walnut-700 bg-walnut-900 px-2 py-0.5 font-mono text-[10px] text-stone-warm">
                                {item.species}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 font-display text-lg font-bold uppercase tracking-wide text-bone">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
