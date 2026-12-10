import type { EntityId, ImageAsset, RichText, Source, VerificationStatus } from "./common";

export type ArticleCategory = "annonce" | "edition" | "culture" | "partenariat" | "communique" | "coulisses";

/** Actualité publiée par le festival. */
export interface Article {
  id: EntityId;
  slug: string;
  title: string;
  excerpt: string;
  body: RichText;
  category: ArticleCategory;
  /** Date de publication ISO. */
  publishedAt: string;
  cover?: ImageAsset;
  editionYear?: number;
  author?: string;
  status: VerificationStatus;
}

/** Article de presse externe parlant du festival. */
export interface PressArticle {
  id: EntityId;
  title: string;
  outlet: string;
  url?: string;
  publishedAt?: string;
  editionYear?: number;
  excerpt?: string;
  status: VerificationStatus;
}

/** Document téléchargeable : dossier de presse, programme PDF... */
export interface PressDocument {
  id: EntityId;
  title: string;
  kind: "dossier-presse" | "communique" | "programme" | "logo" | "photos";
  fileUrl: string;
  sizeLabel?: string;
  editionYear?: number;
}

export interface Video {
  id: EntityId;
  title: string;
  provider: "youtube" | "vimeo" | "file";
  /** ID YouTube/Vimeo ou chemin du fichier. */
  source: string;
  poster?: ImageAsset;
  durationLabel?: string;
  editionYear?: number;
  status: VerificationStatus;
}

export interface GalleryItem {
  id: EntityId;
  image: ImageAsset;
  caption?: string;
  tags?: string[];
}

/** Album photo, généralement un par édition. */
export interface GalleryAlbum {
  id: EntityId;
  title: string;
  editionYear?: number;
  cover?: ImageAsset;
  items: GalleryItem[];
  sources: Source[];
}
