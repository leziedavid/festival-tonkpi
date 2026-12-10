import type { Article, GalleryAlbum, PressArticle, PressDocument, Video } from "@/types";
import { news } from "@/data/news";
import { pressArticles, pressDocuments } from "@/data/press";
import { galleryAlbums, videos } from "@/data/gallery";

/** Actualités, de la plus récente à la plus ancienne. */
export async function getNews(limit?: number): Promise<Article[]> {
  const sorted = [...news].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return limit ? sorted.slice(0, limit) : sorted;
}

/** Slugs pour generateStaticParams. */
export async function getArticleSlugs(): Promise<string[]> {
  return news.map((article) => article.slug);
}

/** Autres actualités, pour « À lire aussi ». */
export async function getRelatedNews(slug: string, limit = 3): Promise<Article[]> {
  return (await getNews()).filter((article) => article.slug !== slug).slice(0, limit);
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return news.find((article) => article.slug === slug);
}

export async function getPressArticles(): Promise<PressArticle[]> {
  return pressArticles;
}

export async function getPressDocuments(): Promise<PressDocument[]> {
  return pressDocuments;
}

/** Albums, du plus récent au plus ancien. */
export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  return [...galleryAlbums].sort((a, b) => (b.editionYear ?? 0) - (a.editionYear ?? 0));
}

export async function getVideos(editionYear?: number): Promise<Video[]> {
  return editionYear ? videos.filter((video) => video.editionYear === editionYear) : videos;
}
