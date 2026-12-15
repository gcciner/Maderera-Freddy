import { promises as fs } from "fs";
import path from "path";
import sharp from "sharp";
import { SITE, WOOD_SPECIES, type WoodSpecies } from "@/data/site";

export type GalleryCategory =
  | "Stock en Tienda"
  | "Madera Procesada"
  | "Carpintería"
  | "Techos y Pérgolas";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  species?: string;
  imageUrl: string;
  createdAt: string;
}

export type BannerPlacement = "right" | "left" | "full";

export interface BannerConfig {
  imageUrl: string | null;
  placement: BannerPlacement;
  blur: number; // 0 to 20 px
  opacity: number; // 15 to 100 %
  fadeStrength: number; // 0 to 100 %
}

export interface PromotionalCampaign {
  id: string;
  badge: string;
  title: string;
  description: string;
  perks: string[];
  ctaLabel: string;
  ctaNote: string;
  whatsappMessage: string;
  active: boolean;
  createdAt: string;
}

export interface BusinessHours {
  weekdays: string;
  saturday: string;
  sunday?: string;
}

export interface MediaConfig {
  logoUrl: string | null;
  woodImages: Record<string, string>;
  gallery: GalleryItem[];
  banner: BannerConfig;
  hero: BannerConfig;
  campaigns: PromotionalCampaign[];
  hours: BusinessHours;
  species: WoodSpecies[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "media.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/svg+xml",
]);

const MAX_BYTES = 10 * 1024 * 1024; // 10MB input limit before WebP compression

export const DEFAULT_BANNER: BannerConfig = {
  imageUrl: null,
  placement: "right",
  blur: 2,
  opacity: 75,
  fadeStrength: 65,
};

export const DEFAULT_HERO: BannerConfig = {
  imageUrl: null,
  placement: "right",
  blur: 2,
  opacity: 55,
  fadeStrength: 70,
};

export const DEFAULT_CAMPAIGNS: PromotionalCampaign[] = [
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

export const DEFAULT_HOURS: BusinessHours = {
  weekdays: SITE.hours.weekdays,
  saturday: SITE.hours.saturday,
};

const DEFAULT_MEDIA: MediaConfig = {
  logoUrl: null,
  woodImages: {},
  gallery: [],
  banner: { ...DEFAULT_BANNER },
  hero: { ...DEFAULT_HERO },
  campaigns: DEFAULT_CAMPAIGNS.map((c) => ({ ...c, perks: [...c.perks] })),
  hours: { ...DEFAULT_HOURS },
  species: WOOD_SPECIES.map((s) => ({
    ...s,
    idealFor: [...s.idealFor],
    availableFormats: [...s.availableFormats],
  })),
};

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

function normalizeBannerConfig(
  raw: Partial<BannerConfig> | undefined,
  fallback: BannerConfig
): BannerConfig {
  const b = raw ?? {};
  return {
    imageUrl: typeof b.imageUrl === "string" ? b.imageUrl : null,
    placement:
      b.placement === "left" || b.placement === "right" || b.placement === "full"
        ? b.placement
        : fallback.placement,
    blur:
      typeof b.blur === "number"
        ? Math.min(20, Math.max(0, b.blur))
        : fallback.blur,
    opacity:
      typeof b.opacity === "number"
        ? Math.min(100, Math.max(15, b.opacity))
        : fallback.opacity,
    fadeStrength:
      typeof b.fadeStrength === "number"
        ? Math.min(100, Math.max(0, b.fadeStrength))
        : fallback.fadeStrength,
  };
}

function normalizeCampaigns(
  raw: unknown
): PromotionalCampaign[] {
  if (!Array.isArray(raw)) {
    return DEFAULT_CAMPAIGNS.map((c) => ({ ...c, perks: [...c.perks] }));
  }
  return raw
    .filter((item): item is Partial<PromotionalCampaign> => Boolean(item && typeof item === "object"))
    .map((c, idx) => ({
      id: typeof c.id === "string" && c.id.trim() ? c.id.trim() : `camp-${idx + 1}`,
      badge: typeof c.badge === "string" ? c.badge : "Campaña Promocional",
      title: typeof c.title === "string" ? c.title : "",
      description: typeof c.description === "string" ? c.description : "",
      perks: Array.isArray(c.perks)
        ? c.perks.filter((p): p is string => typeof p === "string" && p.trim().length > 0)
        : [],
      ctaLabel: typeof c.ctaLabel === "string" && c.ctaLabel.trim() ? c.ctaLabel : "Cotizar Promo",
      ctaNote: typeof c.ctaNote === "string" ? c.ctaNote : "Hasta agotar stock",
      whatsappMessage:
        typeof c.whatsappMessage === "string" && c.whatsappMessage.trim()
          ? c.whatsappMessage
          : "Hola Maderera Freddy, quisiera consultar por la campaña promocional vigente.",
      active: Boolean(c.active),
      createdAt:
        typeof c.createdAt === "string" ? c.createdAt : new Date().toISOString(),
    }));
}

function normalizeHours(raw: unknown): BusinessHours {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_HOURS };
  }
  const h = raw as Partial<BusinessHours>;
  return {
    weekdays:
      typeof h.weekdays === "string" && h.weekdays.trim()
        ? h.weekdays.trim()
        : DEFAULT_HOURS.weekdays,
    saturday:
      typeof h.saturday === "string" && h.saturday.trim()
        ? h.saturday.trim()
        : DEFAULT_HOURS.saturday,
    ...(typeof h.sunday === "string" && h.sunday.trim()
      ? { sunday: h.sunday.trim() }
      : {}),
  };
}

