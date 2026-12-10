import type { DateRange, EntityId, ImageAsset, RichText, Source, VerificationStatus } from "./common";
import type { ProgrammeDay } from "./programme";
import type { Statistic } from "./statistics";
import type { EditionTheme } from "./theme";
import type { BusinessForum } from "./business";
import type { Artisan, Exhibition, Village } from "./exhibition";
import type { GalleryAlbum, PressArticle, Video } from "./media";
import type { Partner, Sponsor } from "./partner";
import type { Speaker, Testimonial } from "./people";

/** Identité visuelle et éditoriale d'une édition. */
export interface EditionIdentity {
  theme: EditionTheme;
  /** Phrase d'accroche ; `sloganIsOfficial: false` = proposition éditoriale du site. */
  slogan?: string;
  sloganIsOfficial: boolean;
  banner?: ImageAsset;
}

/** Discours officiel (ouverture, clôture). */
export interface Speech {
  speakerId?: EntityId;
  speakerName: string;
  speakerRole?: string;
  title?: string;
  excerpt?: RichText;
  documentUrl?: string;
  videoUrl?: string;
}

/** Distinction remise pendant le festival. */
export interface Award {
  id: EntityId;
  title: string;
  laureate: string;
  category?: string;
  description?: string;
}

/** Une édition du festival, de 2017 à aujourd'hui. */
export interface Edition {
  id: EntityId;
  /** Rang : 1 pour la première édition. */
  number: number;
  year: number;
  /** Segment d'URL : /editions/[slug]. */
  slug: string;
  /** Thème officiel ; absent tant qu'il n'est pas retrouvé. */
  theme?: string;
  themeStatus: VerificationStatus;
  identity: EditionIdentity;
  /** Résumé court (cartes, timeline, SEO). */
  summary: string;
  dates?: DateRange;
  datesStatus: VerificationStatus;
  location: string;
  /** Contexte particulier (ex. pandémie). */
  context?: string;
  vision?: string;
  objectives: string[];
  /** Activités annoncées ou réalisées. */
  activities: string[];
  presentation?: RichText;
  openingSpeech?: Speech;
  programme: ProgrammeDay[];
  /* Relations vers les autres collections (résolues par les services). */
  guestIds: EntityId[];
  artistIds: EntityId[];
  artisanIds: EntityId[];
  villageIds: EntityId[];
  exhibitionIds: EntityId[];
  sponsorIds: EntityId[];
  partnerIds: EntityId[];
  articleIds: EntityId[];
  videoIds: EntityId[];
  testimonialIds: EntityId[];
  businessForumId?: EntityId;
  galleryAlbumId?: EntityId;
  statistics: Statistic[];
  awards: Award[];
  /** Bilan de l'édition. */
  assessment?: RichText;
  /** Perspectives pour la suite. */
  outlook?: RichText;
  sources: Source[];
  /** Fiabilité globale de la fiche. */
  status: VerificationStatus;
}

/** Version allégée pour les listes et la timeline. */
export type EditionSummary = Pick<
  Edition,
  "id" | "number" | "year" | "slug" | "theme" | "themeStatus" | "identity" | "summary" | "dates" | "status" | "context"
>;

/**
 * Édition avec ses relations résolues : ce que reçoit la page /editions/[slug].
 * Une future API pourra renvoyer directement cette forme.
 */
export interface EditionDetails extends Edition {
  guests: Speaker[];
  artists: Speaker[];
  artisans: Artisan[];
  villages: Village[];
  exhibitions: Exhibition[];
  sponsors: Sponsor[];
  partners: Partner[];
  pressArticles: PressArticle[];
  videos: Video[];
  testimonials: Testimonial[];
  businessForum?: BusinessForum;
  galleryAlbum?: GalleryAlbum;
  previous?: EditionSummary;
  next?: EditionSummary;
}
