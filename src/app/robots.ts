import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: [
          "/workspace",
          "/workspace/",
          "/admin",
          "/admin/",
          "/r",
          "/r/",
          "/api",
          "/api/",
          "/login",
          "/account",
          "/settings",
        ],
      },
    ],
    sitemap: "https://mit3.ru/sitemap.xml",
    host: "https://mit3.ru",
  };
}
