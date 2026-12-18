import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db } from "~/server/db";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (!process.env.CRON_SECRET || authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const now = new Date();

  const publishedRecords = await db.$transaction(async (tx) => {
    const lockedRows = await tx.$queryRaw<Array<{ id: string }>>`
      SELECT id FROM "NicheSolutionBridge"
      WHERE "complianceChecked" = true
        AND "indexStatus" = 'NOINDEX'
        AND "publishedAt" IS NULL
      ORDER BY "rolloutBatch" ASC, "createdAt" ASC
      LIMIT 12
      FOR UPDATE SKIP LOCKED
    `;

    if (lockedRows.length === 0) return [];

    const ids = lockedRows.map((r) => r.id);

    await tx.nicheSolutionBridge.updateMany({
      where: { id: { in: ids } },
      data: { indexStatus: "INDEX", publishedAt: now },
    });

    return tx.nicheSolutionBridge.findMany({
      where: { id: { in: ids } },
      include: { industry: true, bundle: true, service: true },
    });
  });

  if (publishedRecords.length === 0) {
    return NextResponse.json({ published: 0, message: "No pending pages in queue" });
  }

  const urlsToNotify: string[] = [];

  for (const item of publishedRecords) {
    const solSlug = item.bundle?.slug ?? item.service?.slug;
    if (!solSlug) continue;
    const relativePath = `/industries/${item.industry.slug}/${solSlug}`;
    revalidatePath(relativePath);
    urlsToNotify.push(`https://mit3.ru${relativePath}`);
  }

  revalidateTag("sitemap");
  revalidateTag("llms-txt");

  if (process.env.INDEXNOW_KEY && urlsToNotify.length > 0) {
    try {
      await fetch("https://yandex.com", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host: "mit3.ru",
          key: process.env.INDEXNOW_KEY,
          keyLocation: `https://mit3.ru{process.env.INDEXNOW_KEY}.txt`,
          urlList: urlsToNotify,
        }),
      });
    } catch (err) {
      console.error("[IndexNow Push Error]:", err);
    }
  }

  return NextResponse.json({ published: urlsToNotify.length, urls: urlsToNotify });
}
