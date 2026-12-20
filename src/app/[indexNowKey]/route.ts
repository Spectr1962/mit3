import { NextResponse, type NextRequest } from "next/server";
import { isValidIndexNowKey } from "~/server/domain/seo-geo";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ indexNowKey: string }> },
) {
  const { indexNowKey } = await context.params;
  const key = process.env.INDEXNOW_KEY;
  if (!isValidIndexNowKey(key) || indexNowKey !== `${key}.txt`) {
    return new NextResponse("Not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    });
  }

  return new NextResponse(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
      "X-Robots-Tag": "noindex",
    },
  });
}
