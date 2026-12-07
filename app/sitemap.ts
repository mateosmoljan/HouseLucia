import type { MetadataRoute } from "next";
import { locales, pageUrl, publicPages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-06");

  return publicPages.flatMap((page) =>
    locales.map((locale) => ({
      url: pageUrl(locale, page),
      lastModified,
      changeFrequency: page === "home" ? "weekly" : "monthly",
      priority: page === "home" ? 1 : page === "contact" || page === "house" ? 0.8 : 0.6,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((item) => [item, pageUrl(item, page)])
          ),
          "x-default": pageUrl("en", page),
        },
      },
    }))
  );
}
