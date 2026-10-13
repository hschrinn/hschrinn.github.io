import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";

export const dynamic = "force-static";

const baseUrl = "https://www.holger-schrinner.de";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/expertise",
    "/career",
    "/projects",
    "/technology-radar",
    "/contact",
    "/impressum",
    "/privacy",
  ];

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/about" ? 0.9 : 0.8,
    })),
  );
}
