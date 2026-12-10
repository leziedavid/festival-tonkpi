import type { ImageAsset } from "@/types";
import { pageVisuals, photo, type PageVisualKey } from "@/data/photos";

/** Photo d'en-tête d'une page (voir `pageVisuals`). */
export async function getPageVisual(key: PageVisualKey): Promise<ImageAsset> {
  return photo(pageVisuals[key]);
}