function normalizeSpecies(raw: unknown): WoodSpecies[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    return WOOD_SPECIES.map((s) => ({
      ...s,
      idealFor: [...s.idealFor],
      availableFormats: [...s.availableFormats],
    }));
  }

  const validCategories = new Set<WoodSpecies["category"]>([
    "Carpintería y Muebles",
    "Estructuras y Techos",
    "Alta Resistencia",
  ]);
  const validHardness = new Set<WoodSpecies["hardness"]>([
    "Media",
    "Media-Alta",
    "Alta",
    "Muy Alta",
  ]);
  const validStock = new Set<WoodSpecies["stockStatus"]>([
    "Stock Permanente",
    "Stock Disponible",
    "A Pedido / Lote",
  ]);

  return raw
    .filter((item): item is Partial<WoodSpecies> => Boolean(item && typeof item === "object"))
    .map((s, idx) => ({
      id:
        typeof s.id === "string" && s.id.trim()
          ? s.id.trim()
          : `especie-${idx + 1}`,
      name: typeof s.name === "string" && s.name.trim() ? s.name.trim() : "Especie",
      scientificName:
        typeof s.scientificName === "string" ? s.scientificName.trim() : "",
      featured: Boolean(s.featured),
      category: validCategories.has(s.category as WoodSpecies["category"])
        ? (s.category as WoodSpecies["category"])
        : "Carpintería y Muebles",
      hardness: validHardness.has(s.hardness as WoodSpecies["hardness"])
        ? (s.hardness as WoodSpecies["hardness"])
        : "Media-Alta",
      finish:
        typeof s.finish === "string" && s.finish.trim()
          ? s.finish.trim()
          : "Cepillado / secado al horno",
      toneHex:
        typeof s.toneHex === "string" && /^#[0-9a-fA-F]{6}$/.test(s.toneHex)
          ? s.toneHex
          : "#A66A43",
      grainHex:
        typeof s.grainHex === "string" && /^#[0-9a-fA-F]{6}$/.test(s.grainHex)
          ? s.grainHex
          : "#6E3F23",
      summary: typeof s.summary === "string" ? s.summary.trim() : "",
      idealFor: Array.isArray(s.idealFor)
        ? s.idealFor.filter((x): x is string => typeof x === "string" && x.trim().length > 0)
        : [],
      availableFormats: Array.isArray(s.availableFormats)
        ? s.availableFormats.filter(
            (x): x is string => typeof x === "string" && x.trim().length > 0
          )
        : [],
      stockStatus: validStock.has(s.stockStatus as WoodSpecies["stockStatus"])
        ? (s.stockStatus as WoodSpecies["stockStatus"])
        : "Stock Disponible",
    }));
}

export async function readMediaConfig(): Promise<MediaConfig> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<MediaConfig>;
    return {
      logoUrl: typeof parsed.logoUrl === "string" ? parsed.logoUrl : null,
      woodImages:
        parsed.woodImages && typeof parsed.woodImages === "object"
          ? parsed.woodImages
          : {},
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
      banner: normalizeBannerConfig(parsed.banner, DEFAULT_BANNER),
      hero: normalizeBannerConfig(parsed.hero, DEFAULT_HERO),
      campaigns: normalizeCampaigns(parsed.campaigns),
      hours: normalizeHours(parsed.hours),
      species: normalizeSpecies(parsed.species),
    };
  } catch {
    return {
      ...DEFAULT_MEDIA,
      woodImages: {},
      gallery: [],
      banner: { ...DEFAULT_BANNER },
      hero: { ...DEFAULT_HERO },
      campaigns: DEFAULT_CAMPAIGNS.map((c) => ({ ...c, perks: [...c.perks] })),
      hours: { ...DEFAULT_HOURS },
      species: WOOD_SPECIES.map((s) => ({
        ...s,
        idealFor: [...s.idealFor],
        availableFormats: [...s.availableFormats],
      })),
    };
  }
}

export async function writeMediaConfig(config: MediaConfig): Promise<void> {
  await ensureDirs();
  const tmpFile = `${DATA_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(config, null, 2), "utf-8");
  await fs.rename(tmpFile, DATA_FILE);
}

export async function saveUploadedImage(
  file: File,
  prefix: string
): Promise<string> {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new Error("Archivo inválido.");
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error("Formato no permitido. Usa JPG, PNG, WEBP, GIF, AVIF o SVG.");
  }

  if (file.size > MAX_BYTES) {
    throw new Error("La imagen supera el límite de 10 MB.");
  }

  await ensureDirs();

  const safePrefix = prefix.replace(/[^a-z0-9-_]/gi, "").toLowerCase();
  const fileName = `${safePrefix}-${Date.now()}.webp`;
  const fullPath = path.join(UPLOADS_DIR, fileName);
  const inputBuffer = Buffer.from(await file.arrayBuffer());

  const maxDim = safePrefix === "logo" ? 800 : 1920;

  let webpBuffer: Buffer;
  try {
    webpBuffer = await sharp(inputBuffer)
      .rotate()
      .resize({
        width: maxDim,
        height: maxDim,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82, effort: 4 })
      .toBuffer();
  } catch {
    throw new Error(
      "No se pudo procesar la imagen. Verifica que el archivo no esté dañado."
    );
  }

  await fs.writeFile(fullPath, webpBuffer);
  return `/uploads/${fileName}`;
}

export async function deleteUploadedImage(imageUrl: string | null | undefined) {
  if (!imageUrl || !imageUrl.startsWith("/uploads/")) return;
  const fileName = path.basename(imageUrl);
  const fullPath = path.join(UPLOADS_DIR, fileName);
  try {
    await fs.unlink(fullPath);
  } catch {
    // File may already be deleted
  }
}
