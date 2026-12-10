import type { GalleryAlbum, Video } from "@/types";
import { photo, photosOf } from "./photos";

/**
 * Albums photo par édition (10 images maximum par édition), alimentés par `photos.ts`.
 * Les images sont dans public/images/gallery/<année>.
 */
const YEARS = [2017, 2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026] as const;

/** Couverture de chaque album (format paysage ou portrait recadré). */
const COVERS: Partial<Record<(typeof YEARS)[number], string>> = {
  2017: "2017-masque-echasses",
  2019: "2019-defile-masques",
  2021: "2021-musiciens",
  2022: "2022-concours-beaute",
  2026: "2026-passage-masque",
};

export const galleryAlbums: GalleryAlbum[] = YEARS.map((year) => {
  const items = photosOf(year);
  const cover = COVERS[year];
  return {
    id: `album-${year}`,
    title: `Édition ${year}`,
    editionYear: year,
    cover: cover ? photo(cover) : items[0]?.image,
    items,
    sources: [...new Set(items.map((item) => item.sourceUrl))].map((url) => ({ label: new URL(url).hostname.replace(/^www\./, ""), url })),
  };
});

/** Vidéos (YouTube, Vimeo ou fichiers dans public/videos). */
export const videos: Video[] = [];
