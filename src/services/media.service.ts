import type {
  Article,
  GalleryAlbum,
  PressArticle,
  PressDocument,
  PressEditionReviewView,
  Video,
} from "@/types";
import { news } from "@/data/news";
import {
  pressArticles,
  pressDocuments,
  pressEditionReviews,
} from "@/data/press";
import { editions } from "@/data/editions";
import { photoAt } from "@/data/photos";
import { galleryAlbums, videos } from "@/data/gallery";

/** Actualités, de la plus récente à la plus ancienne. */
export async function getNews(limit?: number): Promise<Article[]> {
  const sorted = [...news].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return limit ? sorted.slice(0, limit) : sorted;
}

/** Slugs pour generateStaticParams. */
export async function getArticleSlugs(): Promise<string[]> {
  return news.map((article) => article.slug);
}

/** Autres actualités, pour « À lire aussi ». */
export async function getRelatedNews(
  slug: string,
  limit = 3,
): Promise<Article[]> {
  return (await getNews())
    .filter((article) => article.slug !== slug)
    .slice(0, limit);
}

export async function getArticleBySlug(
  slug: string,
): Promise<Article | undefined> {
  return news.find((article) => article.slug === slug);
}

export async function getPressArticles(): Promise<PressArticle[]> {
  return pressArticles;
}

/** Revue de presse par édition, de la plus récente à la plus ancienne. */
export async function getPressEditionReviews(): Promise<
  PressEditionReviewView[]
> {
  return [...pressEditionReviews]
    .sort((a, b) => b.editionYear - a.editionYear)
    .flatMap((review) => {
      const edition = editions.find(
        (entry) => entry.year === review.editionYear,
      );
      if (!edition) return [];
      return [
        {
          ...review,
          editionNumber: edition.number,
          editionTheme:
            edition.themeStatus === "to-document" ? undefined : edition.theme,
          photos: review.photoIds.map((id) =>
            photoAt(id, `presse/${review.editionYear}/${id}.jpg`),
          ),
          articles: review.articleIds.flatMap(
            (id) => pressArticles.find((article) => article.id === id) ?? [],
          ),
        },
      ];
    });
}

export async function getPressDocuments(): Promise<PressDocument[]> {
  return pressDocuments;
}

/** Albums, du plus récent au plus ancien. */
export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  return [...galleryAlbums].sort(
    (a, b) => (b.editionYear ?? 0) - (a.editionYear ?? 0),
  );
}

export async function getVideos(editionYear?: number): Promise<Video[]> {
  return editionYear
    ? videos.filter((video) => video.editionYear === editionYear)
    : videos;
}

/** Médias ayant couvert le festival, avec leur nombre d'articles (du plus cité au moins cité). */
export async function getPressOutlets(): Promise<
  { outlet: string; count: number; years: number[] }[]
> {
  const map = new Map<string, { count: number; years: Set<number> }>();
  for (const article of pressArticles) {
    const entry = map.get(article.outlet) ?? {
      count: 0,
      years: new Set<number>(),
    };
    entry.count += 1;
    if (article.editionYear) entry.years.add(article.editionYear);
    map.set(article.outlet, entry);
  }
  return [...map]
    .map(([outlet, { count, years }]) => ({
      outlet,
      count,
      years: [...years].sort(),
    }))
    .sort((a, b) => b.count - a.count || a.outlet.localeCompare(b.outlet));
}
