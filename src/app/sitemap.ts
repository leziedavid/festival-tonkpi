import type { MetadataRoute } from "next";
import { mainNavigation } from "@/data/navigation";
import { absoluteUrl } from "@/lib/seo";

/**
 * Plan du site. Les pages d'éditions détaillées seront ajoutées
 * dès que `src/data/editions.ts` existera (étape 3).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set(mainNavigation.map((item) => item.href));
  return [...paths].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
