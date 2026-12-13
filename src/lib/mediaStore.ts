import { promises as fs } from "fs";
import path from "path";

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

export interface MediaConfig {
  logoUrl: string | null;
  woodImages: Record<string, string>;
  gallery: GalleryItem[];
  banner: BannerConfig;
  hero: BannerConfig;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "media.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

const ALLOWED_MIME_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/svg+xml": ".svg",
};

const MAX_BYTES = 5 * 1024 * 1024; // 5MB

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

const DEFAULT_MEDIA: MediaConfig = {
  logoUrl: null,
  woodImages: {},
  gallery: [],
  banner: { ...DEFAULT_BANNER },
  hero: { ...DEFAULT_HERO },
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
    };
  } catch {
    return {
      ...DEFAULT_MEDIA,
      woodImages: {},
      gallery: [],
      banner: { ...DEFAULT_BANNER },
      hero: { ...DEFAULT_HERO },
    };
  }
}

export async function writeMediaConfig(config: MediaConfig): Promise<void> {
  await ensureDirs();
  await fs.writeFile(DATA_FILE, JSON.stringify(config, null, 2), "utf-8");
}

export async function saveUploadedImage(
  file: File,
  prefix: string
): Promise<string> {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new Error("Archivo inválido.");
  }

  const ext = ALLOWED_MIME_EXT[file.type];
  if (!ext) {
    throw new Error("Formato no permitido. Usa JPG, PNG, WEBP o SVG.");
  }

  if (file.size > MAX_BYTES) {
    throw new Error("La imagen supera el límite de 5 MB.");
  }

  await ensureDirs();

  const safePrefix = prefix.replace(/[^a-z0-9-_]/gi, "").toLowerCase();
  const fileName = `${safePrefix}-${Date.now()}${ext}`;
  const fullPath = path.join(UPLOADS_DIR, fileName);
  const buffer = Buffer.from(await file.arrayBuffer());

  await fs.writeFile(fullPath, buffer);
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
