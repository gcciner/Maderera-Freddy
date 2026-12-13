import { NextResponse } from "next/server";
import {
  deleteUploadedImage,
  GalleryCategory,
  GalleryItem,
  readMediaConfig,
  saveUploadedImage,
  writeMediaConfig,
} from "@/lib/mediaStore";

export const dynamic = "force-dynamic";

const VALID_CATEGORIES: GalleryCategory[] = [
  "Stock en Tienda",
  "Madera Procesada",
  "Carpintería",
  "Techos y Pérgolas",
];

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const title = String(formData.get("title") || "").trim();
    const rawCategory = String(formData.get("category") || "").trim();
    const species = String(formData.get("species") || "").trim();

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Selecciona una imagen para la galería." },
        { status: 400 }
      );
    }

    if (!title) {
      return NextResponse.json(
        { error: "Ingresa un título para la foto." },
        { status: 400 }
      );
    }

    const category: GalleryCategory = VALID_CATEGORIES.includes(
      rawCategory as GalleryCategory
    )
      ? (rawCategory as GalleryCategory)
      : "Stock en Tienda";

    const imageUrl = await saveUploadedImage(file, "gallery");
    const config = await readMediaConfig();

    const item: GalleryItem = {
      id: `gal-${Date.now()}`,
      title,
      category,
      ...(species ? { species } : {}),
      imageUrl,
      createdAt: new Date().toISOString(),
    };

    config.gallery = [item, ...config.gallery];
    await writeMediaConfig(config);

    return NextResponse.json({ item, config });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "No se pudo subir la foto.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") || "";

  const config = await readMediaConfig();
  const target = config.gallery.find((g) => g.id === id);

  if (target) {
    await deleteUploadedImage(target.imageUrl);
    config.gallery = config.gallery.filter((g) => g.id !== id);
    await writeMediaConfig(config);
  }

  return NextResponse.json({ id, config });
}
