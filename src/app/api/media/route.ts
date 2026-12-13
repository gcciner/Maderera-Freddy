import { NextResponse } from "next/server";
import { readMediaConfig } from "@/lib/mediaStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = await readMediaConfig();
  return NextResponse.json(config, {
    headers: { "Cache-Control": "no-store" },
  });
}
