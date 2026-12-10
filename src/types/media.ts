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

/** Ce que la presse retient d'une édition : résumé rédigé à partir des articles cités. */
export interface PressEditionReview {
  editionYear: number;
  title: string;
  /** Paragraphes rédigés par le site à partir des articles listés dans `articleIds`. */
  summary: RichText;
  /** Repères courts (dates, invités, chiffres), tous tirés des articles cités. */
  keyFacts: string[];
  /** Identifiants de photos (src/data/photos.ts), copiées dans presse/<année>/. */
  photoIds: string[];
  articleIds: EntityId[];
}

/** Revue d'une édition prête à afficher : photos et articles résolus. */
export interface PressEditionReviewView extends PressEditionReview {
  editionNumber: number;
  editionTheme?: string;
  photos: ImageAsset[];
  articles: PressArticle[];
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
