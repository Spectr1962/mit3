import { NextResponse } from "next/server";
import { isValidIndexNowKey } from "~/server/domain/seo-geo";

export async function GET() {
  const key = process.env.INDEXNOW_KEY;
  if (!isValidIndexNowKey(key)) {
    return new NextResponse("Not configured", { status: 404 });
  }

  return new NextResponse(key, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
