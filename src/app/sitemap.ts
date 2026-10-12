import type { MetadataRoute } from "next";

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

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/about" ? 0.9 : 0.8,
  }));
}
