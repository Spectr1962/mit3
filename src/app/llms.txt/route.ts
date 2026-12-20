import { NextResponse } from "next/server";
import { db } from "~/server/db";
import { renderLlmsTxtManifest } from "~/server/domain/seo-geo";

export const revalidate = 3600;

export async function GET() {
  const [bundles, industries] = await Promise.all([
    db.serviceBundle.findMany({
      where: { status: "ACTIVE" },
      select: { uid: true, slug: true, title: true, subtitle: true, basePriceRub: true, slaDays: true },
      orderBy: { uid: "asc" },
    }),
    db.industryNode.findMany({
      where: { status: "ACTIVE" },
      select: { slug: true, name: true, aiHookTitle: true },
      orderBy: { name: "asc" },
    }),
  ]);

  const content = renderLlmsTxtManifest({ bundles, industries });

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
