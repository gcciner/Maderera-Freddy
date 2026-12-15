"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type {
  BannerConfig,
  BusinessHours,
  MediaConfig,
  PromotionalCampaign,
} from "@/lib/mediaStore";
import { SITE, WOOD_SPECIES, type WoodSpecies } from "@/data/site";
import staticMediaJson from "../../data/media.json";

interface MediaContextValue {
  media: MediaConfig;
  loading: boolean;
  refreshMedia: () => Promise<void>;
  setMedia: (next: MediaConfig) => void;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const FALLBACK_CAMPAIGNS: PromotionalCampaign[] = [
  {
    id: "camp-fin-de-ano",
    badge: "Campaña de Fin de Año · Ate, Lima",
    title: "Cierra el año con precios especiales y reclama tu regalo",
    description:
      "Precios especiales en Cachimbo, Huayruro, Tornillo y otras especies secadas al horno. Stock listo en Ate para cierres de obra, talleres y remodelaciones.",
    perks: [
      "Precios especiales por fin de año y compras por volumen",
      "Reclama tu regalo por tu compra en tienda o WhatsApp",
      "Gran variedad y stock secado al horno listo en Ate",
    ],
    ctaLabel: "Reclamar Promo y Regalo",
    ctaNote: "Hasta agotar stock",
    whatsappMessage:
      "Hola Maderera Freddy, quiero aprovechar la campaña de fin de año con precios especiales y reclamar mi regalo.",
    active: true,
    createdAt: "2026-12-01T00:00:00.000Z",
  },
];

const FALLBACK_HOURS: BusinessHours = {
  weekdays: SITE.hours.weekdays,
  saturday: SITE.hours.saturday,
};

function withBasePath(url: string | null | undefined): string | null {
  if (!url) return null;
  if (BASE_PATH && url.startsWith("/") && !url.startsWith(`${BASE_PATH}/`)) {
    return `${BASE_PATH}${url}`;
  }
  return url;
}

function normalizeBanner(
  raw: Partial<BannerConfig> | undefined,
  fallback: BannerConfig
): BannerConfig {
  const b = raw ?? {};
  return {
    imageUrl: withBasePath(typeof b.imageUrl === "string" ? b.imageUrl : null),
    placement:
      b.placement === "left" || b.placement === "right" || b.placement === "full"
        ? b.placement
        : fallback.placement,
    blur: typeof b.blur === "number" ? b.blur : fallback.blur,
    opacity: typeof b.opacity === "number" ? b.opacity : fallback.opacity,
    fadeStrength:
      typeof b.fadeStrength === "number"
        ? b.fadeStrength
        : fallback.fadeStrength,
  };
}

function normalizeMedia(raw: Partial<MediaConfig>): MediaConfig {
  const woodImages: Record<string, string> = {};
  if (raw.woodImages && typeof raw.woodImages === "object") {
    for (const [k, v] of Object.entries(raw.woodImages)) {
      const resolved = withBasePath(v);
      if (resolved) woodImages[k] = resolved;
    }
  }

  const campaigns: PromotionalCampaign[] = Array.isArray(raw.campaigns)
    ? raw.campaigns
    : FALLBACK_CAMPAIGNS;

  const hours: BusinessHours =
    raw.hours && typeof raw.hours === "object"
      ? {
          weekdays: raw.hours.weekdays || FALLBACK_HOURS.weekdays,
          saturday: raw.hours.saturday || FALLBACK_HOURS.saturday,
          ...(raw.hours.sunday ? { sunday: raw.hours.sunday } : {}),
        }
      : FALLBACK_HOURS;

  const species: WoodSpecies[] =
    Array.isArray(raw.species) && raw.species.length > 0
      ? raw.species
      : WOOD_SPECIES;

  return {
    logoUrl: withBasePath(typeof raw.logoUrl === "string" ? raw.logoUrl : null),
    woodImages,
    gallery: Array.isArray(raw.gallery)
      ? raw.gallery.map((item) => ({
          ...item,
          imageUrl: withBasePath(item.imageUrl) || item.imageUrl,
        }))
      : [],
    banner: normalizeBanner(raw.banner, {
      imageUrl: null,
      placement: "right",
      blur: 2,
      opacity: 75,
      fadeStrength: 65,
    }),
    hero: normalizeBanner(raw.hero, {
      imageUrl: null,
      placement: "right",
      blur: 2,
      opacity: 55,
      fadeStrength: 70,
    }),
    campaigns,
    hours,
    species,
  };
}

const INITIAL_MEDIA: MediaConfig = normalizeMedia(
  staticMediaJson as Partial<MediaConfig>
);

const MediaContext = createContext<MediaContextValue>({
  media: INITIAL_MEDIA,
  loading: false,
  refreshMedia: async () => {},
  setMedia: () => {},
});

export function MediaProvider({ children }: { children: React.ReactNode }) {
  const [media, setMediaState] = useState<MediaConfig>(INITIAL_MEDIA);
  const [loading, setLoading] = useState(false);

  const setMedia = useCallback((next: MediaConfig) => {
    setMediaState(normalizeMedia(next));
  }, []);

  const refreshMedia = useCallback(async () => {
    // Skip API fetch on static GitHub Pages build
    if (BASE_PATH) return;
    setLoading(true);
    try {
      const res = await fetch("/api/media", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as MediaConfig;
        setMediaState(normalizeMedia(data));
      }
    } catch {
      // Keep bundled media.json fallback
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMedia();
  }, [refreshMedia]);

  return (
    <MediaContext.Provider value={{ media, loading, refreshMedia, setMedia }}>
      {children}
    </MediaContext.Provider>
  );
}

export function useMedia() {
  return useContext(MediaContext);
}
