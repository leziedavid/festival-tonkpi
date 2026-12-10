import type { MetadataRoute } from "next";
import { mainNavigation } from "@/data/navigation";
import { getEditionSlugs } from "@/services";
import { absoluteUrl } from "@/lib/seo";

/** Plan du site : pages du menu et une page par édition. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const editionPaths = (await getEditionSlugs()).map((slug) => `/editions/${slug}`);
  const paths = new Set([...mainNavigation.map((item) => item.href), ...editionPaths]);

  return [...paths].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/editions/") ? 0.8 : 0.7,
  }));
}
