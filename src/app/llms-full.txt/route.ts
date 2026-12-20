import { NextResponse } from "next/server";
import { db } from "~/server/db";
import { renderLlmsTxtManifest } from "~/server/domain/seo-geo";

export const revalidate = 3600;

export async function GET() {
  const [bundles, services, industries] = await Promise.all([
    db.serviceBundle.findMany({
      where: { status: "ACTIVE" },
      orderBy: { uid: "asc" },
    }),
    db.serviceItem.findMany({
      where: { status: "ACTIVE" },
      orderBy: [{ level: "asc" }, { uid: "asc" }],
    }),
    db.industryNode.findMany({
      where: { status: "ACTIVE" },
      orderBy: { name: "asc" },
    }),
  ]);

  const baseManifest = renderLlmsTxtManifest({ bundles, industries });
  const serviceLines = services.map(
    (s) => `- ${s.title}: ${s.shortSummary}. От ${s.basePriceRub.toLocaleString("ru-RU")} руб. (${s.slaDays} дн.)`,
  );

  const fullText = [baseManifest, "", "## Полный каталог отдельных модулей и услуг", ...serviceLines].join("\n");

  return new NextResponse(fullText, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
