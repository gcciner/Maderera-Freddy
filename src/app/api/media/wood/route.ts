import { NextResponse } from "next/server";
import {
  deleteUploadedImage,
  readMediaConfig,
  saveUploadedImage,
  writeMediaConfig,
} from "@/lib/mediaStore";
import { WOOD_SPECIES } from "@/data/site";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const speciesId = String(formData.get("speciesId") || "").trim();

    if (!WOOD_SPECIES.some((w) => w.id === speciesId)) {
      return NextResponse.json(
        { error: "Especie de madera no válida." },
        { status: 400 }
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Selecciona una imagen de la madera." },
        { status: 400 }
      );
    }

    const config = await readMediaConfig();
    const previousUrl = config.woodImages[speciesId];
    const newUrl = await saveUploadedImage(file, `wood-${speciesId}`);

    config.woodImages[speciesId] = newUrl;
    await writeMediaConfig(config);
    await deleteUploadedImage(previousUrl);

    return NextResponse.json({ speciesId, imageUrl: newUrl, config });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "No se pudo subir la imagen.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const speciesId = searchParams.get("speciesId") || "";

  const config = await readMediaConfig();
  if (speciesId && config.woodImages[speciesId]) {
    await deleteUploadedImage(config.woodImages[speciesId]);
    delete config.woodImages[speciesId];
    await writeMediaConfig(config);
  }

  return NextResponse.json({ speciesId, config });
}
