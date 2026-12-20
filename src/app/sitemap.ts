import type { MetadataRoute } from "next";
import { db } from "~/server/db";
import { getNicheSolutionPath } from "~/server/domain/seo-geo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://mit3.ru";
  const [bundles, publishedNichePages] = await Promise.all([
    db.serviceBundle.findMany({
      where: { status: "ACTIVE" },
      select: { slug: true, updatedAt: true },
      orderBy: { slug: "asc" },
    }),
    db.nicheSolutionPage.findMany({
      where: {
        dripStatus: "PUBLISHED",
        bundle: { status: "ACTIVE" },
        industry: { status: "ACTIVE" },
      },
      select: { fullSlug: true, updatedAt: true },
      orderBy: { fullSlug: "asc" },
    }),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/solutions`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/constructor`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/geo-radar`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/media`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  const dynamicRoutes: MetadataRoute.Sitemap = bundles.map((bundle) => ({
    url: `${baseUrl}/solutions/${encodeURIComponent(bundle.slug)}`,
    lastModified: bundle.updatedAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const nicheRoutes: MetadataRoute.Sitemap = publishedNichePages.flatMap(
    (page) => {
      const path = getNicheSolutionPath(page.fullSlug);
      return path
        ? [
            {
              url: `${baseUrl}${path}`,
              lastModified: page.updatedAt,
              changeFrequency: "weekly",
              priority: 0.6,
            },
          ]
        : [];
    },
  );

  return [...staticRoutes, ...dynamicRoutes, ...nicheRoutes];
}
