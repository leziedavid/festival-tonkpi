import type { GalleryAlbum, Video } from "@/types";

/**
 * Albums photo par édition (10 images maximum par édition).
 * Les images sont ajoutées à l'étape 7 dans public/images/gallery/<année>.
 */
const YEARS = [2017, 2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026] as const;

export const galleryAlbums: GalleryAlbum[] = YEARS.map((year) => ({
  id: `album-${year}`,
  title: `Édition ${year}`,
  editionYear: year,
  items: [],
  sources: [],
}));

/** Vidéos (YouTube, Vimeo ou fichiers dans public/videos). */
export const videos: Video[] = [];
