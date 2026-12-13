import { NextResponse } from "next/server";
import {
  deleteUploadedImage,
  readMediaConfig,
  saveUploadedImage,
  writeMediaConfig,
} from "@/lib/mediaStore";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Selecciona una imagen para el logo." },
        { status: 400 }
      );
    }

    const config = await readMediaConfig();
    const oldLogo = config.logoUrl;
    const newUrl = await saveUploadedImage(file, "logo");

    config.logoUrl = newUrl;
    await writeMediaConfig(config);
    await deleteUploadedImage(oldLogo);

    return NextResponse.json({ logoUrl: newUrl, config });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "No se pudo subir el logo.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE() {
  const config = await readMediaConfig();
  await deleteUploadedImage(config.logoUrl);
  config.logoUrl = null;
  await writeMediaConfig(config);
  return NextResponse.json({ logoUrl: null, config });
}
