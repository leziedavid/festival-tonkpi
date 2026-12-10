import type { GalleryItem, ImageAsset } from "@/types";
import { DESTINATION } from "@/data/culture";
import { pageVisuals, photoAt, photosTagged, type PageVisualKey } from "@/data/photos";

/** Photo d'en-tête d'une page (voir `pageVisuals`). */
export async function getPageVisual(key: PageVisualKey): Promise<ImageAsset> {
  // Culture Dan : la Dent de Man (1 600 px), plus nette que les photos de presse.
  if (key === "culture-dan") return DESTINATION.dentDeMan;
  return photoAt(pageVisuals[key], `banners/pages/${key}.jpg`);
}

/** Stands, produits du terroir et savoir-faire (étiquette « stands »), servis depuis exhibitions/stands/. */
export async function getStandPhotos(): Promise<GalleryItem[]> {
  return photosTagged("stands").map((entry) => ({
    ...entry,
    image: photoAt(entry.id, `exhibitions/stands/${entry.id}.jpg`),
  }));
}

/** Photos des bénévoles (étiquette « benevoles »), servies depuis benevoles/<année>/. */
export async function getVolunteerPhotos(): Promise<GalleryItem[]> {
  return photosTagged("benevoles").map((entry) => ({
    ...entry,
    image: { ...entry.image, src: entry.image.src.replace(/^\/images\/gallery\/(\d{4})\/\d{4}-/, "/images/benevoles/$1/") },
  }));
}
