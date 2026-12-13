import { NextResponse } from "next/server";
import {
  BannerPlacement,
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
        { error: "Selecciona una foto para el banner principal." },
        { status: 400 }
      );
    }

    const config = await readMediaConfig();
    const oldUrl = config.banner.imageUrl;
    const newUrl = await saveUploadedImage(file, "banner");

    config.banner.imageUrl = newUrl;
    await writeMediaConfig(config);
    await deleteUploadedImage(oldUrl);

    return NextResponse.json({ banner: config.banner, config });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "No se pudo subir la foto del banner.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      placement?: BannerPlacement;
      blur?: number;
      opacity?: number;
      fadeStrength?: number;
    };

    const config = await readMediaConfig();

    if (
      body.placement === "left" ||
      body.placement === "right" ||
      body.placement === "full"
    ) {
      config.banner.placement = body.placement;
    }
    if (typeof body.blur === "number" && Number.isFinite(body.blur)) {
      config.banner.blur = Math.min(20, Math.max(0, body.blur));
    }
    if (typeof body.opacity === "number" && Number.isFinite(body.opacity)) {
      config.banner.opacity = Math.min(100, Math.max(15, body.opacity));
    }
    if (
      typeof body.fadeStrength === "number" &&
      Number.isFinite(body.fadeStrength)
    ) {
      config.banner.fadeStrength = Math.min(100, Math.max(0, body.fadeStrength));
    }

    await writeMediaConfig(config);
    return NextResponse.json({ banner: config.banner, config });
  } catch {
    return NextResponse.json(
      { error: "No se pudieron guardar los ajustes del banner." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const config = await readMediaConfig();
  await deleteUploadedImage(config.banner.imageUrl);
  config.banner.imageUrl = null;
  await writeMediaConfig(config);
  return NextResponse.json({ banner: config.banner, config });
}
