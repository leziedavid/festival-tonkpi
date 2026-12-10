import type { GalleryItem, ImageAsset } from "@/types";
import { pageVisuals, photoAt, photosTagged, type PageVisualKey } from "@/data/photos";

/** Photo d'en-tête d'une page (voir `pageVisuals`). */
export async function getPageVisual(key: PageVisualKey): Promise<ImageAsset> {
  return photoAt(pageVisuals[key], `banners/pages/${key}.jpg`);
}

/** Photos des bénévoles (étiquette « benevoles »), servies depuis benevoles/<année>/. */
export async function getVolunteerPhotos(): Promise<GalleryItem[]> {
  return photosTagged("benevoles").map((entry) => ({
    ...entry,
    image: { ...entry.image, src: entry.image.src.replace(/^\/images\/gallery\/(\d{4})\/\d{4}-/, "/images/benevoles/$1/") },
  }));
}
