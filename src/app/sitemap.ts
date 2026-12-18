import { MEDIA_ARTICLES } from "~/data/media-articles";
import { type MetadataRoute } from "next";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://mit3.ru";

  const [bundles, bridges] = await Promise.all([
    db.bundle.findMany({
      where: { lifecycleStage: { in: ["active", "beta"] } },
      select: { slug: true, updatedAt: true },
    }),
    db.nicheSolutionBridge.findMany({
      where: {
        complianceChecked: true,
        indexStatus: "INDEX",
        publishedAt: { not: null },
      },
      include: {
        industry: { select: { slug: true } },
        bundle: { select: { slug: true } },
        service: { select: { slug: true } },
      },
    }),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/solutions`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/builder`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/media`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  ];

  const bundleRoutes: MetadataRoute.Sitemap = bundles.map((b) => ({
    url: `${baseUrl}/solutions/${b.slug}`,
    lastModified: b.updatedAt,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const bridgeRoutes: MetadataRoute.Sitemap = bridges
    .map((br) => {
      const solSlug = br.bundle?.slug ?? br.service?.slug;
      if (!solSlug) return null;
      return {
        url: `${baseUrl}/industries/${br.industry.slug}/${solSlug}`,
        lastModified: br.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.75,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const mediaRoutes = MEDIA_ARTICLES.map((a) => ({ url: `${baseUrl}/media/${a.slug}`, lastModified: new Date(a.publishedAt), changeFrequency: "monthly" as const, priority: 0.75 }));
  return [...staticRoutes, ...bundleRoutes, ...bridgeRoutes, ...mediaRoutes];
}
