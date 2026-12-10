import type { MetadataRoute } from "next";
import { mainNavigation } from "@/data/navigation";
import { getArticleSlugs, getEditionSlugs } from "@/services";
import { absoluteUrl } from "@/lib/seo";

/** Plan du site : pages du menu, une page par édition et par actualité. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const editionPaths = (await getEditionSlugs()).map((slug) => `/editions/${slug}`);
  const articlePaths = (await getArticleSlugs()).map((slug) => `/presse/actualites/${slug}`);
  const paths = new Set([...mainNavigation.map((item) => item.href), ...editionPaths, ...articlePaths]);

  return [...paths].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/editions/") ? 0.8 : 0.7,
  }));
}
